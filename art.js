/* Little Studio — illustrations and controls drawn entirely with local SVG paths. */
const Studio = (() => {
  'use strict';
  const lines = {
    brush:'M8 13 18.6 2.9c2.2-2.1 4.5.3 2.6 2.6L11.7 16M3 21c2-1.7-.6-5.5 3.7-7.1a3.7 3.7 0 0 1 4.4 5.3C9.9 21.5 7.1 22.2 3 21ZM15.5 6l3 3',
    game:'M7 6h10c3 0 4 4 5 11 .5 4-3 5-5 2l-2-3H9l-2 3c-2 3-5.5 2-5-2C3 10 4 6 7 6Zm-2 5h5M7.5 8.5v5M15 12h.1M18 10h.1',
    sound:'M3 9h4l5-5v16l-5-5H3ZM16 8c2.5 2.5 2.5 5.5 0 8m3-11c4 4 4 10 0 14',mute:'M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m0-5-5 5',
    help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3.1 3.1 0 1 1 4.8 2.6c-1.1.8-1.8 1-1.8 2.4m0 3h.01',
    clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6.5V12l3.8 2.4',pause:'M8.5 5.5v13m7-13v13',play:'M6 4.7q0-1.9 1.7-.9l12.2 7.4q1.1.8 0 1.6L7.7 20.2q-1.7 1-1.7-.9Z',
    restart:'M3 4v6h6M3.4 10a8.7 8.7 0 1 1 .8 6',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',shrink:'M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4',
    save:'M12 2.8v12m-5-5 5 5 5-5M3 15.5v3.4c0 1.1.8 2.1 2 2.1h14c1.2 0 2-1 2-2.1v-3.4',undo:'M9 5 3 10l6 5M3 10h11c5 0 7 4 7 9',
    trash:'M3 6h18M9 6V3h6v3M5.5 6l1 14q.1 1 1.6 1h7.8q1.5 0 1.6-1l1-14M10 10v7m4-7v7',
    sliders:'M3 6h3m5 0h10M3 12h10m5 0h3M3 18h4m5 0h9M11 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm-6 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
    wand:'M3 18 15 6l3 3L6 21Zm9-9 3 3m-9-9v5M3.5 5.5h5M19 15v5m-2.5-2.5h5m-2-15v3m-1.5-1.5h3',next:'m9 5 7 7-7 7',x:'M6 6l12 12M18 6 6 18',check:'m5 12 5 5 9-10',
    bulb:'M9 17c0-4-4-4-4-8a7 7 0 0 1 14 0c0 4-4 4-4 8Zm1 4h4',
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='pause'?4:2.25}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${lines[name]}"/></svg>`;
  const gradient = (id,top,bottom) => `<linearGradient id="s-${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
  const common = [ ['fur','#ffcf65','#ff9a38'], ['blue','#5bd4ff','#4278fa'], ['pink','#ff9da9','#ff547a'], ['gold','#ffe781','#ffb11c'], ['purple','#d1a7ff','#9460fa'], ['green','#a8ee72','#40c693'], ['cloud','#fff','#ebf6ff'], ['peach','#fff2bf','#ffcc81'] ].map(args=>gradient(...args)).join('');
  const ink='#643525', dark='#273955';
  const fill = col => col.startsWith('#')||col==='none'?col:`url(#s-${col})`;
  const path = (d,c='none',l='none',w=2) => `<path d="${d}" fill="${fill(c)}" stroke="${l}" stroke-width="${w}"/>`;
  const dot = (x,y,r,c,l='none',w=2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill(c)}" stroke="${l}" stroke-width="${w}"/>`;
  const oval = (x,y,rx,ry,c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill(c)}"/>`;
  const rect = (x,y,w,h,r,c,l='none',s=2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill(c)}" stroke="${l}" stroke-width="${s}"/>`;
  const group = (transform,content) => `<g transform="${transform}">${content}</g>`;
  const at = (x,y,scale,content,angle=0) => group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,content);
  const glint = (x,y,s,c='#ffc42d')=>at(x,y,s,path('M0-10Q1-1 8 0 1 1 0 10-1 1-8 0-1-1 0-10Z',c,c,1.8));
  const star = path('M27 9Q32-1 37 9L44 20 57 22Q66 24 59 32L50 41 52 54Q53 63 44 59L32 53 20 59Q11 63 12 54L14 41 5 32Q-2 24 7 22L20 20Z','gold','#f49a18',2.8)+path('m24 21 6-10M10 28l7-1','none','#fff6bc',3.6);
  const face = (x,y,s) => at(x,y,s,dot(-8,0,2.6,ink)+dot(8,0,2.6,ink)+path('M-3 5Q0 9 3 5','none',ink,2.3)+oval(-13,5,3,2,'#ff8e5e')+oval(13,5,3,2,'#ff8e5e'));
  const cat = `
    <path d="M14 76Q5 59 12 43L12 18Q13 8 22 12L43 24Q54 20 70 23L91 12Q100 8 101 18L102 43Q111 64 98 80C84 97 28 98 14 76Z" fill="url(#s-fur)" stroke="${ink}" stroke-width="4.6"/>
    <path d="M20 37 19 21Q19 17 23 20L34 28ZM94 37 94 21Q94 17 90 20L79 28Z" fill="#ff8b77"/>
    <path d="M11 53Q28 56 25 60T11 61ZM13 67Q30 65 26 70L17 76ZM102 51Q85 56 89 59T103 60ZM100 66Q85 65 89 70L97 74Z" fill="#e77c2a"/>
    <path d="M31 79Q21 73 30 65C37 59 43 69 49 56Q56 44 63 56C70 68 76 59 84 65Q94 74 83 80C70 90 44 90 31 79Z" fill="#fff5db"/>
    <path d="M44 36q3 16 7 1m3 0q3 19 7 0m4-1q4 13 6-2" fill="#df792d"/>
    <g fill="#422922"><ellipse cx="36" cy="54" rx="5" ry="6.7"/><ellipse cx="78" cy="54" rx="5" ry="6.7"/></g>
    <g fill="white"><circle cx="37.5" cy="51.5" r="1.8"/><circle cx="79.5" cy="51.5" r="1.8"/></g>
    <g fill="#ff8780"><ellipse cx="30" cy="64" rx="7.5" ry="4.2"/><ellipse cx="84" cy="64" rx="7.5" ry="4.2"/></g>
    <g stroke="${ink}" stroke-width="3.4"><path d="M50 66Q57 83 64 66" fill="#ff7376"/><path d="M45 63q3 7 12-1 8 8 12 1M57 60v2" fill="none"/><path d="M54 58h6l-3 3Z" fill="${ink}"/>
    <path d="M6 61 15 63M6 72l10-3m92-8-9 2m9 9-10-3" fill="none"/></g>
    <g transform="rotate(-10 54 21)"><path d="M50 11q-6-12 4-10l5 9" stroke="#294b88" stroke-width="4" fill="#4495ff"/>
    <path d="M28 30C4 26 20 4 52 6C84 4 103 19 81 29L80 35Q55 31 30 36Z" stroke="#294b88" stroke-width="4" fill="url(#s-blue)"/>
    <path d="M31 29Q56 25 81 29" stroke="#2d68ca" stroke-width="3" fill="none"/><path d="M29 20q4-6 16-7" fill="none" stroke="#a5eeff" stroke-width="4"/></g>`;
  const cloud = path('M19 46C-6 46-5 18 16 18 22-5 55-8 62 16 76 6 88 19 88 25 109 22 112 46 92 46Z','cloud','#9ac4f1',3)+path('M23 22Q30 7 43 11','none','#fff',5);
  const arc = ['#fe7d80','#ffa354','#ffda58','#79dfac','#6fc6ff','#aa9afa'].map((col,i)=>path(`M${8+i*5} 48a${24-i*5+5} ${25-i*5+5} 0 0 1 ${58-i*10} 0`,'none',col,5.3)).join('');
  const rainbow = group('translate(-5 -4)',arc)+at(1,38,.23,cloud)+at(39,36,.23,cloud);
  const paintbrush = path('M-7 30Q-7 22 7 27L5 100Q0 116-5 100Z','#d27333','#683622',3.5)+path('M-1 66v27','none','#fcad68',3)+path('M-12 24C-11 8 1 9 5-4 19 16 16 24 8 33L-7 34Q-13 31-12 24Z','blue','#294b88',3.6)+path('M-6 18Q-1 15 2 10','none','#aff9ff',3.8)+path('M-10 33 10 33 8 52H-8Z','#ffcf69','#753c24',3.2)+path('M-7 40H8','none','#ee9438',2.8);
  const paw = path('M-15 1C-16-17 13-19 15-1 16 13-12 16-15 1Z','#fff0ce',ink,3.6)+path('m-6 3 1 6M2 4l1 5','none',ink,2.7);
  const welcome = `
    ${oval(208,203,137,9,'#e6effa')}
    ${at(116,10,3.25,arc)}
    ${at(246,102,.88,cloud)}
    ${at(83,117,.74,cloud)}
    ${at(264,30,.66,star,16)}${at(279,55,.49,face(0,0,1),16)}
    ${path('M131 177q-29-7-29 9c0 16 45 12 51-3','fur',ink,4)}
    ${path('M154 149Q129 158 134 194H245C248 172 233 153 217 149Z','blue',ink,4)}
    ${path('M181 162q11 15 22-1l13 20h-50Z','#fff4d7',ink,3)}
    ${at(113,59,1.26,cat,-5)}
    ${path('M112 200Q83 200 86 178C57 180 55 145 80 142 85 123 114 126 116 149 126 144 139 156 132 169Q147 162 158 176H245Q250 154 273 158C273 137 307 130 313 153 335 144 349 180 326 186Q327 200 305 200Z','cloud','#87b6ef',3.5)}
    ${path('M76 155q8-10 17-2m186 5q6-13 20-9','none','#fff',6)}
    ${at(294,75,1.18,paintbrush,28)}
    ${at(149,178,1.13,paw,-12)}${at(249,171,1.11,paw,20)}
    ${glint(85,92,1.44)}${glint(106,75,.58,'#ff9b51')}${glint(354,127,1.05)}${glint(313,36,.93,'#81bfff')}${glint(144,37,.87,'#9e8bff')}${glint(54,193,.65,'#6fd9dd')}
    ${dot(52,118,4,'#7bc9ff')}${dot(320,104,4.2,'#ff9fa9')}${dot(113,55,4,'#ffcc3c')}${dot(239,23,3.8,'#ffa1b7')}${dot(358,173,3.5,'#baa0ff')}
    ${at(44,49,.53,star,-17)}${at(67,60,.5,face(0,0,1),-17)}
    ${path('M34 139q9 7 6 15t-9 0q-4-8 5-9t14 12','none','#ffaf60',4.5)}
    ${path('M355 67q-13-11-16 0t14 20q21-16 16-22t-14 2Z','pink','#f66377',2)}
    ${path('M382 99q9-11 8 1t-11 4q-5-7 11-15','none','#58c8f6',4)}`;
  const hills = `
    ${path('M0 65Q47 64 92 86C170 99 234 38 310 58Q351 60 380 29V115H0Z','#d0efff')}
    ${at(247,17,.44,cloud)}${at(331,1,.28,cloud)}
    ${path('M173 116Q271 1 380 66V115Z','#98e5ac')}
    ${path('M0 75Q95 67 183 106L207 115H0Z','#a5eab0')}
    ${path('M51 115C155 87 215 133 309 72Q359 43 380 44V115Z','#67d5a4')}
    <g transform="translate(324 45)"><path d="M0 31V-22" stroke="#6060ac" stroke-width="4"/>${path('M2-21Q11-31 22-23Q32-17 40-21L37 1Q28 6 18-1Q8-8 2-1Z','pink','#dc5764',2)}${dot(0,-23,4,'gold','#ee9831')}${at(9,-23,.33,star,10)}</g>
    ${[244,286,347,366,65,116,208].map((x,i)=>dot(x,90+Math.sin(i*5)*11,2.4,i%2?'#fff':'#fff179')+path(`M${x-6} 100l-3-6m3 6 3-6`,'none','#4dc395',2.3)).join('')}${at(283,54,.41,star,-10)}${glint(356,44,.62)}${glint(268,78,.48,'#fff')}`;
  const repeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const radial = (n,shape)=>repeat(n,i=>group(`rotate(${i*360/n} 32 32)`,shape));
  const heart = path('M32 56C-20 24 13-7 32 15 51-7 84 24 32 56Z','pink','#ea4975',3)+path('M13 24q1-7 8-8','none','#ffdedb',4);
  const flower = radial(5,oval(32,17,12,14,'pink'))+dot(32,32,11,'gold','#fff2c7',2);
  const butterfly = path('M32 28C2-6-5 21 13 36-2 57 25 61 32 42 39 61 66 57 51 36 69 21 62-6 32 28Z','purple','#704fc3',2.5)+path('M32 28q2-14-9-18m9 18q-2-14 9-18','none',dark,3)+dot(17,26,6,'#ffcf65')+dot(47,26,6,'#ffcf65')+dot(21,43,5,'#ffb2df')+dot(43,43,5,'#ffb2df')+rect(28,22,8,26,4,dark);
  const palette=path('M35 5C1 4-7 48 27 58Q45 63 41 47Q38 39 49 38C71 38 58 5 35 5ZM29 42a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z','peach','#ae623a',2.8)+dot(14,28,5,'#62b7ff')+dot(23,17,5,'#54ce94')+dot(36,15,5,'#ff696a')+dot(47,23,5,'#9a87ff')+at(61,7,.53,paintbrush,35);
  const shapes = {
    heart,star,flower,butterfly,rainbow,palette,hills,welcome,cat,
    leaf: path('M31 58C26 22 64 42 58 5 33 6 26 19 31 35 29 18 12 16 4 18Q3 43 27 40Z','green','#2caa72',3)+path('M30 55Q26 38 45 19M30 46 15 28','none','#268e65',3),
    fire: path('M32 60C5 58 2 35 17 19Q15 33 22 31C33 25 22 9 30 2Q45 11 47 27L53 19Q69 56 32 60Z','pink','#e2542e',2.7)+path('M31 58Q14 52 25 40L28 45Q36 40 35 27C49 42 49 56 31 58Z','gold'),
    ice: radial(6,path('M32 5V32M23 12l9 8 9-8','none','#48b3ed',5))+dot(32,32,6,'#b4efff','#4899ff',2),
    flag: group('rotate(8 32 33)',path('M12 58V8','none','#536a98',6)+path('M15 12Q27 3 39 12Q49 18 59 12L57 39Q47 46 32 36 24 32 15 38Z','pink','#e95169',2)+dot(12,7,5,'gold')+at(22,13,.34,star)),
    cup: path('M18 13H5Q5 35 25 33M46 13H59Q60 35 39 33M32 39v12','none','#ec931a',6)+path('M13 6H51C51 57 13 57 13 6Z','gold','#e88c1f',2.7)+rect(11,4,42,7,3,'#ffdc53','#e88c1f')+rect(17,50,30,10,3,'#f49528','#cd7820')+rect(24,53,16,4,1,'#ffed93')+path('m32 13 4 7 8 1-6 6 1 8-7-4-7 4 1-8-6-6 8-1Z','#fffbdc'),
    blocks: group('rotate(-8 32 32)',rect(5,32,27,24,4,'blue','#3f75df')+rect(33,32,27,24,4,'pink','#e75661')+rect(17,8,29,24,5,'gold','#eb9522')+dot(31,20,5,'#fff6d9')+rect(13,39,11,10,1,'#fff')+path('M40 50l6-12 7 12Z','#fff')),
    painter: path('M31 5v12M20 37 10 60m34-23 10 23','none','#b77344',6)+rect(4,10,56,40,5,'#ffdc87','#a96238',2.8)+rect(8,14,48,32,3,'#e4f8ff')+at(7,9,.77,rainbow)+rect(2,48,60,5,2,'#f6ae57','#a96238',2)+at(61,14,.43,paintbrush,23),
    coloring: group('rotate(-12 32 32)',rect(6,8,45,49,6,'blue','#3157bc',2.6)+rect(12,8,40,45,4,'#fffdeb','#3157bc',2.6)+at(15,13,.52,butterfly)+path('M5 18h9M5 30h9M5 42h9','none','#345eac',3))+group('rotate(22 50 33)',rect(45,10,11,36,2,'pink','#b54256')+path('M45 45h11l-5.5 12Z','peach','#b54256')+path('M46 18h9','none','#fff',3)),
    cake: oval(32,52,31,8,'#a097ef')+rect(6,24,52,30,8,'pink','#bd4e42',2.5)+rect(7,37,50,7,2,'#ffe2a2')+path('M6 30V21Q31 11 58 21V30Q56 38 49 30T37 32Q32 41 26 32T15 30Q10 38 6 30Z','#fff5e4','#d26b59',2.3)+[17,32,47].map(x=>dot(x,17,7,'pink','#cf384e')+path(`M${x-4} 9l5 3 3-6`,'none','#38b477',3.7)).join(''),
    pixel: ['0110110','1221221','1322221','1222221','0122210','0012100','0001000'].map((row,y)=>[...row].map((p,x)=>p==='0'?'':rect(x*8+4,y*7.5+7,8.2,7.7,1,['','#b33268','#ff648e','#ffcee0'][+p])).join('')).join('')+glint(55,51,.72),
    fireworks: radial(10,path('M32 16V6M36 23l2-7','none','#9e73ef',3.5)+dot(32,4,2.4,'#ff6583')+dot(38,13,2,'#f29334'))+radial(6,path('M32 26V20','none','#ff7b43',3))+dot(32,32,7,'gold')+glint(54,47,1)+glint(13,12,.9),
    mandala:radial(8,path('M32 32Q18 14 32 2 46 14 32 32Z','blue','#5761d5'))+group('rotate(22.5 32 32)',radial(8,path('M32 32Q21 19 32 9 43 19 32 32Z','purple','#8450df')))+at(16,16,.5,flower),
    stamps: group('rotate(14 32 32)',rect(13,6,43,49,9,'#b1f0d7','#429c9c',2.5))+group('rotate(-12 32 32)',rect(6,8,45,49,8,'#fff4e5','#ed9957',2.6)+at(11,11,.56,star)+face(29,31,.55)+path('M37 57V45H51Z','#ffb07d','#ed9957')),
    dots: path('M9 49 17 15 37 9 57 32 32 53Z','none','#6898e6',3)+dot(9,49,6,'blue')+dot(17,15,6,'pink')+dot(37,9,5,'green')+dot(57,32,5,'purple')+dot(32,53,5,'gold')+group('rotate(37 42 30)',rect(35,2,14,37,3,'gold','#ad6432')+path('M35 39h14l-7 12Z','#ffe7c4','#ad6432')+rect(35,2,14,8,2,'pink','#ad6432')),
    bubble:dot(43,20,17,'pink','#e65578')+dot(22,37,20,'blue','#3d88d5')+dot(51,48,8,'green')+path('M12 37h20m-10-10v20M36 20h14','none','#fff',4),
    memory: group('rotate(12 39 29)',rect(23,5,34,45,5,'pink','#db4d6f',2.6)+at(32,9,.36,star))+group('rotate(-9 24 37)',rect(7,14,35,44,5,'blue','#2567bb',2.6)+dot(18,29,6,dark)+dot(33,29,6,dark)+dot(25,37,13,'#fff')+face(25,37,.77)),
    piano:rect(2,10,60,44,6,'purple','#544796',3)+repeat(6,i=>rect(5+i*9,23,9,27,2,'#fff','#7168b2',1.6))+[11,20,38,47].map(x=>rect(x,22,6,16,2,dark)).join('')+repeat(4,i=>dot(10+7*i,17,2.5,['pink','gold','green','blue'][i])),
    fishing: path('M43 31 61 18V47L43 36Z','gold','#b36130')+path('M3 34Q25-2 49 30L49 37Q29 65 3 34Z','gold','#b36130',3)+path('M25 18q-9 15 0 29M37 20q-8 12 0 24','none','#fff',5)+dot(16,30,3.4,dark)+dot(9,15,5,'blue'),
    balloon:[['gold',16,29],['blue',48,27],['pink',32,20]].map(([c,x,y])=>path(`M${x} ${y+15}q5 8 ${32-x} ${56-y} `,'none','#937ea8')+oval(x,y,14,17,c)+oval(x-5,y-7,3,4,'#fff')).join(''),
    rocket:group('rotate(37 32 32)',path('m24 44 8 18 8-18Z','gold')+path('M15 50Q11 30 32 30T49 50L32 43Z','pink','#ce4556')+path('M22 46Q15 17 32 3 49 17 42 46Z','#fff','#426ab5',2.6)+path('M22 17Q25 7 32 3L42 17Z','pink')+dot(32,29,7,'blue','#4865a3'))+glint(11,15,.8),
    bunny:group('rotate(-12 32 32)',[20,44].map(x=>rect(x-7,3,14,35,8,'#fff','#b88494',2.6)+rect(x-3,8,6,20,5,'pink')).join('')+rect(7,23,50,36,17,'#fff','#b88494',2.6)+face(32,38,1.38)),
    orchard:path('M32 18C-9 4 4 68 32 56 60 68 73 4 32 18Z','pink','#c53f45',3)+path('M32 19Q36 0 52 5 52 18 32 19Z','green','#378f53')+path('M32 21 26 7','none',ink,4)+oval(19,28,5,6,'#ffe1da'),
    mole: oval(32,53,31,8,'green')+dot(15,24,9,'#995a37')+dot(49,24,9,'#995a37')+rect(9,15,46,40,19,'#bf8154',ink,2.6)+oval(32,43,15,11,'#ffecb6')+face(32,35,1.28)+oval(32,38,5,4,'#66392b')+at(7,-1,.39,star,-12),
  };
  const views = {cat:'1 -3 111 98',welcome:'0 0 410 217',hills:'0 0 380 115'};
  const view = n => views[n] || '0 0 64 64';
  const sprite = Object.keys(shapes).map(n => `<symbol id="ill-${n}" viewBox="${view(n)}" stroke-linecap="round" stroke-linejoin="round">${shapes[n]}</symbol>`).join('');
  const art = n => `<svg aria-hidden="true" viewBox="${view(n)}" ${n==='hills'?'preserveAspectRatio="none"':''}><use href="#ill-${n}" width="100%" height="100%"/></svg>`;
  document.body.insertAdjacentHTML('afterbegin',`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${common}${sprite}</defs></svg>`);
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  document.querySelectorAll('[data-art]').forEach(el=>el.innerHTML=art(el.dataset.art));
  document.getElementById('scenery').innerHTML=`<svg viewBox="0 0 1440 990" preserveAspectRatio="none">
    <g opacity=".83">${at(-109,244,2.3,cloud)}${at(1312,387,2.2,cloud)}${at(-80,691,1.7,cloud)}${at(1206,817,3.4,cloud)}</g>
    ${glint(70,468,1.4,'#ffd56f')}${glint(39,500,.68,'#fff')}${glint(1387,230,1.32,'#fff')}${glint(1345,653,1.9,'#ffda75')}${glint(91,862,1.18,'#fff')}${glint(1412,768,.98,'#89cfff')}
    ${path('M0 902Q156 847 340 988L741 995H0M893 991Q1170 900 1440 892V990Z','#c8effa')}
    ${path('M0 962C151 909 434 909 596 997H0M1081 992Q1310 886 1440 963V991Z','#bceede')}</svg>`;
  const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view('cat')}" stroke-linejoin="round" stroke-linecap="round"><defs>${common}</defs>${cat}</svg>`;
  document.querySelector('link[rel="icon"]').href = `data:image/svg+xml,${encodeURIComponent(favicon)}`;
  return { art, icon };
})();
