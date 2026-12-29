/*
 * preview.js — строит HTML-превью для файла регекс-скриптов SillyTavern.
 *
 * Идея: не имитировать стиль, а честно повторить работу таверны —
 * сгенерировать образец текста с тегами, которые понимает этот файл,
 * и прогнать его через findRegex/replaceString в исходном порядке.
 * Работает и в браузере, и в Node (для тестов).
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RegexPreview = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------------------------------------------------------- образцы

  // Невидимый заполнитель, встречающийся в паттернах пользователей ST
  const PAD = ' ';

  const ru=document.documentElement.lang==="ru";
  const BLOCK_SAMPLES=ru?{location:"Северная обсерватория",weather:"Лёгкий дождь",mood:"Спокойствие",time:"23:45",inventory:"Ключ, карта",char_notes:"У окна"}:{location:"Northern observatory",weather:"Light rain",mood:"Calm",time:"23:45",inventory:"Key, map",char_notes:"By the window"};
  const BLOCK_DEFAULT=ru?"Описание":"Description";
  const BAR_SAMPLES={vitality:[78,100,ru?"Хорошее":"Good"]};
  const BAR_DEFAULT=[50,100,""];
  const TEXT_NOTE_SAMPLES={};
  const MAX_INLINE_BLOCKS = 6;

  // ---------------------------------------------------------- парсинг

  /** "/pattern/flags" → RegExp; голая строка → RegExp без флагов (+g). */
  function toRegExp(str) {
    if (typeof str !== 'string' || !str.length) return null;
    let source = str;
    let flags = '';
    if (str[0] === '/') {
      const last = str.lastIndexOf('/');
      if (last > 0) {
        const maybeFlags = str.slice(last + 1);
        if (/^[gimsuy]*$/.test(maybeFlags)) {
          source = str.slice(1, last);
          flags = maybeFlags;
        }
      }
    }
    if (!flags.includes('g')) flags += 'g';
    try {
      return new RegExp(source, flags);
    } catch {
      return null;
    }
  }

  /** Вытаскивает имена тегов из паттерна: <tag> или <(a|b|c)>. */
  function extractTags(source) {
    const tags = new Set();
    // <(a|b|c)> — альтернация в группе
    const group = source.match(/<\\?\(?\(([a-z0-9_|]+)\)/i);
    if (group && group[1].includes('|')) {
      group[1].split('|').forEach((t) => tags.add(t));
    }
    // одиночные <tag>
    const single = source.matchAll(/<([a-z0-9_]+)>/gi);
    for (const m of single) tags.add(m[1]);
    return [...tags];
  }

  function isClosing(source) {
    return source.includes('<\\/') || source.includes('</');
  }

  /** Классифицирует скрипты файла. */
  function analyze(scripts, macros) {
    const model = {
      containers: [],   // { tag, order }
      bars: new Map(), // тег -> '' | 'cm' | 'ml'
      capturePairs: [], // { tag, hasNote }
      inlineTags: new Set(),
      applied: [],      // скрипты в исходном порядке, готовые к применению
    };

    scripts.forEach((s, order) => {
      if (!s || s.disabled || typeof s.findRegex !== 'string') return;
      if (s.promptOnly) return; // влияет на промпт, не на отображение

      let find = substituteMacros(s.findRegex, macros);
      const re = toRegExp(find);
      if (!re) return;

      const replace = substituteMacros(String(s.replaceString ?? ''), macros);
      model.applied.push({ re, replace });

      const src = re.source;
      const tags = extractTags(src);
      if (!tags.length) return;
      if (isClosing(src) && !src.match(/<[a-z0-9_]/i)) return;

      const hasTwoNumbers = (src.match(/\(\\d\+\)/g) || []).length >= 2;
      const hasContentCapture = /\(\[\\s\\S\]/.test(src) || /\(\.\*/.test(src) || /\(\.\+/.test(src);
      const closingInside = /<\\\/|<\//.test(src) && /<[a-z0-9_]+>/i.test(src);

      if (hasTwoNumbers) {
        const unit = /cm|см/i.test(src) ? 'cm' : (/ml|мл/i.test(src) ? 'ml' : '');
        tags.forEach((t) => { if (!model.bars.has(t)) model.bars.set(t, unit); });
      } else if (closingInside && hasContentCapture) {
        const hasNote = /\\\(/.test(src) && src.includes('?');
        tags.forEach((t) => model.capturePairs.push({ tag: t, hasNote }));
      } else if (!isClosing(src)) {
        // открывающий тег: контейнер (<details>) или инлайн-блок
        if (/<details/i.test(replace)) {
          tags.forEach((t) => model.containers.push({ tag: t, order }));
        } else if (replace.trim()) {
          tags.forEach((t) => model.inlineTags.add(t));
        }
      }
    });

    return model;
  }

  function substituteMacros(str, macros) {
    return str
      .replace(/\{\{user\}\}/gi, macros.user)
      .replace(/\{\{char\}\}/gi, macros.char);
  }

  // ---------------------------------------------------------- сборка образца

  function blockLine(tag) {
    const text = BLOCK_SAMPLES[tag] || BLOCK_DEFAULT;
    return `<${tag}>${text}</${tag}>`;
  }

  function isCharTag(tag) {
    return tag.startsWith('char_');
  }

  /**
   * Самопроверка: строка образца годится, только если регексы файла её
   * реально преобразуют (иначе в превью «протечёт» сырой текст).
   * Возвращает первый сработавший вариант или null.
   */
  function firstValidVariant(tag, variants, model) {
    const open = `<${tag}>`;
    const close = `</${tag}>`;
    for (const line of variants) {
      const out = applyScripts(line, model);
      if (out !== line && !out.includes(open) && !out.includes(close)) return line;
    }
    return null;
  }

  function barVariants(tag, unit) {
    const [v, max, note] = BAR_SAMPLES[tag] || BAR_DEFAULT;
    if (unit) {
      // бар с единицами измерения (глубина, объём и т.п.)
      return [
        `<${tag}>${v} ${unit} / ${max} ${unit}</${tag}>`,
        `<${tag}>${PAD}${v} ${unit} / ${max} ${unit} (${note})${PAD}</${tag}>`,
      ];
    }
    return [
      `<${tag}>${PAD}${v} / ${max} (${note})${PAD}</${tag}>`,
      `<${tag}> ${v} / ${max} (${note}) </${tag}>`,
      `<${tag}>${v}/${max} (${note})</${tag}>`,
      `<${tag}>${v}/${max}</${tag}>`,
    ];
  }

  function captureVariants(tag, hasNote) {
    const [text, note] = TEXT_NOTE_SAMPLES[tag] ||
      [BLOCK_SAMPLES[tag] || BLOCK_DEFAULT, hasNote ? 'sample note' : ''];
    const variants = [];
    if (note) variants.push(`<${tag}>${text} (${note})</${tag}>`);
    variants.push(`<${tag}>${text}</${tag}>`);
    return variants;
  }

  /** Собирает образец текста под конкретный файл. */
  function buildSample(model) {
    const lines = [];
    const placed = new Set();

    const inline = [...model.inlineTags];
    const bars = [...model.bars.keys()];
    const captures = model.capturePairs.filter(
      (c, i, arr) => arr.findIndex((x) => x.tag === c.tag) === i
    );

    const validBlock = (tag) => firstValidVariant(tag,
      [blockLine(tag), `<${tag}>${BLOCK_DEFAULT}</${tag}>`], model);
    const validBar = (tag) => firstValidVariant(tag, barVariants(tag, model.bars.get(tag)), model);
    const validCapture = (c) => firstValidVariant(c.tag, captureVariants(c.tag, c.hasNote), model);

    const NARRATIVE_TEXT =
      'The rain had not stopped since morning. She crossed the empty deck, ' +
      'counting lanterns out of habit, and paused at the galley door — ' +
      'someone inside was already brewing coffee.';

    const fillContainer = (containerTag, full) => {
      if (/narrative/i.test(containerTag)) return NARRATIVE_TEXT;
      const charSide = isCharTag(containerTag) ||
        (/char|general|ext/i.test(containerTag) && !/user/i.test(containerTag));
      const inner = [];
      const limit = full ? MAX_INLINE_BLOCKS : 1;

      let blocks = inline.filter((t) => isCharTag(t) === charSide && !placed.has(t));
      if (!blocks.length) blocks = inline.filter((t) => !placed.has(t));
      for (const t of blocks.slice(0, limit)) {
        const line = validBlock(t);
        if (line) { inner.push(line); placed.add(t); }
      }

      if (full) {
        for (const t of bars) {
          if (placed.has(t) || isCharTag(t) !== charSide) continue;
          const line = validBar(t);
          if (line) { inner.push(line); placed.add(t); }
        }
        for (const c of captures) {
          if (placed.has(c.tag) || isCharTag(c.tag) !== charSide) continue;
          const line = validCapture(c);
          if (line) { inner.push(line); placed.add(c.tag); }
        }
      }

      if (!inner.length) inner.push(BLOCK_DEFAULT);
      return inner.join('\n');
    };

    if (model.containers.length) {
      // Полная начинка — только у первого «user»-контейнера и первого
      // «char»-контейнера; остальные показываем одним блоком, чтобы
      // превью оставалось компактным.
      let userFull = false;
      let charFull = false;
      model.containers.forEach(({ tag }) => {
        const isNarrative = /narrative/i.test(tag);
        const charSide = isCharTag(tag) ||
          (/char|general|ext/i.test(tag) && !/user/i.test(tag));
        let full = false;
        if (!isNarrative) {
          if (!charSide && !userFull) { full = true; userFull = true; }
          else if (charSide && !charFull) { full = true; charFull = true; }
        }
        lines.push(`<${tag}>`);
        lines.push(fillContainer(tag, full));
        lines.push(`</${tag}>`);
      });
    }

    // всё, что не попало ни в один контейнер
    for (const t of bars) {
      if (placed.has(t)) continue;
      const line = validBar(t);
      if (line) { lines.push(line); placed.add(t); }
    }
    for (const c of captures) {
      if (placed.has(c.tag)) continue;
      const line = validCapture(c);
      if (line) { lines.push(line); placed.add(c.tag); }
    }
    if (!model.containers.length) {
      for (const t of inline.slice(0, MAX_INLINE_BLOCKS)) {
        if (placed.has(t)) continue;
        const line = validBlock(t);
        if (line) { lines.push(line); placed.add(t); }
      }
    }

    return lines.join('\n');
  }

  // ---------------------------------------------------------- применение

  function applyScripts(sample, model) {
    let out = sample;
    for (const { re, replace } of model.applied) {
      try {
        out = out.replace(re, replace);
      } catch { /* некорректная замена — пропускаем скрипт */ }
    }
    return out;
  }

  // ---------------------------------------------------------- публичное API

  /**
   * @param {object|array} json — содержимое файла регекса ST
   * @param {object} opts — { user, char, assetsPrefix }
   * @returns {{ html: string, scriptCount: number, tagCount: number }}
   */
  function buildPreview(json, opts = {}) {
    const macros = { user: opts.user || (ru?'Игрок':'Player'), char: opts.char || (ru?'Персонаж':'Character') };
    const scripts = Array.isArray(json) ? json : [json];
    const model = analyze(scripts, macros);
    const sample = opts.sample || buildSample(model);
    let html = applyScripts(sample, model);

    return {html,sample};
  }
  return {buildPreview,toRegExp};
});
