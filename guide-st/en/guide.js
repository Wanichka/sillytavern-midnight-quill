(() => {
const theme='#111515', card='#231f19', ink='#f2e9db', muted='#b2c5bd', gold='#e6b781', green='#71d79b'
function diagram(n,stage){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 const src=stage.querySelector('img'), W=+src.getAttribute('width'), H=+src.getAttribute('height')
 svg.setAttribute('viewBox','0 0 '+W+' '+H)
 svg.setAttribute('aria-hidden','true')
 const el=(name,attrs,content)=>{const a=document.createElementNS(svg.namespaceURI,name);for(const k in attrs)a.setAttribute(k,attrs[k]);if(content)a.textContent=content;svg.append(a);return a}
 const rect=(x,y,w,h,fill=theme,rx=0)=>el('rect',{x,y,width:w,height:h,fill,rx})
 function line(x,y,w,h,s,size=16,bg=theme,fg=ink){
  if(bg)rect(x,y,w,h,bg)
  if(!s)return
  let a=el('text',{x:x+5,y:y+h/2+size*.33,fill:fg,'font-size':size,'font-weight':fg===muted?400:600,'font-family':'Georgia, serif'},s)
  const length=[...s].reduce((sum,c)=>sum+(/[MW@%]/.test(c)?.97:/[ .,:;il'!]/.test(c)?.31:/[A-Z0-9]/.test(c)?.73:.59),0)*size
  if(length>w-12 && w>12){a.setAttribute('textLength',w-12);a.setAttribute('lengthAdjust','spacingAndGlyphs')}
 }
 function rows(x,y,w,h,labels,size=16,bg=theme,fg=ink){labels.split('|').forEach((s,i)=>line(x,y+h*i,w,h,s,size,bg,fg))}
 function block(x,y,w,h,s,size=16,bg=theme,fg=ink){
  rect(x,y,w,h,bg)
  let a=[],t='',limit=Math.floor((w-18)/(size*.56))
  for(let word of s.split(' ')){if(t.length+word.length>limit&&t){a.push(t);t=''}t+=(t?' ':'')+word}if(t)a.push(t)
  let gap=Math.min(h/a.length,size*1.35)
  a.forEach((v,i)=>line(x+4,y+i*gap,w-8,gap,v,Math.min(size,gap*.83),null,fg))
 }
 function settings(x,y,w,h,labels,size=15,bg=theme){let a=labels.split('|');rect(x,y,w,h,bg);let step=h/a.length
 a.forEach((s,i)=>{let top=y+i*step
 if(s[0]==='#'){line(x,top,w,step,s.slice(1),size+2,'#262724',gold);return}
 if(s[0]==='+'||s[0]==='-'){let on=s[0]==='+';rect(x+5,top+step/2-7,14,14,on?'#cb934f':'#504f49',7);if(on)line(x+1,top,24,step,'✓',12,null,'#161614');line(x+22,top,w-23,step,s.slice(1),size,null);return}
 let [k,v]=s.split('~');line(x,top,v?w*.48:w,step,k,size,null)
 if(v){rect(x+w*.48,top+2,w*.51,step-4,'#0d1010',4);line(x+w*.48,top,w*.51,step,v,size,null)}
 })}
 const mark=(x,y,w,color=green)=>rect(x,y,w,3,color,1)
 const bottom=(y,h)=>{line(0,y,W*.36,h,'▤  Summarize now',16,'#282924');line(W*.36,y,W*.64,h,'○  Pause                 ○  No WI / AN',16)}
 switch(n){
 case 1:
 line(0,39,275,50,'Notify on extension updates');line(298,53,190,34,'Manage extensions',15,'#292a28');line(515,54,166,32,'Install extension',16,'#464743')
 line(678,94,294,25,'Import an extension from Git',14,'#252526')
 rows(40,95,580,41,'Quick Reply|Chat Translation|Image Captioning|Summarize',17);break
 case 2:
 line(76,45,451,40,'Enter the Git URL of the extension',21)
 block(50,87,475,109,'Warning: Third-party extensions can put your system at risk. Only install extensions from developers you trust. We are not responsible for damage caused by third-party extensions.',16)
 line(54,199,479,43,'Example: https://github.com/author/extension-name',15)
 line(61,319,463,33,'Branch or tag (optional)',15)
 line(71,407,281,24,'Install for all users',16,'#191a19');line(72,455,197,25,'Install just for me',16,'#614a32');line(297,455,77,25,'Cancel',15,'#191a19');break
 case 5:case 8:
 line(42,0,520,36,'Click a number below a slider to edit it.',15,theme,gold)
 if(n===8){line(0,37,W,28,'');line(16,65,338,31,'Prompts');line(365,65,238,31,'Total tokens: 177723');line(10,131,468,40,'Name');line(490,131,116,40,'Tokens');break}
 line(13,42,390,42,'OpenAI presets',18);line(509,93,109,19,'Import preset',13,'#242527')
 line(46,140,539,26,'Unlocked context size');block(10,166,583,34,'Remove the context slider limit. Only enable this if you know what you are doing.',14,theme,muted)
 line(138,200,356,32,'Context size (tokens)');line(135,246,387,34,'Max response length (tokens)')
 line(44,339,531,29,'Streaming');block(13,368,570,47,'Display the reply as it is generated. When disabled, the full reply appears once generation is complete.',15,theme,muted)
 line(197,421,240,23,'Temperature');rows(20,581,510,42,'Quick prompt edit|Utility prompts|Seed');break
 case 7:
 settings(0,0,W,225,'-Continue prefill|-Squash system messages|-Use system prompt|+Enable web search',17);mark(22,218,360)
 line(35,224,491,22,'Enable function calling');block(4,246,570,51,'Allow extensions to use tools. Requires a prompt post-processing mode that supports tools.',14,theme,muted)
 block(5,379,574,49,'Attach media to prompts when supported by the model. Video files must be under 20 MB and one minute. Audio must be under 20 MB.',14,theme,muted)
 line(0,428,340,40,'Inline image quality');line(340,428,253,40,'High     ▾');line(38,468,553,26,'Request inline images')
 block(4,494,588,34,'Allow the model to return images. Incompatible with tools, web search and system prompts.',14,theme,muted)
 line(37,528,515,25,'Request Reasoning');block(3,556,W-8,36,'Ask the model to include reasoning in its reply. This only affects visibility.',14,theme,muted)
 line(0,593,346,35,'Reasoning Effort');line(346,593,230,35,'High     ▾');block(0,669,W,H-669,'Reserves part of the response budget for reasoning. Choose Auto to let the model decide.',14,theme,muted);break
 case 11:line(0,0,W,12,'');break
 case 14:case 15:{
 const proxy=n===15
 line(22,10,800,48,'Connection Profile',21);line(8,178,W-30,44,'Chat Completion Source',17)
 line(8,218,710,28,proxy?'Google AI Studio':'Custom (OpenAI-compatible)',16)
 if(proxy){
 line(16,264,700,34,'Reverse Proxy',19)
 line(17,301,900,31,'Proxy presets');line(17,331,900,22,'Saved addresses and passwords',14,theme,muted)
 line(17,380,970,30,'Proxy name');line(17,410,930,22,'Shown in your preset list',14,theme,muted)
 line(17,468,1190,26,'Proxy server URL');line(17,494,1170,18,'Leave empty to use the default server.',14,theme,muted)
 line(16,516,1140,27,'https://proxy.example/google',16,'#0e1212');line(17,553,1150,18,'Try adding /v1 at the end if needed.',14,theme,muted)
 line(17,572,980,26,'Proxy password');line(17,598,950,19,'Used in place of the API key',14,theme,muted)
 rows(16,654,1210,25,'Third-party proxies can expose your data. Use a provider you trust.|Do not continue unless you agree to these terms.',16,theme,gold)
 line(14,709,1200,40,'');line(16,751,840,35,'Google AI Studio API key');line(50,786,890,30,'No key',15,theme,muted)
 line(16,821,920,37,'Google model')
 }else{
 line(7,259,920,33,'Custom Endpoint (Base URL)');line(8,330,1180,25,'The /chat/completions suffix is added automatically.',15,theme,muted)
 line(8,356,950,32,'Custom API Key (optional)');line(46,390,900,31,'Key saved (MultiAI)',16,theme,muted)
 line(8,432,990,36,'Enter a model ID');line(8,503,990,37,'Available models')
 }
 let y=proxy?896:582
 line(7,y,1100,33,'Prompt Post-Processing');line(12,y+36,1190,25,'Merge consecutive messages with the same role (tools enabled)')
 line(10,y+78,114,29,'Connect',16,'#252621');line(133,y+78,150,29,'More options',15,'#252621');line(290,y+78,190,29,'Test Message',15,'#252621')
 line(34,y+112,811,26,proxy?'Status check disabled':'Valid',15)
 line(40,H-41,950,40,'Auto-connect to the last server');line(1020,H-41,W-1020,40,'View hidden API keys',15,theme,gold);break}
 case 17:
 line(11,0,450,42,'Reasoning',20);settings(0,48,W,90,'+Auto-Parse      ○ Expand      ✓ Show Time|-Add to prompt                     1  Max.|#Reasoning formatting',15)
 line(4,179,204,21,'Prefix',14);line(221,179,225,21,'Suffix',14);line(3,232,451,22,'Separator',14)
 line(9,314,441,40,'Miscellaneous',18);line(33,358,422,35,'Bind to connection profile',15,theme,muted);line(10,393,431,21,'Unquoted strings',14);line(9,414,435,31,'Comma-separated, no spaces',14,theme,muted)
 line(10,446,440,29,'Start Reply With',15);line(42,500,412,35,'Show reply prefix in chat',15);break
case 19:
 line(56,7,640,40,'World Info',21);rows(20,47,650,32,'Active lorebooks for all chats|Select a lorebook…');rows(675,46,600,37,'Global activation settings|Click to expand')
 line(51,165,94,34,'New   or');line(205,208,355,30,'Search…',15,theme,muted);line(562,208,326,30,'Priority')
 line(72,239,740,38,'Name');line(838,239,471,38,'Status       Position      Depth       Order    Probability',15)
 ;['Law','Kid','Daphne','Lily','Cornelius','Draco Malfoy','Schedule','Gifts','Hogwarts','Living portraits'].forEach((v,i)=>{line(94,280+i*52,705,35,v);line(890,280+i*52,98,35,'↑ Char.',15)})
 line(0,800,W,15,'');break
 case 20:
 line(75,5,696,35,'House Wanijima / South',17);line(877,5,80,35,'↑ Char.')
 line(14,47,570,23,'Primary keywords',14);block(20,70,568,84,'House Wanijima, Wanijima family, South, Southern Duchy, southern house, black lily, rapier, Wanijima lands, Alice’s house',17)
 line(594,67,211,28,'Logic',14);line(595,97,125,37,'AND ANY ▾');line(880,64,395,34,'Optional filter',14);line(878,99,405,36,'Comma-separated list',15,theme,muted);line(718,102,92,36,'')
 ;['Scan depth','Case sensitive','Whole words','Group scoring','Automation ID'].forEach((s,i)=>rows(12+i*257,158,253,26,s+'|'+(i===4?'None':'Global setting'),14))
 line(10,211,900,49,'Content                                  Tokens: 687   (UID: 1)');rows(910,211,387,25,'○ Non-recursable        ○ Recursive|○ Prevent recursion    ○ Ignore budget',13)
 block(18,262,1268,163,'House Wanijima rules the Southern Duchy. An old and prestigious family, the Wanijimas are known for their elegance, discipline, wealth and political finesse. Their crest shows a black lily crossed with a rapier. Their colors are black, emerald and gold. At court, their name brings to mind silk, impeccable manners and an aristocratic reserve. The South is a land of fertile fields, gardens, vineyards, workshops and great estates. Its silks are among the duchy’s most prized luxuries.',18)
 rows(7,430,1286,28,'Inclusion group                            Group weight                          Sticky                            Cooldown                         Delay|Only one entry per group                   100                                         0                                     0                                     0|Filter by characters or tags                                                    Generation types|Link to specific characters or tags                                          All (default)',15);break
 case 21:line(15,9,180,44,'Law',19,'#180f08');rows(415,15,113,18,'2648 tokens|2470 permanent',12,'#180f08');line(298,102,246,29,'More…',15,'#180f08');break
 case 23:
 line(10,6,290,38,'UI Theme',18);settings(6,210,440,194,'Avatars~Rectangle|Chat style~Ripple|Media style~List|Notifications~Top center|#Theme colors')
 rows(72,405,360,24,'Main text|Italics|Underline|Quotes|Shadow|Chat background|UI background|UI borders|User messages|AI messages');break
 case 24:
 line(18,0,550,39,'User Settings',20);line(568,0,310,39,'Interface language     English ▾');line(36,39,68,43,'Account',14);line(305,40,985,43,'Search settings…',15,theme,muted)
 line(4,99,325,38,'UI Theme',17)
 settings(6,300,430,190,'Avatars~Rectangle|Chat style~Ripple|Media style~List|Notifications~Top center|#Theme colors')
 line(5,515,430,32,'Chat width                     Font size');line(5,584,430,28,'Blur strength                  Text shadow')
 settings(7,680,423,432,'-Reduced motion|-Disable blur|-Disable text shadows|-Visual novel mode|-Expand actions|-Zen sliders|-MadLab mode|+Message generation timer|+Chat timestamps|+Model icons|+Message IDs|-Hide chat avatars|+Show message token counts|+Compact input area|+Show swipe numbers on all messages|+HotSwap|-Zoom avatars on hover|+Tags as folders|-Click to edit',14)
 settings(445,97,435,645,'#Character handling|List subtitle~Character version|Import card tags~Ask|+Advanced character search|+Prefer character prompt|+Prefer character instructions|-Never resize avatars|-Static previews for animated backgrounds|-Show avatar filenames|-Spoiler-free mode|#Miscellaneous|Reload chat     Debug menu     Cleanup|-Smooth streaming|-Stream fade-in|-Message sound|+Background sounds only|-Lazy API loading|+Show lorebook import dialog|-Auto-select input text|-Markdown hotkeys|+Restore input text|-Movable UI panels|MUI preset~Keep font',14)
 line(444,742,370,41,'Custom CSS',18)
 settings(887,96,431,954,'#Chat and message handling|Messages to load~100|Streaming FPS~30|Example messages~Gradual push-out|Image swipe behavior~Generate new|Send on Enter~Auto (PC)|-Send button continues message|-Quick continue|-Quick impersonate|+Swipes and gestures|-Auto-load last chat|+Auto-scroll chat|-Auto-save message edits|+Confirm message deletion|-Auto-fix Markdown|+Block external media|-Show {{char}}: in replies|-Show {{user}}: in replies|-Show <tags> in replies|+Experimental Macro Engine|-Relax group reply requirements|-Log prompts to console|-Request token probabilities|-Show group chat turn order|+Always apply first message CSS|#Auto-swipe|#Auto-continue|#AutoComplete settings|#STscript settings|Parser flags|+STRICT_ESCAPING|+REPLACE_GETVAR',14);break
 case 26:
 line(0,0,W,63,'Backgrounds                                                 Classic    ▾       Auto-select        New folder        Upload background',20)
 line(0,63,1180,46,'Search…',16);line(0,110,550,50,'Global             Chat',18);line(24,298,180,36,'Favorites',16);break
 case 28:line(34,45,300,51,'Notify on extension updates');line(359,52,189,39,'Manage extensions',15,'#232420');line(573,52,181,39,'Install extension',15,'#232420');break
 case 29:
 line(30,34,296,36,'Update all      Update enabled',16,'#222421');line(1010,32,302,40,'Sort by load order');line(40,76,711,36,'Bundled extensions',20)
 ;[[295,'caption'],[346,'classify'],[433,'summarize'],[483,'sd'],[534,'silero-tts, edge-tts, coqui-tts'],[700,'embeddings']].forEach(([y,s])=>line(83,y-6,660,22,'Optional modules: '+s,14,theme,muted))
 line(38,728,630,42,'Installed extensions',20);line(626,990,93,26,'Close',16,'#191a19');break
 case 30:
 line(54,16,184,39,'Summarize',19);line(45,60,604,30,'Summarize with');line(54,92,572,29,'Main API')
 line(42,127,150,33,'Current summary',15);line(520,128,201,29,'Restore previous',15,'#282924')
 bottom(240,36);line(31,281,300,33,'Summary settings')
 settings(42,315,654,90,'Prompt builder|-Raw, blocking|-Raw, non-blocking|+Classic, blocking',15)
 line(47,411,610,37,'Summary prompt',17)
 ;[[584,'Target summary length (words): 1000'],[616,'API response length (tokens): 0   ·   default'],[652,'Max messages per request: 0   ·   unlimited'],[685,'Update frequency'],[720,'Update interval (messages): 0   ·   disabled'],[807,'Update interval (words): 0   ·   disabled']].forEach(([y,s])=>line(44,y,666,23,s,15))
 block(45,875,651,48,'If both intervals are above zero, either threshold can trigger a new summary.',15,theme,muted)
 line(47,930,620,27,'Injection template')
 settings(46,1021,657,172,'Injection position|+Include in World Info scanning|-None|-Before main prompt / story string|+After main prompt / story string|-At depth      0        Role: System',16);break
 case 31:line(650,0,190,33,'Restore previous',14);bottom(410,40);mark(15,446,177);break
 case 32:line(0,0,700,48,'Current summary                                     Restore previous',17);bottom(538,55);break
 case 34:line(194,8,601,43,'Alice     ·     3 December 2026',17);line(71,265,114,59,'Alice',16);line(133,1126,1100,40,'Type a message, or / for help',15,theme,muted);break
 case 36:
 line(61,44,55,40,'Law',19,'#21211d');line(140,46,180,37,'4 Oct 2026 · 18:17',16,'#21211d')
 line(153,93,298,28,'This message is hidden from the AI',16,'#2d2926');line(85,132,371,39,'Reasoning took a while',18,'#32332e');line(54,196,550,32,'Law raised an eyebrow, a faint smile on his lips.',18,'#21211d');break
 case 37:
 line(5,0,566,45,'Regex',19);line(9,46,671,48,'+ Global       + Preset       + Local          Import script',17)
 line(2,95,654,48,'Bulk edit        Queue',17);line(0,155,669,55,'Select all      Enable      Disable      Export      Delete')
 rows(8,231,635,35,'Presets|Switch between groups of active scripts.|No preset selected',16)
 rows(6,337,670,26,'Global Scripts|Apply to every character. Saved in settings.',15);mark(7,366,187)
 line(8,841,665,41,'No scripts',16);rows(7,894,661,23,'Local Scripts|Apply to Law only. Saved in the character card.',15);mark(8,916,165);break
 case 38:case 39:case 40:{
 const yy=n===38?[36,92,148]:n===39?[25,83,140,196,252]:[16,68,119]
 if(n===40)line(0,0,W,15,'')
 yy.forEach((y,i)=>{let labels=n===39?['Alice’s Stats','Alice’s Arousal','General Stats','Character Stats','Character Arousal']:['Alice’s Stats','General Stats','Character Stats']
 line(n===38?66:55,y+3,253,36,labels[i],16,n===38?'#29241b':n===39?'#09232e':'#14344a')});break}
case 41:
 rect(0,0,W,H,'#151616');line(52,36,820,75,'Chat preview',36,'#151616');line(1080,36,895,75,'Regex preview    /    Emerald',36,'#151616')
 ;[70,1090].forEach((x,i)=>{rect(x,151,895,887,'#0c1412',18)
 line(x+35,178,812,70,'✦  Alice’s Stats                                              ▾',28,'#0e4038')
 settings(x+35,273,812,437,'#Appearance|Name~Alice Wanijima|Eyes~Green|Hair~Long, red|#Outfit|Black dress, silver earrings|#Inventory|A letter sealed in green wax',24,'#0e2622')
 line(x+35,742,812,70,'✦  General Stats                                           ▾',28,'#0e4038')
 line(x+35,842,812,70,'✦  Character Stats                                        ▾',28,'#0e4038')
 if(!i){rect(x+35,250,812,465,'#0c1412');block(x+35,302,810,266,'The preview shows how the colors work together. Open the HTML file in a browser and check the same script in SillyTavern before you use it in a chat.',26,'#1c2826');line(x+35,587,812,92,'Preview.html                       Download ↓',25,'#25322d',gold)}
 });break
 case 42:
 block(0,0,W,68,'The phone vibrated on the marble shelf beneath the mirror. Its lilac case lit up with a short message.',17)
 line(296,117,410,26,'Law',16,'#101415',gold)
 block(296,144,439,98,'We finished pouring concrete in Sector Four early. Bepo said you’re there. Take your time. I’ll send a car from the garage. No need to risk your suspension on that road.',15,'#272421')
 block(0,264,W,106,'Beyond the open gallery door, Bepo sat quietly in a deep velvet armchair. He raised a hand in greeting as an assistant passed with a stack of boxes, then settled back beside the silver-haired hostess.',17);break
 case 44:
 line(24,5,654,49,'Persona Management',22);line(973,9,355,44,'Statistics     Backup     Restore',16)
 line(39,59,170,32,'Create     Search…');line(535,56,85,33,'100 / page',14)
 ;[215,385,611].forEach((y,j)=>{for(let i=0;i<(j===2?4:5);i++){let x=(j===2?36:20)+i*(j===2?164:131);line(x,y,115,26,i===4&&j===1?'Empty':'Alice',15)}})
 line(666,55,529,41,'Current persona',18);line(664,110,143,44,'Alice',18,theme,gold);line(1033,110,261,40,'More…')
 line(662,158,156,33,'Persona description',14);rows(671,200,645,19,'<basic_info>|Name: Alice Wanijima|Height: 165 cm|Weight: 49 kg|Age: 18|</basic_info>|<physical_appearance>',14)
 line(665,333,649,46,'Position                                                               Tokens: 730',15)
 rows(666,380,651,35,'In Story String / Prompt Manager|Connections|Default             Character             Chat',16);mark(819,487,177)
 line(671,595,604,40,'General settings',18);settings(666,643,656,96,'+Notify when switching personas|-Allow multiple personas per character|+Automatically link the selected persona to the chat',15);break
 case 46:
 line(118,20,501,47,'Add a character to Favorites to enable HotSwap.',15);line(18,75,229,37,'Law',18);line(335,207,110,35,'50 / page')
 ;[398,587].forEach((y,j)=>{for(let i=0;i<(j?1:5);i++)line(36+i*116,y,92,32,'Law',15)});break
 case 47:{
 const bg='#080e0a'
 line(114,17,498,40,'Add a character to Favorites to enable HotSwap.',14,bg)
 rows(414,75,128,18,'2622 tokens','14',bg);line(417,93,125,17,'2092 permanent',12,bg)
 line(303,163,246,28,'More…',16,bg);line(18,320,530,41,'Search / create tags',16,bg)
 line(21,388,455,38,'Creator’s Notes',17,bg);line(18,439,188,30,'Character Description',15,bg);line(469,441,128,31,'External media',14,bg)
 line(486,805,128,30,'Tokens: 2089',14,bg);line(12,839,173,38,'First Message',17,bg);line(454,841,148,34,'Alternate Greetings',14,bg)
 block(18,889,582,322,'The Hogwarts Express raced north, a long scarlet streak against the gray September sky. Wet fields, dark woods and the occasional village slipped past the window. The corridors smelled of coal smoke, sweets from the trolley, damp wool and old wood. Up ahead, first years were laughing and arguing about Houses. A toad squeaked indignantly in the next compartment. Almost every seat was taken. In the last carriage, beyond a door with cloudy glass, there were still a few empty seats. The silence inside felt taut as a string. Two boys sat in the compartment. One was lean and dark-haired, with sharp features and watchful gray eyes.',16,bg)
 line(490,1211,124,39,'Tokens: 530',14,bg);break}
case 48:case 49:case 50:case 51:case 53:case 57:{
 const bg=n===51||n===53||n===57?card:'#101517'
 if(n===50){
 line(12,65,398,33,'Pages and layout',19,bg,gold);line(443,57,51,43,'Done',14,bg)
 line(45,99,357,26,'Group extensions in one panel',15,bg);line(46,132,379,34,'Show context on every page',15,bg)
 settings(13,169,481,179,'Language~English|Window position~Free|Reset window size',16,bg)
 line(12,349,346,45,'Pages',17,bg,gold);rows(24,397,391,40,'Characters|Wardrobe|Story|Notebook|Appearance',16,bg)
 rows(14,597,385,34,'Connected tools|Atelier · Appearance|Appearance|Context|Characters|Notebook|Notebook',15,bg);break
 }
 if(n!==57){let top=n===48?61:n===49?54:n===51?54:51
 let labels=n===51||n===53?['Characters','Relations','Wardrobe','Story','Notebook','Theme']:['Characters','Wardrobe','Story','Notebook','Theme']
 let step=(W-52)/labels.length
 rect(18,top,W-36,43,bg)
 labels.forEach((s,i)=>line(26+i*step,top+3,step,37,s,14,i===({48:0,49:3,51:0,53:1})[n]?'#57422e':bg))
 }
 const y=({48:109,49:100,51:103,53:101,57:9})[n]
 line(12,y,W-21,33,({48:'START  0                         MESSAGES  11                           17.6k / 200k',49:'START  1106                  MESSAGES  29                        108k / 200k'})[n]||'START  1911                      MESSAGES  43                         130k / 200k',15,bg)
 if(n===48){
 line(43,232,389,34,'Law',17,bg,gold);rows(42,266,436,18,'Trust / Friendship: 2% · First signs of trust|Love / Affection: 0% · None|Desire / Attraction: 5% · Initial interest|Hostility / Conflict: 0% · None|Jealousy: 0% · None|Alice let them leave without an escort. Law kept his|name to himself and led his friends away.|Status: offscreen',14,bg)
 line(40,428,355,29,'Shachi',16,bg,gold)
 ;[['Law','Interested, serious','A shame we have to go. Better keep my name to myself. She’s had enough explanations.'],['Shachi','Surprised','What happened? Law’s already leaving. I’ll ask him outside.'],['Penguin','Wary','Time to go, then. I hope Shachi won’t argue.']].forEach(([name,mood,s],i)=>{let top=[574,681,790][i];line(95,top,400,24,name,16,bg,gold);line(95,top+24,400,19,mood,14,bg,muted);block(105,top+43,390,i===2?26:46,s,14,bg)})
 }
 if(n===49){line(23,221,448,48,'Notes       Story details         Commands       Hogwarts',15,bg);line(23,280,486,44,'Search all notes…                              + Note',16,bg);line(62,328,270,42,'Injection template',17,bg,gold);line(65,572,299,38,'Messages',17,bg,gold);line(24,796,290,38,'Saved',14,bg)}
 if(n===51){
 line(50,168,242,39,'Profile',19,bg,gold);line(354,172,46,35,'Alice',14,bg)
 line(222,224,340,46,'Alice',24,bg,gold);line(222,281,336,31,'Birthday    June 20, age 19',15,bg)
 line(252,324,290,41,'Appearance',17,bg,gold);block(229,365,333,123,'19 years old, 172 cm, 48 kg. Slim, with long red hair, bangs and green eyes. Three small moles form a triangle on her left hand. Summer freckles and the scent of lilies.',15,bg)
 line(60,519,417,34,'Outfit',18,bg,gold);line(60,575,421,36,'Inventory',18,bg,gold);line(34,615,516,31,'Smartphone with a reply from Law.',15,bg)
 line(86,744,460,25,'Law',17,bg,gold);line(86,769,460,20,'Amused, calm, sleepy',14,bg,muted)
 block(98,789,471,86,'Just like Rosi to drop a jar in the kitchen right before bed. At least his jacket survived. The paperwork is done, and tomorrow I’ll meet Alice by the metro with a hot drink.',15,bg)
 line(86,894,485,26,'Donquixote Rosinante',16,bg,gold);block(87,920,479,42,'Those sleeves catch on everything at the worst possible moment.',14,bg)
 }
 if(n===53){
 const rel=(y,h,name,values,s)=>{line(27,y,453,36,name,17,bg,gold);rows(27,y+36,535,17,['Trust / Friendship','Love / Affection','Desire / Attraction','Hostility / Conflict','Jealousy'].map((k,i)=>k+'     '+values[i]+'%').join('|'),14,bg);block(27,y+121,538,h-121,s,14,bg)}
 rel(225,197,'Law',[100,100,100,0,0],'Classmates and partners. After reading Alice’s message, Law wrote back warmly, wished her good night and reminded her about tomorrow’s exhibition. Status: present.')
 rel(438,185,'Perona',[100,85,0,0,0],'Childhood best friends. Perona is delighted that Law met Alice and warned Moria about the second dress code. Status: offscreen.')
 rel(636,200,'Rosinante',[30,20,0,0,0],'A warm family friendship. Rosinante finished up in the kitchen and plans to close the bookstore early on Thursday to make it to Alice’s exhibition. Status: present.')
 rows(30,850,499,26,'Trevis|Trust / Friendship: 0% · Estranged',15,bg)
 }
 break}
 case 52:{
 ;[['Law','Amused, relaxed, sleepy','Only Rosi could drop a jar on the kitchen floor right before bed. At least his jacket survived. The paperwork is sorted, and tomorrow I’ll meet Alice by the metro with something hot to drink.'],['Donquixote Rosinante','A little embarrassed, grateful, good-natured','These wide sleeves always catch on something. Thank goodness Law ironed my scarf and jacket for the library. Tomorrow I’ll hang the sign on the door after lunch and make my way to Park Avenue.']].forEach(([name,mood,s],i)=>{let t=i?213:66;line(75,t,481,23,name,17,card,gold);line(75,t+23,481,19,mood,14,card,muted);block(82,t+42,480,i?102:88,s,15,card)})
 break}
 case 54:case 55:{
 const law=n===54,b='#1c1813'
 line(39,12,255,42,'Profile',20,b,gold);line(law?385:349,18,55,33,law?'Law':'Alice',14,b)
 if(law){
 line(217,112,330,43,'Law',23,b,gold);rows(214,164,335,33,'Birthday   October 6|Calm, amused, sleepy',16,b)
 line(55,282,455,32,'Appearance',18,b,gold);block(32,318,534,68,'19 years old, 191 cm, 78 kg. Slim, short black hair, gray eyes. Tattoos on his arms, chest, neck and back. A short beard and gold hoops.',15,b)
 line(55,410,364,31,'Outfit',18,b,gold);block(31,450,535,47,'Gray T-shirt, dark sweatpants and hoop earrings. Barefoot under a blanket.',15,b)
 line(55,522,390,34,'Current condition',18,b,gold);block(31,557,535,52,'He smiled at Alice’s message, helped Rosinante pick up the spilled spices and went to bed.',15,b)
 line(23,858,426,52,'Notes',17,b,gold);line(492,858,82,52,'Save',15,b)
 }else{
 line(208,79,340,42,'Alice',24,b,gold);line(208,124,340,35,'Birthday   June 20, age 19',16,b)
 line(243,167,241,40,'Appearance',17,b,gold);block(211,211,353,128,'19 years old, 172 cm, 48 kg. Slim, long straight red hair, bangs and large green eyes. Three moles on her left hand, summer freckles and the scent of lilies.',15,b)
 line(53,360,382,40,'Outfit',18,b,gold);line(53,420,377,33,'Inventory',18,b,gold);line(29,453,526,38,'Smartphone with a reply from Law.',15,b)
 line(55,513,470,34,'Cycle status',17,b,gold);line(20,547,534,30,'Day 14 / 28     Ovulation',15,b);line(23,589,524,29,'Pregnancy: No       Risk: None',14,b)
 }
 ;['Arousal','Fatigue','Pain'].forEach((v,i)=>{let t=(law?[627,698,770]:[636,710,782])[i];line(29,t,396,28,v,16,b,gold);line(29,t+29,524,30,(law?['Relaxed before bed','Falling asleep in a warm bed','No pain']:['Warm and content before bed','Unwinding in her room','No pain'])[i],14,b,muted)})
 break}
case 56:{
 line(10,9,512,42,'Character Visual',18,card,gold)
 rows(8,56,452,29,'CURRENT OUTFIT|Winter clothes',16,card)
 line(540,74,113,31,'Hide preview',14,card);line(698,74,111,31,'Select outfit',14,'#b78755')
 line(51,131,307,42,'Body and clothing',19,card,gold);line(529,132,161,39,'Preview',19,card,gold)
 ;[['Hair','Loose red hair with bangs'],['Top','Black turtleneck and long olive cardigan with pockets'],['Bottom','High-waisted blue jeans'],['Underwear','Black lace'],['Shoes','Dark brown boots'],['Outerwear','Warm coat'],['Accessories','Crescent moon pendant']].forEach(([k,v],i)=>{let y=[183,268,374,451,529,604,683][i];line(89,y,238,23,k,14,card,gold);block(87,y+23,241,i===1?68:i?39:45,v,14,card)})
 block(22,752,349,56,'Save or update the outfit to keep these changes in your wardrobe.',14,card,muted)
 line(486,766,242,30,'Replace image',15,card);line(39,865,121,30,'Update outfit',14,'#a8794e');line(205,861,150,39,'Save as new',15,card);line(677,859,129,43,'Clear outfit',15,card);break}
 case 58:
 line(40,61,512,33,'Search notes…',15,'#15120e',muted)
 ;['Law and Alice agreed that her mother never goes through her daughter’s wardrobe. There is no need to pack his things away when Felicia visits. They can stay there until he comes back.','Inga shouldn’t send routes, examples or references for the December walk. Alice makes all the photography decisions herself.','Alice got her license at sixteen and drives a Range Rover Evoque with a black and white interior. She is a skilled driver and takes it on road trips.','Alice rarely goes to bed before eleven or midnight.'].forEach((s,i)=>block(24,109+i*130,490,i===3?92:111,s,16,card));break
 case 59:{
 const bg='#0b1c15'
 line(42,65,461,28,'Search goals…',15,bg,muted)
 line(31,14,265,34,'Story Goals · 1/8 · 431 tokens',14,bg,gold)
 block(55,103,416,107,'Underground laboratory. Let the characters spend several hours exploring the lab. Build suspense slowly. Make the sequence feel like an adventure. The chimera is presumed dead.',15,bg)
 ;[['Explore the underground laboratory in full.',211,28],['The generator lies below, where underground magma supplies the energy.',239,38],['A furious chimera attacks as the group reaches the bottom.',278,41],['Law disables the barrier and finds the source of the energy. One of the cores falls, and he shields Alice from the blast.',319,68],['The chimera survives the fall. It shields Alice with its body.',387,52]].forEach(([s,y,h])=>block(68,y,488,h,s,14,bg,muted))
 line(51,450,400,40,'Third night · Attempt',16,bg,gold)
 settings(42,491,517,143,'+Alice is the one who reaches out.|+After a pause she pulls him closer.|+Law is on the bed, Alice on the floor.|+They hear voices from below.',14,bg)
 line(51,646,381,41,'Second night · The lair',16,bg,gold);settings(38,687,521,123,'+Descend to the bottom of the shaft.|+Law and Alice find the entrance to the laboratory.|+Alice discovers her belongings among the bodies.',14,bg)
 line(135,821,98,28,'Export',15,'#1d2b24');line(398,821,102,28,'Import',15,'#1d2b24');break}
 case 60:
 line(19,74,513,40,'Notes      Story details       Commands       Hogwarts       College',14,card)
 line(22,129,460,30,'Search all notes…',15,'#14110e',muted);line(531,128,64,32,'Note',14,card)
 ;[173,371,505].forEach((y,i)=>line(51,y,296,32,i?'Untitled':'Injection template',17,card,gold))
 ;[431,545].forEach(y=>line(25,y,529,27,'<message from="Alice" color="orange">Message text</message>',14,card))
 line(9,729,269,41,'Saved',14,card);break
 case 61:{
 const b='#15120d'
 line(18,19,414,45,'APPEARANCE   ·   ATELIER',16,b,gold);line(47,76,433,29,'Apply Atelier styling',16,b)
 line(25,118,450,29,'Warm summer',16,b)
 line(44,162,94,23,'Pinned · Law',14,'#443424');line(179,160,91,27,'Default',14,b)
 line(47,206,149,30,'Theme',16,'#453524');line(269,205,107,30,'Background',15,b)
 line(35,248,323,45,'Fonts',16,b);line(11,298,402,30,'FROM SILLYTAVERN THEME',14,b,gold)
 ;['MAIN TEXT','QUOTES','ITALICS','UNDERLINE','TEXT SHADOW','BORDERS','PANELS','CHAT BACKDROP'].forEach((s,i)=>line(16,327+i*57.4,327,25,s,13,b,muted));break}
 default:return
 }
 stage.append(svg)
}
document.querySelectorAll('.st .photo').forEach(button=>{
 const source=button.querySelector('img')
 const stage=document.createElement('span')
 stage.className='shot-en'
 
 stage.style.setProperty('--sw',source.getAttribute('width'))
 stage.style.setProperty('--sh',source.getAttribute('height'))
 button.append(stage);stage.append(source)
 diagram(Number(source.getAttribute('src').split('/').pop().split('.')[0]),stage)
})
const view=document.createElement('dialog')
view.id='st-view'
view.setAttribute('aria-label','Screenshot viewer')
view.innerHTML='<div><span></span><button aria-label="Original size" title="Original size">⤢</button><button aria-label="Close preview">×</button></div><div class="pan"></div>'
document.body.append(view)
const pan=view.querySelector('.pan'),[zoom,close]=view.querySelectorAll('button')
pan.onclick=zoom.onclick=()=>zoom.setAttribute('aria-pressed',String(pan.classList.toggle('zoom')))
close.onclick=()=>view.close()
view.onclick=e=>{if(e.target===view)view.close()}
document.querySelectorAll('.st .photo').forEach(button=>button.onclick=()=>{
 const stage=button.querySelector('.shot-en').cloneNode(true)
 const img=stage.querySelector('img')
 img.loading='eager'
 view.querySelector('span').textContent=img.alt
 pan.replaceChildren(stage)
 pan.classList.remove('zoom')
 zoom.setAttribute('aria-pressed','false')
 view.showModal()
 pan.scrollTo(0,0)
})
document.querySelectorAll('.st .snippet button').forEach(button=>button.onclick=async()=>{
  const code=button.closest('.snippet').querySelector('code')
  try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied'}
  catch{const selection=getSelection();selection.selectAllChildren(code);button.textContent='Press Ctrl+C'}
  setTimeout(()=>button.textContent='Copy',2000)
 })
})()