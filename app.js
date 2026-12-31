(() => {
  'use strict';

  /* =========================================================
     1. Rich Synthesized Sound Effects (Web Audio API)
     ========================================================= */
  class SoundEngine {
    constructor() { this.ctx = null; this.enabled = true; }
    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return this.ctx;
    }
    play(type, idx = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.value = 0.16;
      master.connect(ctx.destination);
      const tone = (t, f1, f2, dur, delay = 0, vol = 0.45) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = t;
        osc.frequency.setValueAtTime(f1, now + delay);
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), now + delay + dur);
        g.gain.setValueAtTime(vol, now + delay);
        g.gain.exponentialRampToValueAtTime(0.01, now + delay + dur);
        osc.connect(g);
        g.connect(master);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.015);
      };
      const C_SCALE = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.5];

      if (type === 'pop') tone('sine', 640, 920, 0.08, 0, 0.36);
      else if (type === 'piano') {
        const f = C_SCALE[idx % 8];
        tone('triangle', f, f * 1.003, 0.34, 0, 0.56);
        tone('sine', f * 2, f * 2, 0.16, 0, 0.16);
      } else if (type === 'scale') {
        const f = C_SCALE[idx % C_SCALE.length];
        tone('triangle', f, f * 1.02, 0.18, 0, 0.48);
      } else if (type === 'firework') {
        tone('sine', 260, 760, 0.12, 0, 0.28);
        tone('triangle', 840, 340, 0.24, 0.06, 0.44);
        tone('sine', 1140, 620, 0.18, 0.1, 0.26);
      } else if (type === 'balloon') {
        tone('sine', 520, 1200, 0.07, 0, 0.45);
        tone('triangle', 880, 320, 0.08, 0.03, 0.28);
      } else if (type === 'bonk') {
        tone('triangle', 380, 740, 0.08, 0, 0.42);
        tone('sine', 740, 980, 0.09, 0.04, 0.36);
      } else if (type === 'spark') {
        tone('sine', 740 + Math.random() * 280, 1120, 0.06, 0, 0.22);
      } else if (type === 'jump') {
        tone('sine', 300, 680, 0.14, 0, 0.4);
      } else if (type === 'splash') {
        tone('sine', 420, 170, 0.14, 0, 0.36);
        tone('triangle', 260, 520, 0.1, 0.05, 0.24);
      } else if (type === 'reel') {
        tone('triangle', 460, 620, 0.08, 0, 0.28);
      } else if (type === 'catch') {
        [587.3, 880, 1174.6].forEach((f, i) => tone('triangle', f, f * 1.03, 0.14, i * 0.05, 0.46));
      } else if (type === 'golden') {
        [659.25, 880, 1046.5, 1318.5].forEach((f, i) => tone('triangle', f, f * 1.02, 0.18, i * 0.055, 0.5));
      } else if (type === 'levelup') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone('triangle', f, f * 1.02, 0.22, i * 0.08, 0.5));
      } else if (type === 'oops') {
        tone('sawtooth', 260, 155, 0.2, 0, 0.24);
      } else if (type === 'birthday') {
        [523.25, 523.25, 587.33, 523.25, 698.46, 659.25].forEach((f, i) => tone('triangle', f, f * 1.01, 0.22, i * 0.17, 0.46));
      } else if (type === 'ok') {
        [523.25, 659.25, 783.99].forEach((f, i) => tone('sine', f, f * 1.01, 0.18, i * 0.07, 0.44));
      } else if (type === 'win') {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone('triangle', f, f * 1.01, 0.28, i * 0.09, 0.48));
      }
    }
  }
  const sfx = new SoundEngine();

  /* =========================================================
     2. Shared Constants & Grade 2-3 Challenge Content
     ========================================================= */
  const STAGE_W = 480;
  const STAGE_H = 320;
  const HOOK_X = 28;
  const HOOK_TOP_Y = 30;
  const HOOK_BOTTOM_Y = -142;
  const BUNNY_X = -138;
  const BUNNY_GROUND_Y = -98;
  const MOLE_HOLES = [
    { x: -128, y: -14 }, { x: 0, y: -14 }, { x: 128, y: -14 },
    { x: -128, y: -90 }, { x: 0, y: -90 }, { x: 128, y: -90 },
  ];

  // 7 Connect-the-dots pictures (Level 2+ hides dashed guides only AFTER finishing Level 1's picture!)
  const DOT_PICTURES = [
    { name: '❤️ 大爱心', fill: 'rgba(244, 63, 94, 0.36)', stroke: '#F43F5E', pts: [[0, 32], [-48, 84], [-108, 42], [-96, -24], [0, -96], [96, -24], [108, 42], [48, 84]] },
    { name: '⭐ 五角星', fill: 'rgba(250, 204, 21, 0.42)', stroke: '#F59E0B', pts: [[0, 98], [26, 30], [98, 28], [40, -14], [62, -88], [0, -44], [-62, -88], [-40, -14], [-98, 28], [-26, 30]] },
    { name: '🏠 童话小房子', fill: 'rgba(56, 189, 248, 0.34)', stroke: '#0284C7', pts: [[0, 98], [102, 22], [74, 22], [74, -84], [-74, -84], [-74, 22], [-102, 22]] },
    { name: '👑 公主小皇冠', fill: 'rgba(251, 191, 36, 0.44)', stroke: '#D97706', pts: [[-92, -62], [-106, 52], [-42, 4], [0, 88], [42, 4], [106, 52], [92, -62]] },
    { name: '🐟 可爱小金鱼', fill: 'rgba(251, 146, 60, 0.38)', stroke: '#EA580C', pts: [[104, 6], [42, 64], [-28, 52], [-66, 12], [-116, 54], [-116, -46], [-66, -6], [-28, -50], [42, -56]] },
    { name: '🦋 漂亮蝴蝶', fill: 'rgba(236, 72, 153, 0.34)', stroke: '#DB2777', pts: [[0, 36], [-86, 86], [-108, 10], [-42, -10], [-82, -78], [0, -46], [82, -78], [42, -10], [108, 10], [86, 86]] },
    { name: '🚀 太空火箭', fill: 'rgba(99, 102, 241, 0.34)', stroke: '#4F46E5', pts: [[0, 104], [48, 42], [48, -40], [84, -82], [32, -72], [0, -96], [-32, -72], [-84, -82], [-48, -40], [-48, 42]] },
  ];

  // Fairy-Tale Coloring Book Scenes (ALL regions start crisp white #FFFFFF so kids clearly see what's left!)
  const COLORING_SWATCHES = [
    { id: '#FB7185', label: '草莓红' },
    { id: '#FB923C', label: '橘子橙' },
    { id: '#FACC15', label: '柠檬黄' },
    { id: '#4ADE80', label: '青草绿' },
    { id: '#38BDF8', label: '天空蓝' },
    { id: '#A78BFA', label: '梦幻紫' },
    { id: '#F472B6', label: '公主粉' },
    { id: 'rainbow', label: '🌈' },
  ];

  const COLORING_PAGES = [
    {
      name: '🦋 漂亮大蝴蝶',
      regions: [
        { id: 'sun', kind: 'circle', x: -172, y: 96, r: 30, def: '#FFFFFF' },
        { id: 'tlWing', kind: 'ellipse', x: -82, y: 36, rx: 74, ry: 54, def: '#FFFFFF' },
        { id: 'trWing', kind: 'ellipse', x: 82, y: 36, rx: 74, ry: 54, def: '#FFFFFF' },
        { id: 'blWing', kind: 'ellipse', x: -64, y: -44, rx: 56, ry: 44, def: '#FFFFFF' },
        { id: 'brWing', kind: 'ellipse', x: 64, y: -44, rx: 56, ry: 44, def: '#FFFFFF' },
        { id: 'lSpot', kind: 'circle', x: -94, y: 40, r: 22, def: '#FFFFFF' },
        { id: 'rSpot', kind: 'circle', x: 94, y: 40, r: 22, def: '#FFFFFF' },
        { id: 'body', kind: 'ellipse', x: 0, y: -12, rx: 18, ry: 68, def: '#FFFFFF' },
        { id: 'head', kind: 'circle', x: 0, y: 66, r: 24, def: '#FFFFFF' },
      ],
    },
    {
      name: '🏰 童话小城堡',
      regions: [
        { id: 'sun', kind: 'circle', x: -172, y: 96, r: 30, def: '#FFFFFF' },
        { id: 'mainWall', kind: 'rect', x: -78, y: -110, w: 156, h: 122, def: '#FFFFFF' },
        { id: 'lTower', kind: 'rect', x: -146, y: -110, w: 68, h: 162, def: '#FFFFFF' },
        { id: 'rTower', kind: 'rect', x: 78, y: -110, w: 68, h: 162, def: '#FFFFFF' },
        { id: 'lRoof', kind: 'tri', pts: [[-156, 52], [-112, 126], [-68, 52]], def: '#FFFFFF' },
        { id: 'rRoof', kind: 'tri', pts: [[68, 52], [112, 126], [156, 52]], def: '#FFFFFF' },
        { id: 'cRoof', kind: 'tri', pts: [[-54, 12], [0, 96], [54, 12]], def: '#FFFFFF' },
        { id: 'door', kind: 'rect', x: -30, y: -110, w: 60, h: 72, def: '#FFFFFF' },
        { id: 'win', kind: 'circle', x: 0, y: -12, r: 20, def: '#FFFFFF' },
      ],
    },
    {
      name: '🧁 草莓纸杯蛋糕',
      regions: [
        { id: 'plate', kind: 'ellipse', x: 0, y: -114, rx: 155, ry: 22, def: '#FFFFFF' },
        { id: 'cup', kind: 'rect', x: -76, y: -108, w: 152, h: 82, def: '#FFFFFF' },
        { id: 'cream1', kind: 'ellipse', x: 0, y: -12, rx: 102, ry: 38, def: '#FFFFFF' },
        { id: 'cream2', kind: 'ellipse', x: 0, y: 34, rx: 78, ry: 34, def: '#FFFFFF' },
        { id: 'cream3', kind: 'ellipse', x: 0, y: 74, rx: 50, ry: 26, def: '#FFFFFF' },
        { id: 'cherry', kind: 'circle', x: 0, y: 112, r: 24, def: '#FFFFFF' },
        { id: 'lStar', kind: 'circle', x: -142, y: 52, r: 26, def: '#FFFFFF' },
        { id: 'rStar', kind: 'circle', x: 142, y: 52, r: 26, def: '#FFFFFF' },
      ],
    },
    {
      name: '🦕 微笑小恐龙',
      regions: [
        { id: 'sun', kind: 'circle', x: -168, y: 96, r: 30, def: '#FFFFFF' },
        { id: 'tail', kind: 'tri', pts: [[-175, -52], [-66, -18], [-74, -84]], def: '#FFFFFF' },
        { id: 'leg1', kind: 'rect', x: -58, y: -122, w: 38, h: 58, def: '#FFFFFF' },
        { id: 'leg2', kind: 'rect', x: 14, y: -122, w: 38, h: 58, def: '#FFFFFF' },
        { id: 'body', kind: 'ellipse', x: -10, y: -40, rx: 86, ry: 58, def: '#FFFFFF' },
        { id: 'belly', kind: 'ellipse', x: 12, y: -48, rx: 46, ry: 34, def: '#FFFFFF' },
        { id: 'neck', kind: 'rect', x: 46, y: -18, w: 46, h: 78, def: '#FFFFFF' },
        { id: 'head', kind: 'ellipse', x: 96, y: 66, rx: 54, ry: 36, def: '#FFFFFF' },
        { id: 'spot', kind: 'circle', x: -42, y: -26, r: 18, def: '#FFFFFF' },
      ],
    },
  ];

  // Magic Cake Decorator: Exact Flavor + Multi-Topping Orders!
  const CAKE_FLAVORS = [
    { name: '🍓草莓', full: '🍓 草莓奶油', base: '#FBCFE8', stroke: '#EC4899', drip: '#FFF1F2', trim: '#F472B6' },
    { name: '🍮香草', full: '🍮 香草布丁', base: '#FEF3C7', stroke: '#F59E0B', drip: '#FFFFFF', trim: '#FBBF24' },
    { name: '🍫巧克', full: '🍫 丝滑巧克力', base: '#D6B29C', stroke: '#78350F', drip: '#7C2D12', trim: '#FDE68A' },
    { name: '🫐蓝莓', full: '🫐 蓝莓梦幻', base: '#DDD6FE', stroke: '#7C3AED', drip: '#F5F3FF', trim: '#A78BFA' },
  ];
  const CAKE_TOPPINGS = [
    { id: 'strawberry', label: '🍓 草莓', icon: '🍓' },
    { id: 'cherry', label: '🍒 樱桃', icon: '🍒' },
    { id: 'candle', label: '🕯️ 蜡烛', icon: '🕯️' },
    { id: 'sprinkle', label: '🍬 糖豆', icon: '🍬' },
    { id: 'bow', label: '🎀 蝴蝶结', icon: '🎀' },
    { id: 'star', label: '⭐ 饼干星', icon: '⭐' },
  ];
  const CAKE_ORDERS = [
    { title: '小兔订单', flavorIdx: 0, req: [{ id: 'strawberry', icon: '🍓', need: 4 }, { id: 'candle', icon: '🕯️', need: 3 }] },
    { title: '小猫订单', flavorIdx: 2, req: [{ id: 'cherry', icon: '🍒', need: 4 }, { id: 'bow', icon: '🎀', need: 3 }] },
    { title: '小熊订单', flavorIdx: 1, req: [{ id: 'star', icon: '⭐', need: 4 }, { id: 'sprinkle', icon: '🍬', need: 3 }, { id: 'candle', icon: '🕯️', need: 2 }] },
    { title: '公主订单', flavorIdx: 3, req: [{ id: 'strawberry', icon: '🍓', need: 3 }, { id: 'bow', icon: '🎀', need: 3 }, { id: 'star', icon: '⭐', need: 3 }] },
  ];

  // Pixel Art Board (10 cols x 8 rows — exact color match!)
  const PIXEL_COLS = 10;
  const PIXEL_ROWS = 8;
  const PIXEL_CELL = 33;
  const PIXEL_SWATCHES = [
    { id: '#EF4444', label: '红' },
    { id: '#F97316', label: '橙' },
    { id: '#FACC15', label: '黄' },
    { id: '#22C55E', label: '绿' },
    { id: '#38BDF8', label: '蓝' },
    { id: '#A855F7', label: '紫' },
    { id: '#F472B6', label: '粉' },
    { id: 'eraser', label: '⬜' },
  ];
  const PIXEL_TEMPLATES = [
    { name: '❤️ 大爱心', cells: [[2,1,'#EF4444'],[3,1,'#EF4444'],[6,1,'#EF4444'],[7,1,'#EF4444'],[1,2,'#EF4444'],[2,2,'#F472B6'],[3,2,'#EF4444'],[4,2,'#EF4444'],[5,2,'#EF4444'],[6,2,'#EF4444'],[7,2,'#EF4444'],[8,2,'#EF4444'],[1,3,'#EF4444'],[2,3,'#EF4444'],[3,3,'#EF4444'],[4,3,'#EF4444'],[5,3,'#EF4444'],[6,3,'#EF4444'],[7,3,'#EF4444'],[8,3,'#EF4444'],[2,4,'#EF4444'],[3,4,'#EF4444'],[4,4,'#EF4444'],[5,4,'#EF4444'],[6,4,'#EF4444'],[7,4,'#EF4444'],[3,5,'#EF4444'],[4,5,'#EF4444'],[5,5,'#EF4444'],[6,5,'#EF4444'],[4,6,'#EF4444'],[5,6,'#EF4444']] },
    { name: '👑 小皇冠', cells: [[1,2,'#FACC15'],[4,1,'#FACC15'],[5,1,'#FACC15'],[8,2,'#FACC15'],[1,3,'#FACC15'],[2,3,'#FACC15'],[4,2,'#FACC15'],[5,2,'#FACC15'],[7,3,'#FACC15'],[8,3,'#FACC15'],[1,4,'#FACC15'],[2,4,'#FACC15'],[3,4,'#FACC15'],[4,4,'#EF4444'],[5,4,'#EF4444'],[6,4,'#FACC15'],[7,4,'#FACC15'],[8,4,'#FACC15'],[1,5,'#F97316'],[2,5,'#F97316'],[3,5,'#F97316'],[4,5,'#F97316'],[5,5,'#F97316'],[6,5,'#F97316'],[7,5,'#F97316'],[8,5,'#F97316']] },
    { name: '🌈 小彩虹', cells: [[2,2,'#EF4444'],[3,1,'#EF4444'],[4,1,'#EF4444'],[5,1,'#EF4444'],[6,1,'#EF4444'],[7,2,'#EF4444'],[1,3,'#EF4444'],[8,3,'#EF4444'],[2,3,'#F97316'],[3,2,'#F97316'],[4,2,'#F97316'],[5,2,'#F97316'],[6,2,'#F97316'],[7,3,'#F97316'],[3,3,'#FACC15'],[4,3,'#FACC15'],[5,3,'#FACC15'],[6,3,'#FACC15'],[3,4,'#22C55E'],[4,4,'#22C55E'],[5,4,'#22C55E'],[6,4,'#22C55E'],[4,5,'#38BDF8'],[5,5,'#38BDF8']] },
    { name: '😊 开心笑脸', cells: [[3,1,'#FACC15'],[4,1,'#FACC15'],[5,1,'#FACC15'],[6,1,'#FACC15'],[2,2,'#FACC15'],[3,2,'#FACC15'],[4,2,'#FACC15'],[5,2,'#FACC15'],[6,2,'#FACC15'],[7,2,'#FACC15'],[2,3,'#FACC15'],[3,3,'#38BDF8'],[4,3,'#FACC15'],[5,3,'#FACC15'],[6,3,'#38BDF8'],[7,3,'#FACC15'],[2,4,'#FACC15'],[3,4,'#F472B6'],[4,4,'#FACC15'],[5,4,'#FACC15'],[6,4,'#F472B6'],[7,4,'#FACC15'],[2,5,'#FACC15'],[3,5,'#EF4444'],[4,5,'#EF4444'],[5,5,'#EF4444'],[6,5,'#EF4444'],[7,5,'#FACC15'],[3,6,'#FACC15'],[4,6,'#FACC15'],[5,6,'#FACC15'],[6,6,'#FACC15']] },
  ];

  // 6 Beloved Piano Songs
  const PIANO_KEYS = [
    { num: '1', name: 'Do', color: '#F43F5E', light: '#FDA4AF' },
    { num: '2', name: 'Re', color: '#F97316', light: '#FDBA74' },
    { num: '3', name: 'Mi', color: '#EAB308', light: '#FDE047' },
    { num: '4', name: 'Fa', color: '#22C55E', light: '#86EFAC' },
    { num: '5', name: 'Sol', color: '#0EA5E9', light: '#7DD3FC' },
    { num: '6', name: 'La', color: '#6366F1', light: '#A5B4FC' },
    { num: '7', name: 'Si', color: '#A855F7', light: '#D8B4FE' },
    { num: '8', name: 'Do+', color: '#EC4899', light: '#F9A8D4' },
  ];
  const PIANO_SONGS = [
    { name: '⭐ 小星星', notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
    { name: '🐯 两只老虎', notes: [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 2, 3, 4] },
    { name: '🐝 小蜜蜂', notes: [4, 2, 2, 3, 1, 1, 0, 1, 2, 3, 4, 4, 4] },
    { name: '🐑 小羊羔', notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4] },
    { name: '🔔 铃儿响叮当', notes: [2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3] },
    { name: '🦆 数鸭子', notes: [2, 4, 5, 5, 4, 2, 4, 2, 1, 0, 1, 2, 4, 2] },
  ];

  // 8 Animal Cards
  const MEMORY_ANIMALS = [
    { id: 'cat', name: '小猫', bg: '#FFE4E6', face: '#FDA4AF', ear: '#FB7185' },
    { id: 'panda', name: '熊猫', bg: '#E0F2FE', face: '#FFFFFF', ear: '#1E293B' },
    { id: 'frog', name: '青蛙', bg: '#DCFCE7', face: '#4ADE80', ear: '#16A34A' },
    { id: 'fox', name: '狐狸', bg: '#FFEDD5', face: '#FB923C', ear: '#EA580C' },
    { id: 'chick', name: '小鸡', bg: '#FEF9C3', face: '#FDE047', ear: '#F59E0B' },
    { id: 'pig', name: '小猪', bg: '#FCE7F3', face: '#F9A8D4', ear: '#EC4899' },
    { id: 'bear', name: '小熊', bg: '#FEF3C7', face: '#D97706', ear: '#92400E' },
    { id: 'rabbit', name: '小兔', bg: '#F3E8FF', face: '#FFFFFF', ear: '#C084FC' },
  ];

  const PAINTER_STYLES = [
    { id: 'rainbow', label: '🌈 彩虹笔' },
    { id: 'star', label: '⭐ 星星笔' },
    { id: 'heart', label: '💖 爱心笔' },
    { id: 'flower', label: '🌸 花朵笔' },
    { id: 'ice', label: '❄️ 冰雪笔' },
  ];
  const FIREWORK_STYLES = [
    { id: 'burst', label: '🎆 五彩花' },
    { id: 'heart', label: '❤️ 爱心烟花' },
    { id: 'star', label: '⭐ 星星烟花' },
    { id: 'double', label: '🌈 双层礼花' },
  ];
  const STAMP_OPTIONS = [
    { id: 'flower', label: '🌸 花朵', icon: '🌸' },
    { id: 'star', label: '⭐ 星星', icon: '⭐' },
    { id: 'heart', label: '❤️ 爱心', icon: '❤️' },
    { id: 'crown', label: '👑 皇冠', icon: '👑' },
    { id: 'rainbow', label: '🌈 彩虹', icon: '🌈' },
  ];

  const isPos = (v) => v !== '' && v !== null && v !== undefined && Number.isFinite(Number(v)) && Number(v) > 0;

  /* =========================================================
     3. Strict 100%-Per-Level Engine (NEVER advances mid-task!)
        - ROUND_PROJECTS: 1 level = 1 complete painting / pixel art
          / cake order / dot picture / stamp quest / piano song /
          memory board / math quiz round!
        - SCORE_PROJECTS: 1 level = fill 0 -> levelGoal (100% bar!)
     ========================================================= */
  const ROUND_PROJECTS = new Set(['coloring', 'cake', 'pixel', 'stamps', 'dots', 'piano', 'memory', 'bubble']);

  const mkBase = (extra) => ({ step: 0, hasHero: true, hasGreenFlag: true, showScoreboard: true, trophyShown: false, totalLevels: 3, celebratedSteps: new Set(), ...extra });

  // Base per-level score targets for Score-Based games (× 3 levels = total!)
  const BASE_LEVEL_GOAL = {
    painter: 18, fireworks: 12, mandala: 18,
    fishing: 14, balloon: 16, rocket: 16, bunny: 14, orchard: 16, butterfly: 16, mole: 16,
  };

  const projectStates = {
    // Round-based games (each level finishes 100% of its picture/order/song/board!)
    coloring:  mkBase({ sparkleCount: 16, totalLevels: 3 }),
    cake:      mkBase({ toppingSize: 26, sprinkleCount: 6, totalLevels: 3 }),
    pixel:     mkBase({ totalLevels: 3 }),
    stamps:    mkBase({ stampSize: 26, sprayCount: 5, totalLevels: 3 }),
    dots:      mkBase({ lineWidth: 10, dotPoints: 1, totalLevels: 3 }),
    piano:     mkBase({ notePoints: 1, totalLevels: 3 }),
    memory:    mkBase({ pairCount: 6, matchPoints: 2, totalLevels: 3 }),
    bubble:    mkBase({ mathTier: 2, mathPoints: 2, questionsPerLevel: 6, totalLevels: 3 }),

    // Score-based games (each level fills its own 0 -> levelGoal bar to 100%!)
    painter:   mkBase({ brushSize: 14, petalCount: 8, levelGoal: 18, totalLevels: 3 }),
    fireworks: mkBase({ sparkCount: 22, burstSize: 74, levelGoal: 12, totalLevels: 3 }),
    mandala:   mkBase({ mirrorCount: 8, penWidth: 10, levelGoal: 18, totalLevels: 3 }),
    fishing:   mkBase({ hasFish: true, hasRod: true, spawnInterval: 0.9, fishSpeed: 4.8, dropSpeed: 13, reelSpeed: 10, catchPoints: 1, wiggleDeg: 10, levelGoal: 14, totalLevels: 3 }),
    balloon:   mkBase({ spawnInterval: 0.72, floatSpeed: 4.0, balloonSize: 28, popPoints: 1, levelGoal: 16, totalLevels: 3 }),
    rocket:    mkBase({ spawnInterval: 0.68, fallSpeed: 4.5, rocketSpeed: 12, starPoints: 1, levelGoal: 16, totalLevels: 3 }),
    bunny:     mkBase({ jumpHeight: 14, carrotSpeed: 5.8, carrotPoints: 1, levelGoal: 14, totalLevels: 3 }),
    orchard:   mkBase({ spawnInterval: 0.72, fallSpeed: 4.3, basketSpeed: 13, fruitPoints: 1, levelGoal: 16, totalLevels: 3 }),
    butterfly: mkBase({ wingSpeed: 3.8, butterflyCount: 7, butterflySize: 25, catchPoints: 1, levelGoal: 16, totalLevels: 3 }),
    mole:      mkBase({ staySec: 1.15, molePoints: 1, levelGoal: 16, totalLevels: 3 }),
  };

  const ART_PROJECTS  = ['painter', 'coloring', 'cake', 'pixel', 'fireworks', 'mandala', 'stamps', 'dots'];
  const PLAY_PROJECTS = ['bubble', 'memory', 'piano', 'fishing', 'balloon', 'rocket', 'bunny', 'orchard', 'butterfly', 'mole'];
  const ALL_PROJECTS  = [...ART_PROJECTS, ...PLAY_PROJECTS];
  const NEW_BADGE_IDS = new Set(['coloring', 'cake', 'pixel', 'piano', 'memory', 'bubble']);

  const runtime = {
    category: 'art',
    projectId: 'painter',
    difficulty: 'normal', // 'easy' (二年级) | 'normal' (2-3年级) | 'hard' (学霸挑战)
    running: false,
    runId: 0,
    score: 0,           // Grand total score across all levels
    levelScore: 0,      // Current level progress (for score-based games: 0 -> levelGoal)
    currentLevel: 1,    // 1 .. totalLevels
    levelAdvancing: false, // Prevents double triggers during celebration delay
    combo: 0,
    maxCombo: 0,
    lastHitAt: 0,
    elapsedSec: 0,
    lastFrameMs: 0,
    levelBanner: { text: '', sub: '', until: 0 },
    // Painter
    paintStyle: 'rainbow',
    paintDots: [], paintHue: 0, paintTravel: 0, paintLast: null, isPainting: false,
    wandPos: { x: 0, y: 0, active: false }, autoDrawing: false,
    // Coloring Book
    colorSwatch: '#FB7185', colorPageIdx: 0, colorFills: [{}, {}, {}, {}], colorRainbowIdx: 0,
    // Cake Decorator
    cakeFlavorIdx: 0, cakeTopping: 'strawberry', cakeItems: [], cakeCandlesLit: true,
    cakeOrderIdx: 0, cakeOrderProgress: {},
    // Pixel Art
    pixelSwatch: '#EF4444', pixelGrid: {}, pixelTplIdx: 0, pixelShowGuide: true,
    // Fireworks
    fwStyle: 'burst', fireworks: [], fwGlows: [], fwMeteor: null, fwCloud: { x: -160, y: 78, dir: 1 },
    // Mandala
    mandalaStrokes: [], mandalaLast: null, mandalaTravel: 0,
    // Stamps
    activeStamp: 'flower', stamps: [], stampLastPos: null,
    stampQuestKind: 'flower', stampQuestNeed: 5, stampQuestDone: 0,
    // Dots
    dotPicIdx: 0, dotNextIdx: 0, dotCompleted: false,
    // Piano
    pianoSongIdx: 0, pianoStepIdx: 0, pianoNoteShownAt: 0, pianoKeyFlash: [0, 0, 0, 0, 0, 0, 0, 0], pianoNotesFX: [], pianoDemoing: false,
    // Memory
    memCards: [], memOpen: [], memLock: false, memPeekIds: new Set(),
    // Math Bubble
    mathExpr: '6 × 7 = ?', mathAns: 42, mathBubbles: [], mathHintVal: null, mathLevelDone: 0,
    // Action Games
    fishClones: [], rod: { hookY: HOOK_TOP_Y, angle: 0, casting: false },
    balloons: [], rocketX: 0, stars: [], basketX: 0, fruits: [],
    moveLeft: false, moveRight: false, pointerTargetX: null, isDraggingStage: false,
    bunnyY: BUNNY_GROUND_Y, bunnyVy: 0, bunnyJumpsLeft: 2, carrots: [],
    butterflies: [], moles: [],
    // Shared FX
    particles: [], floatingTexts: [],
  };

  const curProjState = () => projectStates[runtime.projectId];
  const getTotalLevels = (ps = curProjState()) => Math.max(1, Math.min(6, Math.round(Number(ps.totalLevels) || 3)));
  const getScoreLevelTarget = (ps = curProjState()) => Math.max(5, Math.round(Number(ps.levelGoal) || 15));

  const diffSpeedMult = () => (runtime.difficulty === 'easy' ? 0.85 : (runtime.difficulty === 'hard' ? 1.24 : 1.0));
  const levelSpeedMult = () => (runtime.currentLevel === 1 ? 1.0 : (runtime.currentLevel === 2 ? 1.2 : 1.38)) * diffSpeedMult();
  const obstacleChance = () => {
    const base = runtime.currentLevel === 1 ? 0.2 : (runtime.currentLevel === 2 ? 0.3 : 0.38);
    return Math.min(0.48, base * (runtime.difficulty === 'easy' ? 0.72 : (runtime.difficulty === 'hard' ? 1.25 : 1.0)));
  };

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function showLevelBanner(text, sub = '') {
    runtime.levelBanner = { text, sub, until: performance.now() + 2000 };
  }

  /* =========================================================
     Unified Per-Level Progress Getter (0% -> 100% HONEST BAR!)
     ========================================================= */
  function getCurrentLevelProgress() {
    const pid = runtime.projectId;
    const ps = curProjState();

    if (pid === 'coloring') {
      const page = COLORING_PAGES[runtime.colorPageIdx];
      const done = Object.keys(runtime.colorFills[runtime.colorPageIdx] || {}).length;
      return { cur: done, max: page.regions.length, unit: '块' };
    }
    if (pid === 'pixel') {
      const tpl = PIXEL_TEMPLATES[runtime.pixelTplIdx];
      let matched = 0;
      for (const [c, r, col] of tpl.cells) if (runtime.pixelGrid[`${c},${r}`] === col) matched++;
      return { cur: matched, max: tpl.cells.length, unit: '格' };
    }
    if (pid === 'cake') {
      const order = CAKE_ORDERS[runtime.cakeOrderIdx % CAKE_ORDERS.length];
      let cur = runtime.cakeFlavorIdx === order.flavorIdx ? 1 : 0;
      let max = 1;
      for (const r of order.req) { cur += Math.min(r.need, runtime.cakeOrderProgress[r.id] || 0); max += r.need; }
      return { cur, max, unit: '项' };
    }
    if (pid === 'stamps') {
      return { cur: Math.min(runtime.stampQuestNeed, runtime.stampQuestDone), max: runtime.stampQuestNeed, unit: '个' };
    }
    if (pid === 'dots') {
      const pic = DOT_PICTURES[runtime.dotPicIdx % DOT_PICTURES.length];
      return { cur: runtime.dotNextIdx, max: pic.pts.length, unit: '点' };
    }
    if (pid === 'piano') {
      const song = PIANO_SONGS[runtime.pianoSongIdx];
      return { cur: runtime.pianoStepIdx, max: song.notes.length, unit: '音' };
    }
    if (pid === 'memory') {
      const totalPairs = Math.max(1, Math.floor(runtime.memCards.length / 2));
      const matchedPairs = Math.floor(runtime.memCards.filter(c => c.matched).length / 2);
      return { cur: matchedPairs, max: totalPairs, unit: '对' };
    }
    if (pid === 'bubble') {
      const targetQ = Math.max(3, Math.round(Number(ps.questionsPerLevel) || 6));
      return { cur: Math.min(targetQ, runtime.mathLevelDone), max: targetQ, unit: '题' };
    }
    // Score-based games: honest per-level score bar!
    const target = getScoreLevelTarget(ps);
    return { cur: Math.min(target, runtime.levelScore), max: target, unit: PROJECTS[pid].unit };
  }

  /* =========================================================
     Unified Level Completion Handler (ONLY fires at 100%!)
     ========================================================= */
  function completeCurrentLevel(celebrateMsg, nextSubMsg, onNextReady, delayMs = 1500) {
    if (runtime.levelAdvancing) return;
    const ps = curProjState();
    const totalLv = getTotalLevels(ps);
    const id = runtime.runId;

    if (runtime.currentLevel >= totalLv) {
      // ALL LEVELS FINISHED! Show Trophy!
      runtime.levelAdvancing = true;
      ps.trophyShown = true;
      sfx.play('win');
      spawnParticles(0, 0, 'confetti', 72);
      showLevelBanner(celebrateMsg, '全部关卡挑战成功！');
      syncDynamicUI();
      sleepMs(Math.min(delayMs, 1100), id).then((ok) => {
        if (!ok) return;
        runtime.levelAdvancing = false;
        openTrophy();
      });
      return;
    }

    // Advance cleanly to next level AFTER celebration delay!
    runtime.levelAdvancing = true;
    sfx.play('levelup');
    spawnParticles(0, 20, 'confetti', 44);
    showLevelBanner(celebrateMsg, nextSubMsg || `马上进入第 ${runtime.currentLevel + 1} / ${totalLv} 关！`);
    syncDynamicUI();

    sleepMs(delayMs, id).then((ok) => {
      if (!ok) return;
      runtime.levelAdvancing = false;
      runtime.currentLevel += 1;
      runtime.levelScore = 0;
      if (onNextReady) onNextReady();
      syncDynamicUI();
    });
  }

  const PROJECTS = {
    /* ==================== 8 DRAWING & CREATIVE GAMES ==================== */
    painter: {
      id: 'painter', cat: 'art', icon: '🎨', name: '彩虹画板', fullTitle: '🎨 魔法彩虹画板（3 关）', stageBg: '#FFFDF7', unit: '颗星', scoreLabel: '总魔法星：',
      welcomeEmoji: '🎨', welcomeTitle: '魔法彩虹画板', welcomeDesc: '共 3 关，每关画满 18 颗星后自动升级，创作满屏大作品！',
      freshState: () => mkBase({ brushSize: 14, petalCount: 8, levelGoal: 18, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.brushSize)) ps.brushSize = 14; if (!isPos(ps.petalCount)) ps.petalCount = 8; if (!isPos(ps.levelGoal)) ps.levelGoal = 18; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '选粗细', emoji: '🖌️', roleBadge: '🖌️ 画笔大小', title: '调画笔粗细，组合 5 种魔法笔创作！', modalTitle: '魔法彩虹画板', desc: '每关进度条画满 100% 才会进入下一关！', isDone: (ps) => isPos(ps.brushSize) },
        { short: '选花瓣', emoji: '🌸', roleBadge: '🌸 魔法画花', title: '定花瓣数，用自动彩虹花点缀作品！', modalTitle: '选彩虹花瓣', desc: '填花瓣数，点自动画花装饰画纸！', isDone: (ps) => isPos(ps.petalCount) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关画满多少颗星进下一关！', modalTitle: '定每关目标', desc: '完成全部 3 关就能赢三星大奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 5 种魔法笔自由搭配创作' },
        ...(isPos(ps.brushSize) ? [{ cls: 'purple', text: `🖌️ 画笔粗细设为 ${ps.brushSize}` }] : []),
        ...(isPos(ps.petalCount) ? [{ cls: 'pink', text: `🌸 自动画 ${ps.petalCount} 瓣彩虹花` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关画满 ${getScoreLevelTarget(ps)} 颗星` },
      ],
    },

    coloring: {
      id: 'coloring', cat: 'art', icon: '🖍️', name: '童话涂色本', fullTitle: '🖍️ 童话涂色本（整张涂完才翻页）', stageBg: '#FFFDF7', unit: '块', scoreLabel: '总涂色块：',
      welcomeEmoji: '🖍️', welcomeTitle: '童话涂色本', welcomeDesc: '每关必须把整张画的所有白色区域全部涂满，才会翻开下一关！',
      freshState: () => mkBase({ sparkleCount: 16, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.sparkleCount)) ps.sparkleCount = 16; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '涂满整张', emoji: '🖍️', roleBadge: '🖍️ 1 关 1 张画', title: '把画面里所有白色块涂满，才进入下一关！', modalTitle: '童话涂色本', desc: '连太阳也要记得涂上颜色哦！涂完 100% 自动翻下一页！', isDone: () => true },
        { short: '选闪星', emoji: '✨', roleBadge: '✨ 魔法特效', title: '调涂色时的魔法闪星数量！', modalTitle: '调涂色闪星', desc: '填一个数字，涂色时蹦出闪星！', isDone: (ps) => isPos(ps.sparkleCount) },
        { short: '总关数', emoji: '🏆', roleBadge: '🏆 画册挑战', title: '选一共要完整涂完几张童话画！', modalTitle: '选涂色张数', desc: '共蝴蝶、城堡、蛋糕、小恐龙 4 张画！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 每关涂满 100% 白色区域才进入下一张' },
        ...(isPos(ps.sparkleCount) ? [{ cls: 'pink', text: `✨ 每次涂色蹦出 ${ps.sparkleCount} 颗闪星` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 涂完 ${getTotalLevels(ps)} 张完整童话画` },
      ],
    },

    cake: {
      id: 'cake', cat: 'art', icon: '🎂', name: '魔法蛋糕店', fullTitle: '🎂 魔法蛋糕店（做完订单才下关）', stageBg: '#FFF1F2', unit: '分', scoreLabel: '蛋糕积分：',
      welcomeEmoji: '🎂', welcomeTitle: '魔法蛋糕店', welcomeDesc: '每关按左上角订单换对蛋糕口味、放齐全部配料，完成后进下一关！',
      freshState: () => mkBase({ toppingSize: 26, sprinkleCount: 6, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.toppingSize)) ps.toppingSize = 26; if (!isPos(ps.sprinkleCount)) ps.sprinkleCount = 6; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '精确订单', emoji: '🍓', roleBadge: '🍓 1 关 1 订单', title: '换对订单要求的口味并放齐配料才通关！', modalTitle: '魔法蛋糕店', desc: '完成订单后蛋糕会展示庆祝，再迎接下一位顾客！', isDone: (ps) => isPos(ps.toppingSize) },
        { short: '撒糖豆', emoji: '🍬', roleBadge: '🍬 甜甜糖豆', title: '点一次彩虹糖豆，撒出几颗小糖果？', modalTitle: '选糖豆数量', desc: '装满还能点「吹蜡烛许愿」听生日歌！', isDone: (ps) => isPos(ps.sprinkleCount) },
        { short: '总订单数', emoji: '🏆', roleBadge: '🏆 甜品师挑战', title: '选一共要完成几位顾客的定制蛋糕！', modalTitle: '选总订单数', desc: '全部订单交付完成赢五星甜品奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 必须「口味 + 全部配料」100% 达标才进下关' },
        ...(isPos(ps.toppingSize) ? [{ cls: 'pink', text: `🍓 草莓和蜡烛大小设为 ${ps.toppingSize}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 交付 ${getTotalLevels(ps)} 个定制蛋糕` },
      ],
    },

    pixel: {
      id: 'pixel', cat: 'art', icon: '🧩', name: '像素积木画', fullTitle: '🧩 像素积木画（整幅拼对才下关）', stageBg: '#F8FAFC', unit: '分', scoreLabel: '拼豆积分：',
      welcomeEmoji: '🧩', welcomeTitle: '像素积木画', welcomeDesc: '用与底图一致的颜色把整幅像素画全部拼对，才会进入下一关！',
      freshState: () => mkBase({ totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '整幅精拼', emoji: '🧩', roleBadge: '🧩 1 关 1 幅画', title: '把底图每一格都用正确颜色拼满才进下关！', modalTitle: '像素积木画', desc: '舞台旁的显示本幅拼对格数，拼错格会有红框提醒！', isDone: () => true },
        { short: '换底图', emoji: '✨', roleBadge: '✨ 4 幅大图', title: '可按顺序拼爱心、皇冠、彩虹、笑脸！', modalTitle: '拼豆工具', desc: '点错颜色可用 🧽 橡皮擦掉重拼！', isDone: () => true },
        { short: '总关数', emoji: '🏆', roleBadge: '🏆 拼豆大师', title: '选一共要精确拼完几幅像素画！', modalTitle: '选总关数', desc: '全部精确拼完赢拼豆大师奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 整幅底图 100% 按色拼对才进入下一关' },
        { cls: 'purple', text: '✨ 涂错色会亮红框，用 🧽 橡皮或正确色覆盖' },
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 完整拼出 ${getTotalLevels(ps)} 幅像素画` },
      ],
    },

    fireworks: {
      id: 'fireworks', cat: 'art', icon: '🎆', name: '夜空画烟花', fullTitle: '🎆 夜空画烟花（3 关捉流星）', stageBg: '#0B1026', unit: '分', scoreLabel: '总烟花分：',
      welcomeEmoji: '🎆', welcomeTitle: '夜空画烟花', welcomeDesc: '每关集满 12 分进下一关！捉🌠流星 +4 分，避开⛈️黑云（-1分）！',
      freshState: () => mkBase({ sparkCount: 22, burstSize: 74, levelGoal: 12, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.sparkCount)) ps.sparkCount = 22; if (!isPos(ps.burstSize)) ps.burstSize = 74; if (!isPos(ps.levelGoal)) ps.levelGoal = 12; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '捉流星', emoji: '✨', roleBadge: '✨ 躲黑云', title: '点中🌠流星 +4 分，点到⛈️黑云 -1 分！', modalTitle: '夜空画烟花', desc: '每关进度条填满 100% 后再升级！', isDone: (ps) => isPos(ps.sparkCount) },
        { short: '选大小', emoji: '🎆', roleBadge: '🎆 绽放大小', title: '调烟花绽放大小，切换 4 种花型！', modalTitle: '选烟花大小', desc: '上方切换爱心、星星、双层礼花！', isDone: (ps) => isPos(ps.burstSize) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关需要拿到多少分进下关！', modalTitle: '定每关目标', desc: '闯过全部 3 关赢夜空盛典奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 点中🌠流星 +4 分 · 误点⛈️黑云 -1 分' },
        ...(isPos(ps.sparkCount) ? [{ cls: 'orange', text: `✨ 每朵烟花炸开 ${ps.sparkCount} 道光芒` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关集满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    mandala: {
      id: 'mandala', cat: 'art', icon: '🪞', name: '万花筒魔镜', fullTitle: '🪞 万花筒魔镜（3 关对称画）', stageBg: '#1E1B4B', unit: '颗星', scoreLabel: '总魔法星：',
      welcomeEmoji: '🪞', welcomeTitle: '万花筒魔镜', welcomeDesc: '共 3 关，每关画满 18 颗星才升级，勾勒华丽对称图案！',
      freshState: () => mkBase({ mirrorCount: 8, penWidth: 10, levelGoal: 18, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.mirrorCount)) ps.mirrorCount = 8; if (!isPos(ps.penWidth)) ps.penWidth = 10; if (!isPos(ps.levelGoal)) ps.levelGoal = 18; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '选镜子', emoji: '❄️', roleBadge: '❄️ 对称份数', title: '切换 6 / 8 / 12 份镜面画繁复花纹！', modalTitle: '万花筒魔镜', desc: '每关进度条画满 100% 才进入下一关！', isDone: (ps) => isPos(ps.mirrorCount) },
        { short: '选画笔', emoji: '✨', roleBadge: '✨ 荧光笔', title: '调粗细画出内外多层花瓣！', modalTitle: '选荧光笔粗细', desc: '细笔描蕾丝、粗笔画宝石！', isDone: (ps) => isPos(ps.penWidth) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关画满几颗星进下一关！', modalTitle: '定每关目标', desc: '完成全部 3 关赢魔镜大奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 在魔镜上勾勒多层对称几何图案' },
        ...(isPos(ps.mirrorCount) ? [{ cls: 'purple', text: `🪞 魔镜分成 ${ps.mirrorCount} 份对称` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关画满 ${getScoreLevelTarget(ps)} 颗星` },
      ],
    },

    stamps: {
      id: 'stamps', cat: 'art', icon: '🌟', name: '贴纸印章画', fullTitle: '🌟 贴纸印章画（做完任务才下关）', stageBg: '#E0F2FE', unit: '分', scoreLabel: '贴纸积分：',
      welcomeEmoji: '🌟', welcomeTitle: '贴纸印章画', welcomeDesc: '每关把左上角指定的贴纸数量全部盖满，才进入下一关新任务！',
      freshState: () => mkBase({ stampSize: 26, sprayCount: 5, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.stampSize)) ps.stampSize = 26; if (!isPos(ps.sprayCount)) ps.sprayCount = 5; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '做任务', emoji: '🌸', roleBadge: '🌸 1 关 1 任务', title: '盖满左上角要求的指定贴纸个数才进下关！', modalTitle: '贴纸印章画', desc: '每完成一关奖励 +5 分并切换新贴纸任务！', isDone: (ps) => isPos(ps.stampSize) },
        { short: '撒贴纸', emoji: '✨', roleBadge: '✨ 魔法撒贴纸', title: '调一调「撒一把贴纸」的数量！', modalTitle: '选撒贴纸个数', desc: '自由装扮出你的童话草地！', isDone: (ps) => isPos(ps.sprayCount) },
        { short: '总任务数', emoji: '🏆', roleBadge: '🏆 贴纸设计师', title: '选一共要完成几个贴纸任务通关！', modalTitle: '选任务关数', desc: '全部任务完成赢贴纸大师奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 每关盖满左上角指定贴纸数才进下关' },
        ...(isPos(ps.stampSize) ? [{ cls: 'pink', text: `🌸 贴纸大小设为 ${ps.stampSize}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 完成 ${getTotalLevels(ps)} 个魔法任务` },
      ],
    },

    dots: {
      id: 'dots', cat: 'art', icon: '✏️', name: '点点连线画', fullTitle: '✏️ 点点连线画（连完整幅才下关）', stageBg: '#FFFBEB', unit: '分', scoreLabel: '连线得分：',
      welcomeEmoji: '✏️', welcomeTitle: '点点连线画', welcomeDesc: '每关必须连完整幅图的所有数字点、亮出全彩画面后才进下一关！',
      freshState: () => mkBase({ lineWidth: 10, dotPoints: 1, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.lineWidth)) ps.lineWidth = 10; if (!isPos(ps.dotPoints)) ps.dotPoints = 1; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '连完整幅', emoji: '🖍️', roleBadge: '🖍️ 1 关 1 幅画', title: '连完最后一个点才算过关！第 2 关起隐藏虚线！', modalTitle: '点点连线画', desc: '绝不会连到一半跳关，第 2 关起考验眼力找序号！', isDone: (ps) => isPos(ps.lineWidth) },
        { short: '选加分', emoji: '⭐', roleBadge: '⭐ 连对加分', title: '每连对 1 个圆点加几分？', modalTitle: '选每点加几分', desc: '共 7 幅神秘简笔画！', isDone: (ps) => isPos(ps.dotPoints) },
        { short: '总关数', emoji: '🏆', roleBadge: '🏆 眼力大师', title: '选一共要完整连完几幅简笔画！', modalTitle: '选连线幅数', desc: '全部连完赢简笔画三星奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 连完整幅最后一个点才进下一关' },
        { cls: 'orange', text: '🔍 第 2 关起隐藏虚线提示，靠眼力找序号' },
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 完整连出 ${getTotalLevels(ps)} 幅简笔画` },
      ],
    },

    /* ==================== 10 GRADE 2-3 ACTION / MUSIC / BRAIN GAMES ==================== */
    bubble: {
      id: 'bubble', cat: 'play', icon: '🫧', name: '算数泡泡龙', fullTitle: '🫧 算数泡泡龙（每关答满 6 题升级）', stageBg: '#E0F2FE', unit: '分', scoreLabel: '总智慧分：',
      welcomeEmoji: '🦉', welcomeTitle: '算数泡泡龙（2-3年级）', welcomeDesc: '每关完整答对 6 道口算题才升级！两位数加减、九九乘法与表内除法！',
      freshState: () => mkBase({ mathTier: 2, mathPoints: 2, questionsPerLevel: 6, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.mathTier)) ps.mathTier = 2; if (!isPos(ps.mathPoints)) ps.mathPoints = 2; if (!isPos(ps.questionsPerLevel)) ps.questionsPerLevel = 6; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '选年级题库', emoji: '🧮', roleBadge: '🧮 2-3年级数学', title: '选口算题库：加减 / 九九乘法 / 乘除混合！', modalTitle: '算数泡泡龙', desc: '6 个移动泡泡选正确答案，每关答满 6 题才进下关！', isDone: (ps) => isPos(ps.mathTier) },
        { short: '每关题数', emoji: '⭐', roleBadge: '⭐ 题量设置', title: '自定义每一关需要答对几道口算题！', modalTitle: '选每关题数', desc: '戳错会 -1 分，算准再点哦！', isDone: (ps) => isPos(ps.questionsPerLevel) },
        { short: '总关数', emoji: '🏆', roleBadge: '🏆 口算大王', title: '完成全部 3 关口算挑战赢大奖杯！', modalTitle: '选总关数', desc: '第 3 关自动解锁表内除法与乘加混合！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => {
        const tierNames = { 1: '100以内加减法', 2: '二年级：加减 + 九九乘法', 3: '三年级：乘除 + 乘加混合' };
        return [
          { cls: 'yellow', text: `🚩 每关答满 ${Math.round(Number(ps.questionsPerLevel) || 6)} 题才升级（戳错 -1）` },
          { cls: 'blue', text: `🧮 当前题库：${tierNames[Number(ps.mathTier)] || tierNames[2]}` },
          { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 完成全部口算赢奖杯` },
        ];
      },
    },

    memory: {
      id: 'memory', cat: 'play', icon: '🃏', name: '动物翻翻乐', fullTitle: '🃏 动物翻翻乐（整盘配完才下关）', stageBg: '#FEF3C7', unit: '分', scoreLabel: '配对总分：',
      welcomeEmoji: '🃏', welcomeTitle: '动物翻翻乐', welcomeDesc: '每关必须把桌上全部卡片一对不剩全部配完，才进入下一关！',
      freshState: () => mkBase({ pairCount: 6, matchPoints: 2, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.pairCount)) ps.pairCount = 6; if (!isPos(ps.matchPoints)) ps.matchPoints = 2; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '整盘清空', emoji: '🐼', roleBadge: '🐼 1 关 1 整盘', title: '第 1 关 6 对，清空后第 2～3 关升级 8 对（16张）！', modalTitle: '动物翻翻乐', desc: '必须把桌上最后一对也配完才算过关！', isDone: (ps) => isPos(ps.pairCount) },
        { short: '选加分', emoji: '⭐', roleBadge: '⭐ 配对加分', title: '每配对成功 1 对加几分？', modalTitle: '选配对加分', desc: '翻错 0.55 秒快速合上，考验专注记忆力！', isDone: (ps) => isPos(ps.matchPoints) },
        { short: '总关数', emoji: '🏆', roleBadge: '🏆 最强大脑', title: '选一共要完整清空几盘翻牌！', modalTitle: '选总盘数', desc: '全部整盘清空赢最强大脑奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 桌上所有卡片 100% 配完才进入下一关' },
        { cls: 'orange', text: `🐼 第 1 关 ${ps.pairCount} 对 → 第 2~3 关升级 8 对（16张）` },
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 清空 ${getTotalLevels(ps)} 整盘牌局` },
      ],
    },

    piano: {
      id: 'piano', cat: 'play', icon: '🎹', name: '彩虹小钢琴', fullTitle: '🎹 彩虹小钢琴（弹完整首才下关）', stageBg: '#EEF2FF', unit: '分', scoreLabel: '音乐总分：',
      welcomeEmoji: '🎹', welcomeTitle: '彩虹小钢琴（节奏版）', welcomeDesc: '每关必须完整弹完一整首儿歌才升级！1.2 秒内弹准⚡双倍，弹错 -1！',
      freshState: () => mkBase({ notePoints: 1, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.notePoints)) ps.notePoints = 1; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '弹完整首', emoji: '🎹', roleBadge: '🎹 1 关 1 首歌', title: '完整弹完当前儿歌最后一个音符才进下关！', modalTitle: '彩虹小钢琴', desc: '1.2 秒内准确按下金光键拿⚡双倍分，弹错 -1 分！', isDone: () => true },
        { short: '选加分', emoji: '🎵', roleBadge: '🎵 音符加分', title: '调基础音符得分，弹完整首送 +3 分！', modalTitle: '选音符加分', desc: '电脑按 1～8 键弹奏更快更顺手！', isDone: (ps) => isPos(ps.notePoints) },
        { short: '总关数', emoji: '🏆', roleBadge: '🏆 节奏钢琴家', title: '选一共要完整弹完几首儿歌！', modalTitle: '选儿歌首数', desc: '共 6 首儿歌连弹挑战！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 每关必须弹完整首全部音符才进入下首' },
        { cls: 'purple', text: '⚡ 1.2 秒内弹准双倍分 · 弹错键 -1 分' },
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 完整弹完 ${getTotalLevels(ps)} 首儿歌` },
      ],
    },

    fishing: {
      id: 'fishing', cat: 'play', icon: '🐟', name: '海岛钓鱼', fullTitle: '🐟 海岛钓鱼（3 关深海挑战）', stageBg: '#0284C7', unit: '分', scoreLabel: '钓鱼总分：',
      welcomeEmoji: '🎣', welcomeTitle: '海岛钓鱼（进阶）', welcomeDesc: '每关钓满 14 分才进下一关！银鱼 ×2、👑金鱼 ×3、👢旧皮靴 -2！',
      freshState: () => mkBase({ hasFish: true, hasRod: true, spawnInterval: 0.9, fishSpeed: 4.8, dropSpeed: 13, reelSpeed: 10, catchPoints: 1, wiggleDeg: 10, levelGoal: 14, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasFish = true; ps.hasRod = true; ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.spawnInterval)) ps.spawnInterval = 0.9; if (!isPos(ps.fishSpeed)) ps.fishSpeed = 4.8; if (!isPos(ps.dropSpeed)) ps.dropSpeed = 13; if (!isPos(ps.reelSpeed)) ps.reelSpeed = 10; if (!isPos(ps.catchPoints)) ps.catchPoints = 1; if (!isPos(ps.wiggleDeg)) ps.wiggleDeg = 10; if (!isPos(ps.levelGoal)) ps.levelGoal = 14; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '调小鱼', emoji: '🐠', roleBadge: '🐟 极速深海', title: '每关进度条满 100% 才升级提速！', modalTitle: '海岛钓鱼', desc: '👑金鱼 ×3、疾速银鱼 ×2，👢旧皮靴 -2 分！', isDone: (ps) => isPos(ps.spawnInterval) && isPos(ps.fishSpeed) },
        { short: '调鱼钩', emoji: '🎣', roleBadge: '🎣 鱼钩速度', title: '调鱼钩下放与拉回速度掌握节奏！', modalTitle: '调鱼钩速度', desc: '算好提前量放钩！', isDone: (ps) => isPos(ps.dropSpeed) && isPos(ps.reelSpeed) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关钓满几分进入下一关！', modalTitle: '定每关目标', desc: '连闯 3 关赢深海渔神奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 👑黄金鱼 ×3 · 疾速银鱼 ×2 · 👢旧皮靴 -2 分' },
        ...(isPos(ps.fishSpeed) ? [{ cls: 'blue', text: `🐟 每 ${ps.spawnInterval} 秒出鱼 · 基础速度 ${ps.fishSpeed}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关钓满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    balloon: {
      id: 'balloon', cat: 'play', icon: '🎈', name: '彩虹戳气球', fullTitle: '🎈 彩虹戳气球（3 关极速风阵）', stageBg: '#38BDF8', unit: '分', scoreLabel: '气球总分：',
      welcomeEmoji: '🎈', welcomeTitle: '彩虹戳气球（进阶）', welcomeDesc: '每关戳满 16 分进下一关！戳🌈彩虹球连环爆，躲⛈️雷云球（-2）！',
      freshState: () => mkBase({ spawnInterval: 0.72, floatSpeed: 4.0, balloonSize: 28, popPoints: 1, levelGoal: 16, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.spawnInterval)) ps.spawnInterval = 0.72; if (!isPos(ps.floatSpeed)) ps.floatSpeed = 4.0; if (!isPos(ps.balloonSize)) ps.balloonSize = 28; if (!isPos(ps.popPoints)) ps.popPoints = 1; if (!isPos(ps.levelGoal)) ps.levelGoal = 16; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '极速风阵', emoji: '☁️', roleBadge: '🎈 大风飘摇', title: '每关进度条戳满 100% 才升级大风！', modalTitle: '彩虹戳气球', desc: '戳破🌈彩虹球连环爆，误点⛈️雷云球 -2 分！', isDone: (ps) => isPos(ps.spawnInterval) && isPos(ps.floatSpeed) },
        { short: '调大小', emoji: '💥', roleBadge: '💥 精准点击', title: '28 号小巧气球更考验手速和准度！', modalTitle: '调大小与加分', desc: '越到后面风越大、飘得越快！', isDone: (ps) => isPos(ps.balloonSize) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关戳满几分进下一关！', modalTitle: '定每关目标', desc: '连闯 3 关赢疾风神手奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 大风左右摇摆 · 🌈连环爆 · ⛈️雷云球 -2 分' },
        ...(isPos(ps.floatSpeed) ? [{ cls: 'blue', text: `☁️ 每 ${ps.spawnInterval} 秒升起 · 基础速度 ${ps.floatSpeed}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关戳满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    rocket: {
      id: 'rocket', cat: 'play', icon: '🚀', name: '太空接星星', fullTitle: '🚀 太空接星星（3 关陨石阵）', stageBg: '#0F172A', unit: '分', scoreLabel: '太空总分：',
      welcomeEmoji: '🚀', welcomeTitle: '太空接星星（进阶）', welcomeDesc: '每关接满 16 分进下一关！接🌟彩虹星 ×3，躲斜飞☄️陨石（-2）！',
      freshState: () => mkBase({ spawnInterval: 0.68, fallSpeed: 4.5, rocketSpeed: 12, starPoints: 1, levelGoal: 16, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.spawnInterval)) ps.spawnInterval = 0.68; if (!isPos(ps.fallSpeed)) ps.fallSpeed = 4.5; if (!isPos(ps.rocketSpeed)) ps.rocketSpeed = 12; if (!isPos(ps.starPoints)) ps.starPoints = 1; if (!isPos(ps.levelGoal)) ps.levelGoal = 16; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '陨石阵', emoji: '🌠', roleBadge: '⭐ 斜飞陨石', title: '每关进度条满 100% 才升级斜飞陨石！', modalTitle: '太空接星星', desc: '左右滑动接星星，撞☄️陨石 -2 分！', isDone: (ps) => isPos(ps.spawnInterval) && isPos(ps.fallSpeed) },
        { short: '开火箭', emoji: '🛸', roleBadge: '🚀 火箭速度', title: '调火箭速度穿梭密集流星雨！', modalTitle: '调火箭速度', desc: '手机滑动或 ←/→ 灵活走位！', isDone: (ps) => isPos(ps.rocketSpeed) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关接满几分进下一关！', modalTitle: '定每关目标', desc: '连闯 3 关成为银河舰长！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 🌟彩虹星 ×3 · ☄️斜飞陨石 -2 分' },
        ...(isPos(ps.fallSpeed) ? [{ cls: 'blue', text: `🌠 每 ${ps.spawnInterval} 秒掉落 · 基础速度 ${ps.fallSpeed}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关接满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    bunny: {
      id: 'bunny', cat: 'play', icon: '🐰', name: '小兔跳跳', fullTitle: '🐰 小兔跳跳（3 关高空跑酷）', stageBg: '#38BDF8', unit: '分', scoreLabel: '萝卜总分：',
      welcomeEmoji: '🐰', welcomeTitle: '小兔跳跳（跑酷版）', welcomeDesc: '每关吃满 14 分进下一关！二段跳吃高空🥇金萝卜，躲🪨滚石（-2）！',
      freshState: () => mkBase({ jumpHeight: 14, carrotSpeed: 5.8, carrotPoints: 1, levelGoal: 14, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.jumpHeight)) ps.jumpHeight = 14; if (!isPos(ps.carrotSpeed)) ps.carrotSpeed = 5.8; if (!isPos(ps.carrotPoints)) ps.carrotPoints = 1; if (!isPos(ps.levelGoal)) ps.levelGoal = 14; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '高空二段跳', emoji: '⬆️', roleBadge: '🐰 跑酷挑战', title: '单跳躲石头、二段跳吃高空🥇金萝卜！', modalTitle: '小兔跳跳', desc: '每关进度条满 100% 才升级提速，绊到石头 -2 分！', isDone: (ps) => isPos(ps.jumpHeight) },
        { short: '吃萝卜', emoji: '🥕', roleBadge: '🥕 极速萝卜', title: '调萝卜速度和吃到加几分！', modalTitle: '调萝卜速度', desc: '第 3 关跑酷速度超带感！', isDone: (ps) => isPos(ps.carrotSpeed) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关吃满几分进下一关！', modalTitle: '定每关目标', desc: '连闯 3 关赢跑酷冠军奖杯！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 高空二段跳吃🥇金萝卜 ×3 · 绊🪨石头 -2 分' },
        ...(isPos(ps.carrotSpeed) ? [{ cls: 'orange', text: `🥕 萝卜速度 ${ps.carrotSpeed} · 吃到 +${ps.carrotPoints} 分` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关吃满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    orchard: {
      id: 'orchard', cat: 'play', icon: '🍎', name: '果园接水果', fullTitle: '🍎 果园接水果（3 关躲松果）', stageBg: '#38BDF8', unit: '分', scoreLabel: '丰收总分：',
      welcomeEmoji: '🧺', welcomeTitle: '果园接水果（进阶）', welcomeDesc: '每关接满 16 分进下一关！接🍍金菠萝 ×3，躲棕色🌰硬松果（-2）！',
      freshState: () => mkBase({ spawnInterval: 0.72, fallSpeed: 4.3, basketSpeed: 13, fruitPoints: 1, levelGoal: 16, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.spawnInterval)) ps.spawnInterval = 0.72; if (!isPos(ps.fallSpeed)) ps.fallSpeed = 4.3; if (!isPos(ps.basketSpeed)) ps.basketSpeed = 13; if (!isPos(ps.fruitPoints)) ps.fruitPoints = 1; if (!isPos(ps.levelGoal)) ps.levelGoal = 16; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '躲硬松果', emoji: '🍓', roleBadge: '🍎 极速果园', title: '每关进度条满 100% 才升级提速！', modalTitle: '果园接水果', desc: '接水果和🍍金菠萝，接到🌰硬松果 -2 分！', isDone: (ps) => isPos(ps.spawnInterval) && isPos(ps.fallSpeed) },
        { short: '接水果', emoji: '🧺', roleBadge: '🧺 果篮速度', title: '调果篮移动速度稳接高频水果！', modalTitle: '调果篮速度', desc: '手指左右滑动移动超跟手！', isDone: (ps) => isPos(ps.basketSpeed) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关接满几分进下一关！', modalTitle: '定每关目标', desc: '连闯 3 关成为果园接果大王！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 接🍍金菠萝 ×3 · 接到🌰硬松果 -2 分' },
        ...(isPos(ps.fallSpeed) ? [{ cls: 'blue', text: `🍓 每 ${ps.spawnInterval} 秒掉落 · 基础速度 ${ps.fallSpeed}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关接满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    butterfly: {
      id: 'butterfly', cat: 'play', icon: '🦋', name: '花园捉蝴蝶', fullTitle: '🦋 花园捉蝴蝶（3 关躲蜜蜂）', stageBg: '#60A5FA', unit: '分', scoreLabel: '蝴蝶总分：',
      welcomeEmoji: '🦋', welcomeTitle: '花园捉蝴蝶（进阶）', welcomeDesc: '每关捉满 16 分进下一关！点👑黄金蝶王 ×3，避开巡逻🐝蜜蜂（-2）！',
      freshState: () => mkBase({ wingSpeed: 3.8, butterflyCount: 7, butterflySize: 25, catchPoints: 1, levelGoal: 16, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.wingSpeed)) ps.wingSpeed = 3.8; if (!isPos(ps.butterflyCount)) ps.butterflyCount = 7; if (!isPos(ps.butterflySize)) ps.butterflySize = 25; if (!isPos(ps.catchPoints)) ps.catchPoints = 1; if (!isPos(ps.levelGoal)) ps.levelGoal = 16; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '灵动飞舞', emoji: '🌸', roleBadge: '🦋 躲小蜜蜂', title: '每关进度条捉满 100% 才进入下一关！', modalTitle: '花园捉蝴蝶', desc: '点👑黄金蝶王 ×3 分，误点🐝蜜蜂 -2 分！', isDone: (ps) => isPos(ps.butterflyCount) && isPos(ps.wingSpeed) },
        { short: '调大小', emoji: '✨', roleBadge: '✨ 精准捕蝶', title: '灵巧小彩蝶考验反应手速！', modalTitle: '调大小与加分', desc: '看清是蝴蝶还是蜜蜂再下手！', isDone: (ps) => isPos(ps.butterflySize) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关捉满几分进下一关！', modalTitle: '定每关目标', desc: '连闯 3 关成为捕蝶高手！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 👑黄金蝶王 ×3 · 误点🐝蜜蜂 -2 分' },
        ...(isPos(ps.butterflyCount) ? [{ cls: 'orange', text: `🦋 同时飞舞 ${ps.butterflyCount} 只 · 速度 ${ps.wingSpeed}` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关捉满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },

    mole: {
      id: 'mole', cat: 'play', icon: '🐹', name: '草地打地鼠', fullTitle: '🐹 草地打地鼠（3 关闪电战）', stageBg: '#4ADE80', unit: '分', scoreLabel: '打地鼠总分：',
      welcomeEmoji: '🐹', welcomeTitle: '草地打地鼠（闪电版）', welcomeDesc: '每关拿满 16 分进下一关！打👑皇冠金鼠 ×3，别点🦔刺猬（-2）！',
      freshState: () => mkBase({ staySec: 1.15, molePoints: 1, levelGoal: 16, totalLevels: 3 }),
      fillDefaults: (ps) => { ps.hasHero = true; ps.hasGreenFlag = true; ps.showScoreboard = true; if (!isPos(ps.staySec)) ps.staySec = 1.15; if (!isPos(ps.molePoints)) ps.molePoints = 1; if (!isPos(ps.levelGoal)) ps.levelGoal = 16; if (!isPos(ps.totalLevels)) ps.totalLevels = 3; },
      steps: [
        { short: '闪电冒头', emoji: '⏱️', roleBadge: '🐹 躲小刺猬', title: '每关进度条满 100% 才加速升级！', modalTitle: '草地打地鼠', desc: '打中👑皇冠金鼠 ×3 分，打到🦔小刺猬 -2 分！', isDone: (ps) => isPos(ps.staySec) },
        { short: '选加分', emoji: '🌟', roleBadge: '🌟 点中加分', title: '调单次打中分数，第 3 关超快节奏！', modalTitle: '选点中加分', desc: '考验 2～3 年级极速反应！', isDone: (ps) => isPos(ps.molePoints) },
        { short: '每关目标', emoji: '🏆', roleBadge: '🏆 3 关目标', title: '自定义每关拿满几分进下一关！', modalTitle: '定每关目标', desc: '连闯 3 关成为闪电反应王！', isDone: (ps) => ps.trophyShown },
      ],
      buildBlocks: (ps) => [
        { cls: 'yellow', text: '🚩 👑皇冠金鼠 ×3 · 误点🦔刺猬 -2 分' },
        ...(isPos(ps.staySec) ? [{ cls: 'orange', text: `🐹 基础停留 ${ps.staySec} 秒（每关更闪电）` }] : []),
        { cls: 'green', text: `🏆 共 ${getTotalLevels(ps)} 关 · 每关拿满 ${getScoreLevelTarget(ps)} 分` },
      ],
    },
  };

  /* =========================================================
     4. DOM Elements
     ========================================================= */
  const $ = (id) => document.getElementById(id);
  const dom = {
    brandIcon: $('brand-icon'),
    trophyCounter: $('trophy-counter'),
    catArt: $('cat-art'),
    catPlay: $('cat-play'),
    projectTabs: $('project-tabs'),
    btnReopenModal: $('btn-reopen-modal'),
    btnSound: $('btn-sound'),
    projectProgressLabel: $('project-progress-label'),
    stepDots: $('step-dots'),

    cardTitle: $('card-title'),
    cardTip: $('card-tip'),
    stepBody: $('step-body'),
    btnPrev: $('btn-prev'),
    btnNext: $('btn-next'),
    diffBtns: document.querySelectorAll('.diff-btn'),

    blocksCountPill: $('blocks-count-pill'),
    myBlocksList: $('my-blocks-list'),

    stageStatusText: $('stage-status-text'),
    levelPill: $('level-pill'),
    timerPill: $('timer-pill'),
    btnPlay: $('btn-play'),
    btnStop: $('btn-stop'),
    stageToolStrip: $('stage-tool-strip'),
    canvasWrap: document.querySelector('.stage-canvas-wrap'),
    canvas: $('stage-canvas'),
    stageActionBar: $('stage-action-bar'),
    btnStageAction: $('btn-stage-action'),
    lrControls: $('lr-controls'),
    btnMoveLeft: $('btn-move-left'),
    btnMoveRight: $('btn-move-right'),
    artControls: $('art-controls'),
    btnArtMagic: $('btn-art-magic'),
    btnArtClear: $('btn-art-clear'),
    stageHint: $('stage-hint'),
    scoreLabel: $('score-label'),
    scoreNum: $('score-num'),
    scoreGoalTxt: $('score-goal-txt'),
    comboPill: $('combo-pill'),
    btnRestartProject: $('btn-restart-project'),

    modalBackdrop: $('modal-backdrop'),
    modalTag: $('modal-tag'),
    modalEmoji: $('modal-emoji'),
    modalTitle: $('modal-title'),
    modalDesc: $('modal-desc'),
    btnModalX: $('btn-modal-x'),
    btnModalGo: $('btn-modal-go'),
    trophyBackdrop: $('trophy-backdrop'),
    trophySub: $('trophy-sub'),
    trophyStats: $('trophy-stats'),
    btnTrophyKeep: $('btn-trophy-keep'),
    btnTrophyNextProj: $('btn-trophy-next-proj'),
  };
  const ctx = dom.canvas.getContext('2d');

  /* =========================================================
     5. Scoring, Combos, Penalty, Difficulty & Navigation
     ========================================================= */
  function addPoints(pts, lx, ly, icon = '⭐', isGolden = false) {
    const now = performance.now();
    if (now - runtime.lastHitAt <= 4000) runtime.combo += 1;
    else runtime.combo = 1;
    if (runtime.combo > runtime.maxCombo) runtime.maxCombo = runtime.combo;
    runtime.lastHitAt = now;

    runtime.score += pts;
    const pid = runtime.projectId;
    if (!ROUND_PROJECTS.has(pid)) {
      runtime.levelScore += pts;
    }

    const comboStr = runtime.combo >= 3 ? ` 🔥${runtime.combo}连击!` : '';
    spawnFloatingText(lx, ly + 18, `+${pts} ${icon}${isGolden ? ' 超级!' : ''}${comboStr}`);

    // For SCORE-BASED games: ONLY advance level when this level's bar hits 100%!
    if (!ROUND_PROJECTS.has(pid) && !runtime.levelAdvancing) {
      const target = getScoreLevelTarget();
      if (runtime.levelScore >= target) {
        const curLv = runtime.currentLevel;
        const totLv = getTotalLevels();
        const nextSub = curLv === 1 ? '下一关速度更快、障碍更多哦！' : '最后一关极速冲刺！';
        completeCurrentLevel(
          `🎉 第 ${curLv} 关达成（${target}/${target}）！`,
          curLv < totLv ? nextSub : '全部关卡挑战成功！',
          null,
          1200
        );
      }
    }
    syncDynamicUI();
  }

  function applyPenalty(lx, ly, msg, deduct = 2) {
    runtime.combo = 0;
    runtime.score = Math.max(0, runtime.score - deduct);
    if (!ROUND_PROJECTS.has(runtime.projectId)) {
      runtime.levelScore = Math.max(0, runtime.levelScore - deduct);
    }
    sfx.play('oops');
    spawnParticles(lx, ly, 'splash', 14);
    spawnFloatingText(lx, ly + 20, `${msg} -${deduct}`);
    syncDynamicUI();
  }

  function applyDifficulty(diff) {
    runtime.difficulty = diff;
    curProjState().difficulty = diff;
    dom.diffBtns.forEach(b => {
      const active = b.dataset.diff === diff;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    const pid = runtime.projectId;
    const ps = curProjState();

    if (ROUND_PROJECTS.has(pid)) {
      ps.totalLevels = diff === 'easy' ? 2 : (diff === 'hard' ? 4 : 3);
      if (pid === 'memory') {
        ps.pairCount = diff === 'easy' ? 6 : (diff === 'hard' ? 8 : 6);
        initMemoryBoard(ps.pairCount);
      } else if (pid === 'bubble') {
        ps.mathTier = diff === 'easy' ? 1 : (diff === 'hard' ? 3 : 2);
        ps.questionsPerLevel = diff === 'easy' ? 5 : (diff === 'hard' ? 8 : 6);
        nextMathQuestion();
      }
    } else {
      const mult = diff === 'easy' ? 0.75 : (diff === 'hard' ? 1.35 : 1.0);
      ps.levelGoal = Math.max(8, Math.round((BASE_LEVEL_GOAL[pid] || 15) * mult));
      ps.totalLevels = 3;
    }

    sfx.play('pop');
    renderStepCard();
    syncDynamicUI();
  }

  const { icon, art } = Studio;
  const activeDialog = () => document.querySelector('.modal-backdrop:not(.hidden)');
  let lastFocus = null;
  let lastTimerText = '';
  let toastTimer = null;
  const undoStack = [];

  function showToast(text) {
    const el = $('message');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.classList.remove('show'); }, 2200);
  }

  function rememberPaper() {
    undoStack.push(runtime.paintDots.slice());
    if (undoStack.length > 30) undoStack.shift();
  }

  function syncPaper() {
    const isEmptyPainter = runtime.projectId === 'painter' && runtime.paintDots.length === 0;
    const emptyEl = $('empty-art');
    if (emptyEl) emptyEl.classList.toggle('hidden', !isEmptyPainter);
    const undoBtn = $('btn-undo');
    if (undoBtn) undoBtn.disabled = runtime.projectId !== 'painter' || undoStack.length === 0 || runtime.autoDrawing;
  }

  function undoPaint() {
    if (runtime.projectId !== 'painter' || runtime.autoDrawing || undoStack.length === 0) return;
    runtime.paintDots = undoStack.pop();
    runtime.paintLast = null;
    sfx.play('pop');
    syncPaper();
    showToast('已撤销上一笔');
  }

  function showDialog(box) {
    if (!activeDialog()) lastFocus = document.activeElement;
    box.classList.remove('hidden');
    $('app').setAttribute('inert', '');
    const firstBtn = box.querySelector('button:not([disabled])');
    if (firstBtn) firstBtn.focus({ preventScroll: true });
  }
  function hideDialog(box) {
    if (!box || box.classList.contains('hidden')) return;
    box.classList.add('hidden');
    if (!activeDialog()) {
      $('app').removeAttribute('inert');
      if (lastFocus && lastFocus.isConnected && !lastFocus.classList.contains('hidden')) {
        lastFocus.focus({ preventScroll: true });
      }
      lastFocus = null;
    }
  }
  function closeAllDialogs() {
    document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((b) => b.classList.add('hidden'));
    $('app').removeAttribute('inert');
    lastFocus = null;
  }
  function openModal() {
    const pid = runtime.projectId;
    const proj = PROJECTS[pid];
    dom.modalEmoji.innerHTML = art(pid);
    dom.modalTitle.textContent = proj.welcomeTitle;
    dom.modalDesc.textContent = pid === 'painter' ? '选一支笔，在画板上按住拖动。画出的线越长，得到的星星就越多！' : proj.welcomeDesc;
    dom.cardTip.textContent = pid === 'painter' ? '你还可以用「自动画花」画一朵彩虹花，在「我的规则积木」里设置花瓣数和每关目标。' : proj.steps[0].desc;
    showDialog(dom.modalBackdrop);
  }
  function closeModal() { hideDialog(dom.modalBackdrop); }
  function openRules() {
    renderStepCard();
    renderRules();
    showDialog($('rules-backdrop'));
  }
  function closeRules() {
    hideDialog($('rules-backdrop'));
    renderStageToolStrip();
    syncDynamicUI();
  }

  function replayWithRules() {
    const pid = runtime.projectId;
    stopGame();
    closeAllDialogs();
    runtime.score = 0;
    clearRuntimeCanvasData();
    if (pid === 'memory') initMemoryBoard();
    if (pid === 'bubble') nextMathQuestion();
    rulesKey = '';
    renderStageToolStrip();
    renderStepCard();
    startGame(true);
  }

  function goToStep(idx, showPopup = false) {
    const proj = PROJECTS[runtime.projectId];
    const ps = curProjState();
    ps.step = Math.max(0, Math.min(proj.steps.length - 1, idx));
    renderStepCard();
    syncDynamicUI();
    if (showPopup) openModal(ps.step);
  }

  function pickFreshStampQuest() {
    const opts = STAMP_OPTIONS.filter(o => o.id !== runtime.stampQuestKind);
    const next = opts[Math.floor(Math.random() * opts.length)];
    runtime.stampQuestKind = next.id;
    runtime.stampQuestNeed = 4 + runtime.currentLevel;
    runtime.stampQuestDone = 0;
  }

  function clearRuntimeCanvasData() {
    runtime.fishClones = []; runtime.balloons = []; runtime.stars = [];
    runtime.fruits = []; runtime.carrots = []; runtime.butterflies = []; runtime.moles = [];
    runtime.paintDots = []; runtime.paintLast = null; runtime.paintTravel = 0;
    undoStack.length = 0;
    runtime.fireworks = []; runtime.fwGlows = []; runtime.fwMeteor = null; runtime.fwCloud = { x: -160, y: 78, dir: 1 };
    runtime.mandalaStrokes = []; runtime.mandalaLast = null; runtime.mandalaTravel = 0;
    runtime.stamps = []; runtime.stampLastPos = null;
    runtime.stampQuestKind = 'flower'; runtime.stampQuestNeed = 5; runtime.stampQuestDone = 0;
    runtime.dotPicIdx = 0; runtime.dotNextIdx = 0; runtime.dotCompleted = false;
    runtime.cakeFlavorIdx = 0; runtime.cakeItems = []; runtime.cakeCandlesLit = true;
    runtime.cakeOrderIdx = 0; runtime.cakeOrderProgress = {};
    runtime.pixelGrid = {}; runtime.pixelTplIdx = 0;
    runtime.colorPageIdx = 0; runtime.colorFills = [{}, {}, {}, {}];
    runtime.pianoSongIdx = 0; runtime.pianoStepIdx = 0; runtime.pianoNoteShownAt = performance.now(); runtime.pianoNotesFX = []; runtime.pianoDemoing = false;
    runtime.memCards = []; runtime.memOpen = []; runtime.memLock = false; runtime.memPeekIds = new Set();
    runtime.mathBubbles = []; runtime.mathHintVal = null; runtime.mathLevelDone = 0;
    runtime.particles = []; runtime.floatingTexts = [];
    runtime.rocketX = 0; runtime.basketX = 0;
    runtime.bunnyY = BUNNY_GROUND_Y; runtime.bunnyVy = 0; runtime.bunnyJumpsLeft = 2;
    runtime.rod = { hookY: HOOK_TOP_Y, angle: 0, casting: false };
    runtime.wandPos = { x: 0, y: 0, active: false };
    runtime.combo = 0; runtime.maxCombo = 0; runtime.lastHitAt = 0;
    runtime.elapsedSec = 0; lastTimerText = '';
    runtime.currentLevel = 1; runtime.levelScore = 0; runtime.levelAdvancing = false;
    runtime.levelBanner = { text: '', sub: '', until: 0 };
  }

  function switchProject(projectId) {
    if (!PROJECTS[projectId]) return;
    stopGame();
    closeAllDialogs();
    runtime.projectId = projectId;
    runtime.category = PROJECTS[projectId].cat;
    runtime.score = 0;
    clearRuntimeCanvasData();
    rulesKey = '';
    dom.canvasWrap.style.background = PROJECTS[projectId].stageBg;
    dom.canvasWrap.dataset.game = projectId;
    $('stage-mark').innerHTML = art(projectId === 'painter' ? 'palette' : projectId);
    dom.canvas.setAttribute('aria-label', PROJECTS[projectId].name + '互动舞台');
    runtime.difficulty = curProjState().difficulty || 'normal';
    renderStageToolStrip();
    renderStepCard();
    syncDynamicUI();

    if (projectId === 'memory') initMemoryBoard();
    if (projectId === 'bubble') nextMathQuestion();

    const activeTab = dom.projectTabs.querySelector('.active');
    if (activeTab) dom.projectTabs.scrollLeft = activeTab.offsetLeft - (dom.projectTabs.clientWidth-activeTab.offsetWidth)/2;
    startGame(false);
  }

  function openTrophy() {
    const proj = PROJECTS[runtime.projectId];
    const ps = curProjState();
    const list = runtime.category === 'art' ? ART_PROJECTS : PLAY_PROJECTS;
    const nextIdx = (list.indexOf(runtime.projectId) + 1) % list.length;
    const nextProj = PROJECTS[list[nextIdx]];
    dom.trophySub.textContent = `「${proj.icon} ${proj.name}」全部 ${getTotalLevels(ps)} 关完美通关！总分 ${runtime.score}！`;
    dom.trophyStats.textContent = `⏱️ 本局用时 ${formatTime(runtime.elapsedSec)} · 🔥 最高 ${Math.max(1, runtime.maxCombo)} 连击`;
    dom.btnTrophyNextProj.textContent = `下一个：${nextProj.icon} ${nextProj.name}`;
    const dialog = activeDialog();
    if (dialog) hideDialog(dialog);
    showDialog(dom.trophyBackdrop);
  }

  /* =========================================================
     6. Dedicated Unobstructed Tool Strip ABOVE Canvas
     ========================================================= */
  function renderStageToolStrip() {
    const pid = runtime.projectId;
    const strip = dom.stageToolStrip;
    const titles = { painter:'魔法画笔',coloring:'涂色盘',pixel:'像素颜色',cake:'蛋糕配料',stamps:'印章图案',piano:'选择曲目',fireworks:'烟花样式',mandala:'对称样式' };
    $('tool-section').classList.toggle('hidden', !titles[pid]);
    $('tool-label').textContent = titles[pid] || '';
    $('tools-title').textContent = pid === 'painter' ? '画板工具' : runtime.category === 'art' ? '创作工具' : '游戏设置';
    $('game-note').classList.toggle('hidden', !!titles[pid] && !!sizeOptions[pid]);
    $('game-note').textContent = PROJECTS[pid].steps[0].desc;
    strip.dataset.game = pid;
    const tools = sizeOptions[pid];
    $('size-section').classList.toggle('hidden', !tools);
    if (tools) {
      $('size-label').textContent = tools[1];
      Object.assign($('size-range'), {min:tools[2],max:tools[3],step:tools[4]||1});
    }
    strip.innerHTML = '';
    strip.classList.add('hidden');

    const addChips = (items, activeId, onPick) => {
      strip.classList.remove('hidden');
      for (const it of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `tool-chip${it.id === activeId ? ' active' : ''}`;
        b.setAttribute('aria-pressed',String(it.id===activeId));
        if (pid==='painter' || pid==='stamps') {
          b.innerHTML = art(it.id==='crown'?'cup':it.id) + '<span>' + it.label.split(' ').pop().replace(/笔$/, '') + '</span>';
          b.setAttribute('aria-label',it.label.split(' ').pop());
        } else b.textContent = it.label;
        b.addEventListener('click', () => { sfx.play('pop'); onPick(it.id); renderStageToolStrip(); });
        strip.appendChild(b);
      }
    };

    const addSwatches = (swatches, activeId, onPick) => {
      strip.classList.remove('hidden');
      for (const sw of swatches) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `color-swatch-btn${sw.id === activeId ? ' active' : ''}`;
        b.title = sw.label;
        b.setAttribute('aria-label', sw.id==='rainbow'?'彩虹色':sw.label);
        b.setAttribute('aria-pressed', String(sw.id===activeId));
        if (sw.id === 'rainbow') { b.style.background = 'conic-gradient(#EF4444, #F59E0B, #22C55E, #38BDF8, #A855F7, #EC4899, #EF4444)'; b.textContent = '🌈'; }
        else if (sw.id === 'eraser') { b.style.background = '#FFFFFF'; b.textContent = '🧽'; }
        else b.style.background = sw.id;
        b.addEventListener('click', () => { sfx.play('pop'); onPick(sw.id); renderStageToolStrip(); });
        strip.appendChild(b);
      }
    };

    if (pid === 'painter') addChips(PAINTER_STYLES, runtime.paintStyle, (id) => { runtime.paintStyle = id; });
    else if (pid === 'coloring') addSwatches(COLORING_SWATCHES, runtime.colorSwatch, (id) => { runtime.colorSwatch = id; });
    else if (pid === 'cake') addChips(CAKE_TOPPINGS, runtime.cakeTopping, (id) => { runtime.cakeTopping = id; });
    else if (pid === 'pixel') addSwatches(PIXEL_SWATCHES, runtime.pixelSwatch, (id) => { runtime.pixelSwatch = id; });
    else if (pid === 'fireworks') addChips(FIREWORK_STYLES, runtime.fwStyle, (id) => { runtime.fwStyle = id; });
    else if (pid === 'mandala') {
      addChips([{ id: 6, label: '❄️ 6份雪花' }, { id: 8, label: '🪞 8份万花筒' }, { id: 12, label: '✨ 12份华丽' }], Number(projectStates.mandala.mirrorCount) || 8, (val) => {
        projectStates.mandala.mirrorCount = val; renderStepCard(); syncDynamicUI();
      });
    } else if (pid === 'stamps') addChips(STAMP_OPTIONS, runtime.activeStamp, (id) => { runtime.activeStamp = id; });
    else if (pid === 'piano') {
      addChips(PIANO_SONGS.map((s, idx) => ({ id: idx, label: s.name })), runtime.pianoSongIdx, (idx) => {
        runtime.pianoSongIdx = idx; runtime.pianoStepIdx = 0; runtime.pianoNoteShownAt = performance.now(); syncDynamicUI();
      });
    }
  }

  /* =========================================================
     7. Rule Customization Card (Left Panel)
     ========================================================= */
  function buildNumberBlockCard(opts) {
    const ps = curProjState();
    const card = document.createElement('div');
    card.className = `kid-block-card ${opts.color}`;

    const line = document.createElement('div'); line.className = 'kblock-line';
    const pre = document.createElement('span'); pre.textContent = opts.prefix; line.appendChild(pre);

    const inp = document.createElement('input');
    inp.type = 'number'; inp.step = opts.step || 'any'; inp.min = opts.min || 0.1; inp.max = opts.max || 200;
    inp.setAttribute('aria-label', opts.prefix + (opts.suffix || ''));
    inp.placeholder = opts.placeholder || '填数字'; inp.value = ps[opts.stateKey];
    inp.className = `kblock-input${isPos(ps[opts.stateKey]) ? '' : ' empty'}`;
    line.appendChild(inp);

    if (opts.suffix) { const suf = document.createElement('span'); suf.textContent = opts.suffix; line.appendChild(suf); }

    const exp = document.createElement('div'); exp.className = 'kblock-explain'; exp.textContent = opts.explain;

    const picks = document.createElement('div'); picks.className = 'kblock-picks';
    const pl = document.createElement('span'); pl.className = 'pick-label'; pl.textContent = '点参考数字，或自己填：'; picks.appendChild(pl);

    const applyValue = (val) => {
      ps[opts.stateKey] = val;
      inp.classList.toggle('empty', !isPos(val));
      if (opts.onChange) opts.onChange(val);
      syncDynamicUI();
    };
    for (const pk of opts.picks) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'pick-chip'; btn.textContent = pk.label;
      btn.addEventListener('click', () => { inp.value = pk.value; sfx.play('pop'); applyValue(pk.value); });
      picks.appendChild(btn);
    }

    inp.addEventListener('input', () => applyValue(inp.value));
    card.append(line, exp, picks);
    return card;
  }

  function makeTryBtn(text, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'try-now-btn'; btn.textContent = text;
    btn.addEventListener('click', () => { closeRules(); onClick(); });
    return btn;
  }

  function makeGiantPlayBtn(text) {
    const proj = PROJECTS[runtime.projectId]; const ps = curProjState();
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'final-giant-play'; b.className = 'giant-play-btn'; b.textContent = text;
    b.addEventListener('click', () => { closeRules(); proj.fillDefaults(ps); replayWithRules(); });
    return b;
  }

  function renderStepCard() {
    const pid = runtime.projectId;
    const proj = PROJECTS[pid];
    const ps = curProjState();
    const s = proj.steps[ps.step] || proj.steps[0];
    dom.cardTitle.textContent = s.title;
    dom.stepBody.innerHTML = '';

    const buildTotalLevelsCard = (noun, maxLv = 4) => buildNumberBlockCard({
      color: 'green', prefix: '一共挑战', suffix: `关（${noun}）赢大奖杯！`, stateKey: 'totalLevels', min: 1, max: maxLv, step: 1,
      explain: '💡 每一关 100% 全部完成后才会进入下一关！',
      picks: [{ label: '2 关', value: 2 }, { label: '3 关（标准）', value: 3 }, { label: `${maxLv} 关（全部）`, value: maxLv }],
    });

    const buildScoreLevelGoalCard = (unit, p1, p2, p3) => buildNumberBlockCard({
      color: 'green', prefix: '每关拿满', suffix: `${unit}进下一关（共 3 关）`, stateKey: 'levelGoal', min: 5, max: 60, step: 2,
      explain: '💡 舞台旁的进度条满 100% 才过本关，连过 3 关赢奖杯！',
      picks: [{ label: `${p1} ${unit}`, value: p1 }, { label: `${p2} ${unit}（标准）`, value: p2 }, { label: `${p3} ${unit}（学霸）`, value: p3 }],
    });

    if (pid === 'painter') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '画笔粗细设为', suffix: '', stateKey: 'brushSize', min: 6, max: 38, step: 2, explain: '💡 切换 5 种魔法笔创作丰富作品！', picks: [{ label: '细笔 10', value: 10 }, { label: '正好 14', value: 14 }, { label: '粗笔 24', value: 24 }] }), makeTryBtn('🌸 点我自动画一朵彩虹花！', () => { if (!runtime.running) startGame(false); autoDrawRainbowFlower(true); }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '魔法画花：画', suffix: '片彩虹花瓣', stateKey: 'petalCount', min: 3, max: 16, step: 1, explain: '💡 填花瓣数自动画彩虹花！', picks: [{ label: '6 瓣花', value: 6 }, { label: '8 瓣彩虹花', value: 8 }, { label: '12 瓣太阳花', value: 12 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('颗星', 12, 18, 28), makeGiantPlayBtn('🎨 重新开始画彩虹！'));
    } else if (pid === 'coloring') {
      if (ps.step === 0) dom.stepBody.append(makeTryBtn('🌈 帮我梦幻涂一块！', () => { if (!runtime.running) startGame(false); autoColorNextRegion(); }), makeTryBtn('🎨 换一张涂色画看看', () => nextColoringPage()));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '每次涂色蹦出', suffix: '颗闪星', stateKey: 'sparkleCount', min: 4, max: 32, step: 2, explain: '💡 把所有白色块（包括太阳）全涂满才进下一关！', picks: [{ label: '8 颗', value: 8 }, { label: '正好 16 颗', value: 16 }, { label: '超绚 26 颗', value: 26 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('张完整童话画', 4), makeGiantPlayBtn('🖍️ 重新开始涂色！'));
    } else if (pid === 'cake') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '草莓和蜡烛大小设为', suffix: '', stateKey: 'toppingSize', min: 16, max: 44, step: 2, explain: '💡 换对订单要求的口味并放齐全部配料才交付进入下关！', picks: [{ label: '小巧 20', value: 20 }, { label: '正好 26', value: 26 }, { label: '超大 36', value: 36 }] }), makeTryBtn('🧁 切换蛋糕口味匹配订单！', () => switchCakeFlavor()));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '点糖豆时一次撒出', suffix: '颗', stateKey: 'sprinkleCount', min: 2, max: 14, step: 1, explain: '💡 装满还能点「🎉 吹蜡烛许愿」听生日歌！', picks: [{ label: '4 颗', value: 4 }, { label: '正好 6 颗', value: 6 }, { label: '10 颗超甜', value: 10 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('个顾客订单', 4), makeGiantPlayBtn('🎂 重新开店接单！'));
    } else if (pid === 'pixel') {
      if (ps.step === 0) dom.stepBody.append(makeTryBtn('✨ 换个参考图案看看', () => nextPixelTemplate()), makeTryBtn('🧹 清空像素画板重新拼', () => { runtime.pixelGrid = {}; sfx.play('pop'); syncDynamicUI(); }));
      else if (ps.step === 1) dom.stepBody.append(makeTryBtn(runtime.pixelShowGuide ? '🙈 隐藏底图提示' : '👀 显示底图提示（按色精拼）', () => { runtime.pixelShowGuide = !runtime.pixelShowGuide; sfx.play('pop'); renderStepCard(); }));
      else dom.stepBody.append(buildTotalLevelsCard('幅完整像素画', 4), makeGiantPlayBtn('🧩 重新开始拼豆！'));
    } else if (pid === 'fireworks') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '每朵烟花炸开', suffix: '道五彩光芒', stateKey: 'sparkCount', min: 10, max: 40, step: 2, explain: '💡 捉🌠流星 +4 分，误点飘过的⛈️黑云 -1 分！', picks: [{ label: '14 道', value: 14 }, { label: '正好 22 道', value: 22 }, { label: '超绚 34 道', value: 34 }] }), makeTryBtn('🎆 放一朵大烟花看看！', () => launchFirework(-40 + Math.random() * 80, 15 + Math.random() * 65, runtime.running)));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '烟花绽放大小设为', suffix: '', stateKey: 'burstSize', min: 40, max: 115, step: 5, explain: '💡 上方切换 4 种炫酷烟花造型！', picks: [{ label: '精巧 52', value: 52 }, { label: '大烟花 74', value: 74 }, { label: '超级大 96', value: 96 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 10, 12, 18), makeGiantPlayBtn('🎆 重新开始放烟花！'));
    } else if (pid === 'mandala') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '魔镜分成', suffix: '份对称画', stateKey: 'mirrorCount', min: 3, max: 16, step: 1, explain: '💡 画 1 笔同时变出这么多份对称花纹！', picks: [{ label: '6 份雪花', value: 6 }, { label: '8 份万花筒', value: 8 }, { label: '12 份华丽', value: 12 }], onChange: () => renderStageToolStrip() }), makeTryBtn('❄️ 自动画一朵魔法雪花！', () => { if (!runtime.running) startGame(false); autoDrawMandalaSnowflake(true); }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'cyan', prefix: '荧光画笔粗细设为', suffix: '', stateKey: 'penWidth', min: 4, max: 22, step: 2, explain: '💡 细笔描蕾丝，粗笔画宝石！', picks: [{ label: '蕾丝 6', value: 6 }, { label: '正好 10', value: 10 }, { label: '宝石 16', value: 16 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('颗星', 12, 18, 28), makeGiantPlayBtn('🪞 重新开始画魔镜！'));
    } else if (pid === 'stamps') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '贴纸大小设为', suffix: '', stateKey: 'stampSize', min: 16, max: 46, step: 2, explain: '💡 盖满左上角要求的全部指定贴纸数才进下一关！', picks: [{ label: '小巧 20', value: 20 }, { label: '正好 26', value: 26 }, { label: '超大 38', value: 38 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '撒贴纸一次变出', suffix: '个', stateKey: 'sprayCount', min: 2, max: 14, step: 1, explain: '💡 点橙色按钮一键撒贴纸！', picks: [{ label: '3 个', value: 3 }, { label: '正好 5 个', value: 5 }, { label: '9 个超热闹', value: 9 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('个贴纸任务', 5), makeGiantPlayBtn('🌟 重新开始贴贴纸！'));
    } else if (pid === 'dots') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '彩色蜡笔粗细设为', suffix: '', stateKey: 'lineWidth', min: 5, max: 20, step: 1, explain: '💡 连完当前画的最后一个点才会亮出彩图并进下一关！', picks: [{ label: '细线 7', value: 7 }, { label: '正好 10', value: 10 }, { label: '粗线 15', value: 15 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'cyan', prefix: '每连对 1 个圆点加', suffix: '分', stateKey: 'dotPoints', min: 1, max: 10, step: 1, explain: '💡 第 2 关起隐藏虚线和闪光，考验眼力！', picks: [{ label: '+1 分', value: 1 }, { label: '+2 分', value: 2 }, { label: '+3 分', value: 3 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('幅完整简笔画', 6), makeGiantPlayBtn('✏️ 重新开始连线画！'));
    } else if (pid === 'bubble') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'blue', prefix: '口算题库等级（1~3）：', suffix: '级', stateKey: 'mathTier', min: 1, max: 3, step: 1, explain: '💡 1级=100以内加减 · 2级=二年级乘加 · 3级=三年级乘除混合！', picks: [{ label: '1级 加减法', value: 1 }, { label: '2级 九九乘法', value: 2 }, { label: '3级 乘除混合', value: 3 }], onChange: () => nextMathQuestion() }), makeTryBtn('💡 闪光提示正确答案', () => { runtime.mathHintVal = runtime.mathAns; sfx.play('spark'); }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '每关完整答对', suffix: '题进入下一关', stateKey: 'questionsPerLevel', min: 3, max: 12, step: 1, explain: '💡 每关答满题数才升级，第 3 关更难更刺激！', picks: [{ label: '5 题', value: 5 }, { label: '6 题（标准）', value: 6 }, { label: '8 题（学霸）', value: 8 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('组口算关', 4), makeGiantPlayBtn('🫧 重新开始口算挑战！'));
    } else if (pid === 'memory') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '第 1 关桌上有', suffix: '对小动物', stateKey: 'pairCount', min: 4, max: 8, step: 1, explain: '💡 全部配完清空整盘才进下关（第 2~3 关升 8 对 16 张）！', picks: [{ label: '6 对（12张）', value: 6 }, { label: '8 对（16张）', value: 8 }], onChange: () => initMemoryBoard() }), makeTryBtn('💡 卡住了？偷看提示！', () => peekMemoryHint()));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'cyan', prefix: '每配对成功 1 对加', suffix: '分', stateKey: 'matchPoints', min: 1, max: 10, step: 1, explain: '💡 翻错 0.55 秒合上，考验专注记忆！', picks: [{ label: '+1 分', value: 1 }, { label: '+2 分', value: 2 }, { label: '+3 分', value: 3 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('整盘牌局', 4), makeGiantPlayBtn('🃏 重新洗牌挑战！'));
    } else if (pid === 'piano') {
      if (ps.step === 0) dom.stepBody.append(makeTryBtn('🎵 听一遍当前儿歌示范！', () => playPianoDemo()), makeTryBtn('🎶 换首儿歌（共 6 首）', () => { runtime.pianoSongIdx = (runtime.pianoSongIdx + 1) % PIANO_SONGS.length; runtime.pianoStepIdx = 0; runtime.pianoNoteShownAt = performance.now(); renderStageToolStrip(); syncDynamicUI(); }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '基础音符得分设为', suffix: '分', stateKey: 'notePoints', min: 1, max: 10, step: 1, explain: '💡 必须弹完本首最后一个音符才进下关！1.2秒内双倍，错 -1！', picks: [{ label: '+1 分', value: 1 }, { label: '+2 分', value: 2 }, { label: '+3 分', value: 3 }] }));
      else dom.stepBody.append(buildTotalLevelsCard('首完整儿歌', 6), makeGiantPlayBtn('🎹 重新开始弹钢琴！'));
    } else if (pid === 'fishing') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '每隔', suffix: '秒出一条鱼', stateKey: 'spawnInterval', min: 0.4, max: 3, step: 0.1, explain: '💡 银鱼 ×2、👑金鱼 ×3，钓到👢旧皮靴 -2 分！', picks: [{ label: '1.2秒', value: 1.2 }, { label: '标准 0.9秒', value: 0.9 }, { label: '密集 0.6秒', value: 0.6 }] }), buildNumberBlockCard({ color: 'blue', prefix: '小鱼基础速度', suffix: '', stateKey: 'fishSpeed', min: 2, max: 12, step: 0.4, explain: '💡 每升一关再提速！', picks: [{ label: '3.8', value: 3.8 }, { label: '标准 4.8', value: 4.8 }, { label: '极速 6.4', value: 6.4 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'cyan', prefix: '鱼钩下放速度', suffix: '', stateKey: 'dropSpeed', min: 6, max: 24, step: 1, explain: '💡 算准提前量放钩！', picks: [{ label: '10', value: 10 }, { label: '标准 13', value: 13 }, { label: '闪电 18', value: 18 }] }), buildNumberBlockCard({ color: 'purple', prefix: '鱼钩拉回速度', suffix: '', stateKey: 'reelSpeed', min: 6, max: 24, step: 1, explain: '💡 沉底自动拉回！', picks: [{ label: '8', value: 8 }, { label: '标准 10', value: 10 }, { label: '闪电 15', value: 15 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 10, 14, 20), makeGiantPlayBtn('🎣 重新开始深海钓鱼！'));
    } else if (pid === 'balloon') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '每隔', suffix: '秒升起气球', stateKey: 'spawnInterval', min: 0.35, max: 2.5, step: 0.1, explain: '💡 气球大风摇摆，误点⛈️雷云球 -2 分！', picks: [{ label: '1.0秒', value: 1.0 }, { label: '标准 0.72秒', value: 0.72 }, { label: '密集 0.48秒', value: 0.48 }] }), buildNumberBlockCard({ color: 'blue', prefix: '气球基础速度', suffix: '', stateKey: 'floatSpeed', min: 2, max: 10, step: 0.4, explain: '💡 每过一关风力更强！', picks: [{ label: '3.2', value: 3.2 }, { label: '标准 4.0', value: 4.0 }, { label: '极速 5.5', value: 5.5 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '气球大小设为', suffix: '', stateKey: 'balloonSize', min: 18, max: 46, step: 2, explain: '💡 28 号小巧气球更有挑战！', picks: [{ label: '较大 34', value: 34 }, { label: '标准 28', value: 28 }, { label: '迷你 22', value: 22 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 12, 16, 22), makeGiantPlayBtn('🎈 重新开始戳气球！'));
    } else if (pid === 'rocket') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '每隔', suffix: '秒掉星星/陨石', stateKey: 'spawnInterval', min: 0.35, max: 2.5, step: 0.1, explain: '💡 第 2 关起☄️陨石还会斜着飞（撞到 -2 分）！', picks: [{ label: '0.9秒', value: 0.9 }, { label: '标准 0.68秒', value: 0.68 }, { label: '密集 0.45秒', value: 0.45 }] }), buildNumberBlockCard({ color: 'blue', prefix: '流星基础速度', suffix: '', stateKey: 'fallSpeed', min: 2, max: 10, step: 0.4, explain: '💡 提前预判落点灵活走位！', picks: [{ label: '3.5', value: 3.5 }, { label: '标准 4.5', value: 4.5 }, { label: '极速 6.0', value: 6.0 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '火箭左右速度', suffix: '', stateKey: 'rocketSpeed', min: 6, max: 22, step: 1, explain: '💡 手指滑动或 ←/→ 灵活闪避！', picks: [{ label: '9', value: 9 }, { label: '标准 12', value: 12 }, { label: '超光速 17', value: 17 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 12, 16, 22), makeGiantPlayBtn('🚀 重新开始太空冒险！'));
    } else if (pid === 'bunny') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'pink', prefix: '小兔起跳高度', suffix: '', stateKey: 'jumpHeight', min: 10, max: 22, step: 1, explain: '💡 善用空中二段跳吃高空金萝卜，绊到🪨石头 -2 分！', picks: [{ label: '12', value: 12 }, { label: '标准 14', value: 14 }, { label: '超级跳 17', value: 17 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '胡萝卜与滚石速度', suffix: '', stateKey: 'carrotSpeed', min: 3, max: 12, step: 0.4, explain: '💡 跑酷节奏超爽，每过一关再提速！', picks: [{ label: '4.6', value: 4.6 }, { label: '标准 5.8', value: 5.8 }, { label: '狂奔 7.4', value: 7.4 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 10, 14, 20), makeGiantPlayBtn('🐰 重新开始跑酷！'));
    } else if (pid === 'orchard') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '每隔', suffix: '秒掉落果实', stateKey: 'spawnInterval', min: 0.35, max: 2.5, step: 0.1, explain: '💡 接🍍金菠萝 ×3，接到棕色🌰硬松果 -2 分！', picks: [{ label: '0.95秒', value: 0.95 }, { label: '标准 0.72秒', value: 0.72 }, { label: '狂落 0.48秒', value: 0.48 }] }), buildNumberBlockCard({ color: 'blue', prefix: '果实基础速度', suffix: '', stateKey: 'fallSpeed', min: 2, max: 10, step: 0.4, explain: '💡 眼明手快只接新鲜水果！', picks: [{ label: '3.4', value: 3.4 }, { label: '标准 4.3', value: 4.3 }, { label: '极速 5.8', value: 5.8 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '小果篮移动速度', suffix: '', stateKey: 'basketSpeed', min: 6, max: 22, step: 1, explain: '💡 手指左右滑超跟手！', picks: [{ label: '10', value: 10 }, { label: '标准 13', value: 13 }, { label: '极速 18', value: 18 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 12, 16, 22), makeGiantPlayBtn('🍎 重新开始接水果！'));
    } else if (pid === 'butterfly') {
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '花园里同时飞舞', suffix: '只', stateKey: 'butterflyCount', min: 4, max: 12, step: 1, explain: '💡 混着 2～3 只巡逻🐝蜜蜂，点错蜜蜂 -2 分！', picks: [{ label: '5 只', value: 5 }, { label: '标准 7 只', value: 7 }, { label: '10 只热闹', value: 10 }] }), buildNumberBlockCard({ color: 'blue', prefix: '飞行基础速度', suffix: '', stateKey: 'wingSpeed', min: 2, max: 9, step: 0.4, explain: '💡 蝴蝶大幅波浪飞舞超考验手速！', picks: [{ label: '3.0', value: 3.0 }, { label: '标准 3.8', value: 3.8 }, { label: '极速 5.2', value: 5.2 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'purple', prefix: '蝴蝶翅膀大小', suffix: '', stateKey: 'butterflySize', min: 18, max: 40, step: 2, explain: '💡 25 号灵巧小蝶更有挑战！', picks: [{ label: '较大 30', value: 30 }, { label: '标准 25', value: 25 }, { label: '迷你 20', value: 20 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 12, 16, 22), makeGiantPlayBtn('🦋 重新开始捉蝴蝶！'));
    } else {
      // mole
      if (ps.step === 0) dom.stepBody.append(buildNumberBlockCard({ color: 'orange', prefix: '地鼠基础停留', suffix: '秒', stateKey: 'staySec', min: 0.6, max: 2.5, step: 0.15, explain: '💡 1.15 秒闪电缩回，3～4 洞齐冒，误点🦔刺猬 -2 分！', picks: [{ label: '1.45秒', value: 1.45 }, { label: '标准 1.15秒', value: 1.15 }, { label: '闪电 0.85秒', value: 0.85 }] }));
      else if (ps.step === 1) dom.stepBody.append(buildNumberBlockCard({ color: 'cyan', prefix: '打中 1 只加', suffix: '分', stateKey: 'molePoints', min: 1, max: 10, step: 1, explain: '💡 👑 皇冠金鼠 ×3 分，点到🦔刺猬 -2 分！', picks: [{ label: '+1 分', value: 1 }, { label: '+2 分', value: 2 }, { label: '+3 分', value: 3 }] }));
      else dom.stepBody.append(buildScoreLevelGoalCard('分', 12, 16, 22), makeGiantPlayBtn('🐹 重新开始闪电打地鼠！'));
    }
  }

  /* =========================================================
     8. Lightweight Dynamic UI Sync
     ========================================================= */
  const sizeOptions = {
    painter: ['brushSize', '画笔粗细', 6, 38, 1],
    coloring: ['sparkleCount', '闪星数量', 4, 32, 2],
    mandala: ['penWidth', '荧光笔粗细', 4, 22, 1],
    cake: ['toppingSize', '配料大小', 16, 44, 2],
    stamps: ['stampSize', '印章大小', 16, 46, 2],
    fireworks: ['burstSize', '烟花大小', 40, 115, 5],
    dots: ['lineWidth', '连线粗细', 5, 20, 1],
  };
  const titles = { painter:'魔法彩虹画板' };
  let shelfKey = '', rulesKey = '';
  function renderProjectShelf() {
    const won = ALL_PROJECTS.filter(id => projectStates[id].trophyShown);
    const key = runtime.projectId + ':' + won.join();
    if (shelfKey === key) return;
    shelfKey = key;
    dom.trophyCounter.textContent = `${won.length} / ${ALL_PROJECTS.length}`;
    const isArt = runtime.category === 'art';
    [dom.catArt,dom.catPlay].forEach((b,i) => {
      b.classList.toggle('active',isArt === !i);
      b.setAttribute('aria-pressed',String(isArt === !i));
    });
    const list = isArt ? ART_PROJECTS : PLAY_PROJECTS;
    const shelf = dom.projectTabs;
    if (shelf.dataset.category !== runtime.category) {
      shelf.innerHTML = '';
      shelf.dataset.category = runtime.category;
      shelf.style.setProperty('--count',list.length);
      list.forEach(id => {
        const b = document.createElement('button');
        b.dataset.pid = id;
        b.className = 'proj-tab-btn';
        b.innerHTML = art(id) + `<span>${PROJECTS[id].name}</span><i class="selected-tick">${icon('check')}</i><i class="won">${art('cup')}</i>`;
        b.addEventListener('click', () => {
          if (id!==runtime.projectId) {sfx.play('pop'); switchProject(id);}
        });
        shelf.appendChild(b);
      });
    }
    for (const b of shelf.children) {
      const id = b.dataset.pid, active = id===runtime.projectId;
      b.classList.toggle('active',active);
      b.classList.toggle('passed',won.includes(id));
      b.setAttribute('aria-pressed',String(active));
    }
  }

  function renderMyBlocks() {
    const proj = PROJECTS[runtime.projectId];
    const blocks = proj.buildBlocks(curProjState());
    dom.blocksCountPill.textContent = `${blocks.length} 块`;
    dom.myBlocksList.innerHTML = '';
    for (const b of blocks) {
      const el = document.createElement('div'); el.className = `mini-block-pill ${b.cls}`; el.textContent = b.text;
      dom.myBlocksList.appendChild(el);
    }
  }

  function updateStageActionBar() {
    const pid = runtime.projectId;
    dom.stageActionBar.classList.remove('hidden');
    dom.btnStageAction.classList.add('hidden');
    dom.lrControls.classList.add('hidden');
    dom.artControls.classList.add('hidden');
    dom.stageHint.classList.add('hidden');

    const labels = {
      painter:['自动画花','清空'], coloring:['帮我涂一块','换一张画'], cake:['吹蜡烛许愿','换口味'],
      pixel:['换参考图案','清空'], fireworks:['放大烟花','清空'], mandala:['自动画雪花','清空'],
      stamps:['撒一把贴纸','清空'], dots:['提示下一个点','换一幅画'], piano:['听一遍示范','换首儿歌'],
      memory:['偷看提示','重新洗牌'], bubble:['闪光提示','换一道题'],
    };
    if (labels[pid]) {
      const [magic,clear] = labels[pid];
      dom.btnArtMagic.innerHTML = icon('wand') + magic;
      dom.btnArtClear.innerHTML = icon(clear==='清空'?'trash':'restart') + clear;
      $('btn-save').classList.toggle('hidden',runtime.category!=='art');
      $('btn-undo').classList.toggle('hidden',pid!=='painter');
      dom.artControls.classList.remove('hidden');
    }
    else if (pid === 'fishing') { dom.btnStageAction.textContent = '🎣 点我 或 按空格放钩（躲旧皮靴 -2！）'; dom.btnStageAction.classList.remove('hidden'); }
    else if (pid === 'bunny') { dom.btnStageAction.textContent = '🐰 点我跳高高（空中二段跳躲石头！）'; dom.btnStageAction.classList.remove('hidden'); }
    else if (pid === 'rocket') { dom.btnMoveLeft.textContent = '⬅️ 向左飞'; dom.btnMoveRight.textContent = '向右飞 ➡️'; dom.lrControls.classList.remove('hidden'); }
    else if (pid === 'orchard') { dom.btnMoveLeft.textContent = '⬅️ 向左接'; dom.btnMoveRight.textContent = '向右接 ➡️'; dom.lrControls.classList.remove('hidden'); }
    else if (pid === 'balloon') { dom.stageHint.textContent = '👆 戳彩球和🌈彩虹球，躲开⛈️雷云球（-2分）！'; dom.stageHint.classList.remove('hidden'); }
    else if (pid === 'butterfly') { dom.stageHint.textContent = '👆 点蝴蝶和👑蝶王，避开巡逻🐝小蜜蜂（-2分）！'; dom.stageHint.classList.remove('hidden'); }
    else if (pid === 'mole') { dom.stageHint.textContent = '👆 闪电打地鼠和👑金鼠，别点🦔刺猬（-2分）！'; dom.stageHint.classList.remove('hidden'); }
  }

  function renderRules() {
    const ps=curProjState(), proj=PROJECTS[runtime.projectId];
    const lastIdx = proj.steps.length-1;
    dom.stepDots.innerHTML = '';
    proj.steps.forEach((s, idx) => {
      const done = idx < ps.step && s.isDone(ps);
      const btn = document.createElement('button'); btn.type = 'button';
      btn.className = `step-dot-btn${idx === ps.step ? ' current' : ''}${done ? ' done' : ''}`;
      btn.innerHTML = `<span class="step-dot-num">${done ? '✓' : (idx + 1)}</span><span>${s.short}</span>`;
      btn.addEventListener('click', () => goToStep(idx, false));
      dom.stepDots.appendChild(btn);
    });

    dom.btnPrev.disabled = ps.step === 0;
    dom.btnNext.textContent = ps.step === lastIdx ? '完成设置' : '下一步 →';
    renderMyBlocks();
  }

  function syncDynamicUI() {
    renderProjectShelf();
    const pid = runtime.projectId, proj = PROJECTS[pid], ps=curProjState();
    dom.projectProgressLabel.textContent = titles[pid] || proj.name;
    const key=pid+':'+ps.step+':'+runtime.difficulty;
    if (key!==rulesKey) {
      rulesKey=key;
      updateStageActionBar();
      dom.diffBtns.forEach(b=> {
        const active=b.dataset.diff===runtime.difficulty;
        b.classList.toggle('active',active);
        b.setAttribute('aria-pressed',String(active));
      });
    }
    const opt = sizeOptions[pid];
    if (opt) {
      const slider = $('size-range');
      const rawVal = Number(ps[opt[0]]);
      const clampedVal = Number.isFinite(rawVal) ? Math.max(opt[2], Math.min(opt[3], rawVal)) : opt[2];
      slider.value = clampedVal;
      $('size-value').textContent = String(Number.isFinite(rawVal) ? rawVal : clampedVal);
      const pct = Math.max(0, Math.min(100, (100 * (clampedVal - opt[2])) / Math.max(1, opt[3] - opt[2])));
      slider.style.setProperty('--fill', pct + '%');
    }
    const lv = runtime.currentLevel;
    const totLv = getTotalLevels(ps);
    dom.levelPill.textContent = `第 ${lv} 关`;
    $('level-total').textContent = `/ 共 ${totLv} 关`;
    dom.timerPill.textContent = formatTime(runtime.elapsedSec);
    const prog = getCurrentLevelProgress();
    dom.scoreLabel.textContent = '总分';
    dom.scoreNum.textContent = runtime.score;
    dom.scoreGoalTxt.textContent = `${prog.cur} / ${prog.max}`;
    const meter = $('level-meter');
    meter.setAttribute('aria-valuemax', prog.max);
    meter.setAttribute('aria-valuenow', prog.cur);
    $('meter-fill').style.width = (100*Math.min(1,prog.cur / Math.max(prog.max,1)))+'%';
    if (runtime.combo >= 2 && performance.now() - runtime.lastHitAt <= 5000) {
      dom.comboPill.textContent = `🔥 ${runtime.combo}连击!`;
      dom.comboPill.classList.remove('hidden');
    } else {
      dom.comboPill.classList.add('hidden');
    }

    const statusMap = {
      painter: `第 ${lv} 关 · 5 种魔法笔自由创作！`,
      coloring: `第 ${lv} 关 · 涂满整张 ${COLORING_PAGES[runtime.colorPageIdx].name}`,
      cake: `第 ${lv} 关 · 当前口味：${CAKE_FLAVORS[runtime.cakeFlavorIdx].full}`,
      pixel: `第 ${lv} 关 · 按色拼满 ${PIXEL_TEMPLATES[runtime.pixelTplIdx].name}`,
      fireworks: `第 ${lv} 关 · 捉🌠流星 +4，避开⛈️黑云！`,
      mandala: `第 ${lv} 关 · 勾勒多层对称几何画！`,
      stamps: `第 ${lv} 关 · 盖满左上角指定贴纸！`,
      dots: lv >= 2 ? `第 ${lv} 关（无虚线）· 找数字「${runtime.dotNextIdx + 1}」！` : `第 ${lv} 关 · 按 1→2→3 连完整幅画！`,
      piano: `第 ${lv} 关 · 弹完整首 ${PIANO_SONGS[runtime.pianoSongIdx].name}`,
      memory: `第 ${lv} 关 · 清空整盘 ${Math.floor(runtime.memCards.length / 2)} 对小动物！`,
      bubble: `第 ${lv} 关 · 2-3年级口算（戳错 -1）！`,
      fishing: `第 ${lv} 关 · 钓金鱼银鱼，躲旧皮靴！`,
      balloon: `第 ${lv} 关 · 彩虹连环爆，躲雷云球！`,
      rocket: `第 ${lv} 关 · 接彩虹星，躲斜飞陨石！`,
      bunny: `第 ${lv} 关 · 二段跳吃金萝卜躲滚石！`,
      orchard: `第 ${lv} 关 · 接金菠萝，躲硬松果！`,
      butterfly: `第 ${lv} 关 · 捉蝶王，避开巡逻蜜蜂！`,
      mole: `第 ${lv} 关 · 快打金鼠，别碰刺猬！`,
    };
    dom.stageStatusText.textContent = ps.trophyShown ? '太棒了，你已全部通关！' : pid==='painter' ? `画画收集 ${prog.max} 颗星星就能过关！` : statusMap[pid].replace(/^.*?· /, '');
    dom.btnPlay.classList.toggle('hidden', runtime.running);
    dom.btnStop.classList.toggle('hidden', !runtime.running);
    $('pause-cover').classList.toggle('hidden',runtime.running);
    syncPaper();
    if (!$('rules-backdrop').classList.contains('hidden')) renderRules();
    else dom.blocksCountPill.textContent = proj.buildBlocks(ps).length + ' 块';
  }

  // Live multi-game runtime
  const FISH_PALETTES = [
    { body: '#FB923C', fin: '#EA580C', stripe: '#FFFFFF' },
    { body: '#F472B6', fin: '#DB2777', stripe: '#FDF2F8' },
    { body: '#38BDF8', fin: '#0284C7', stripe: '#E0F2FE' },
    { body: '#A78BFA', fin: '#7C3AED', stripe: '#F5F3FF' },
  ];
  const BALLOON_COLORS = ['#FB7185', '#38BDF8', '#FACC15', '#4ADE80', '#C084FC', '#FB923C'];
  const BUTTERFLY_PALETTES = [
    { wing: '#F472B6', spot: '#FDE047' }, { wing: '#38BDF8', spot: '#FFFFFF' },
    { wing: '#A78BFA', spot: '#FDE68A' }, { wing: '#FB923C', spot: '#FEF08A' },
    { wing: '#4ADE80', spot: '#FEF9C3' },
  ];
  const FRUIT_TYPES = ['apple', 'orange', 'strawberry', 'pear'];
  const STAMP_TYPES = ['flower', 'star', 'heart', 'crown', 'rainbow'];
  const FW_COLORS = ['#F43F5E', '#FACC15', '#38BDF8', '#4ADE80', '#C084FC', '#FB923C', '#F472B6'];

  function spawnParticles(x, y, fx = 'sparkle', count = 16) {
    const map = {
      sparkle: ['#FACC15', '#38BDF8', '#FFFFFF', '#F59E0B'],
      splash: ['#BAE6FD', '#38BDF8', '#FFFFFF', '#7DD3FC'],
      confetti: ['#EF4444', '#F59E0B', '#22C55E', '#3B82F6', '#EC4899', '#A855F7'],
      gold: ['#FDE047', '#F59E0B', '#FEF9C3', '#FFFFFF'],
    };
    const cols = map[fx] || map.sparkle;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 1.2 + Math.random() * 3.5;
      runtime.particles.push({
        x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd + (fx === 'splash' || fx === 'confetti' ? 1.4 : 0),
        size: fx === 'confetti' ? 5.5 : (2.8 + Math.random() * 2.8),
        color: cols[i % cols.length], life: 1, decay: 0.022 + Math.random() * 0.02,
        shape: fx === 'confetti' ? 'rect' : 'circle',
      });
    }
  }
  function spawnFloatingText(x, y, text) {
    if (runtime.floatingTexts.length >= 2) runtime.floatingTexts.shift();
    runtime.floatingTexts.push({ x, y, text, life: 1 });
  }

  const isAborted = (id) => id !== runtime.runId;
  const sleepMs = (ms, id) => new Promise((res) => { const t0 = performance.now(); const tick = (now) => { if (isAborted(id)) return res(false); if (now - t0 >= ms) return res(true); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  const animateOver = (dur, id, cb) => new Promise((res) => { const t0 = performance.now(); const tick = (now) => { if (isAborted(id)) return res(false); const t = Math.min(1, (now - t0) / Math.max(24, dur)); cb(t); if (t >= 1) return res(true); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });

  /* --- Art 1: Rainbow Painter --- */
  function addPaintSegment(lx, ly, countScore = true) {
    const ps = projectStates.painter;
    const baseR = Math.max(4, Math.min(42, Number(ps.brushSize) || 14)) * 0.62;
    const style = runtime.paintStyle;
    const from = runtime.paintLast || { x: lx, y: ly };
    const dist = Math.hypot(lx - from.x, ly - from.y);
    const stepSpacing = style === 'rainbow' || style === 'ice' ? Math.max(3, baseR * 0.38) : Math.max(12, baseR * 1.15);
    const steps = Math.max(1, Math.ceil(dist / stepSpacing));

    for (let s = 1; s <= steps; s++) {
      const ratio = steps === 1 ? 1 : s / steps;
      const px = from.x + (lx - from.x) * ratio, py = from.y + (ly - from.y) * ratio;
      runtime.paintHue = (runtime.paintHue + 3.0) % 360;
      const color = style === 'ice' ? `hsl(${190 + (runtime.paintHue % 40)}, 92%, 68%)` : `hsl(${Math.round(runtime.paintHue)}, 92%, 58%)`;
      const shape = style === 'rainbow' ? (Math.random() < 0.14 ? 'star' : 'dot') : (style === 'ice' ? 'ice' : style);
      runtime.paintDots.push({ x: px, y: py, r: baseR, color, shape });
      if (runtime.paintDots.length > 1800) runtime.paintDots.shift();
    }

    syncPaper();
    if (countScore && runtime.running) {
      runtime.paintTravel += runtime.paintLast ? dist : 20;
      if (runtime.paintTravel >= 58) {
        runtime.paintTravel = 0;
        addPoints(1, lx, ly, '✨');
        sfx.play('spark');
        spawnParticles(lx, ly, 'sparkle', 5);
      }
    }
    runtime.paintLast = { x: lx, y: ly };
  }

  async function autoDrawRainbowFlower(allowEvenIdle = false) {
    if (runtime.projectId !== 'painter' || runtime.autoDrawing) return;
    if (!runtime.running && !allowEvenIdle) return;
    const petals = Math.max(3, Math.min(18, Math.round(Number(projectStates.painter.petalCount) || 8)));
    rememberPaper();
    const id = runtime.runId; runtime.autoDrawing = true;
    const cx = -55 + Math.random() * 110, cy = -10 + Math.random() * 55;
    runtime.paintLast = null; sfx.play('ok');
    await animateOver(1250, id, (t) => {
      const ang = t * Math.PI * 2, rad = 20 + 66 * Math.abs(Math.sin((petals * ang) / 2));
      addPaintSegment(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, runtime.running);
    });
    if (id !== runtime.runId) return;
    runtime.paintLast = null; runtime.autoDrawing = false; syncPaper(); spawnParticles(cx, cy, 'confetti', 18);
  }

  /* --- Art 2: Fairy-Tale Coloring Book (Advances ONLY when ALL regions of current page are colored!) --- */
  function pointInTriangle(px, py, pts) {
    const [[x1, y1], [x2, y2], [x3, y3]] = pts;
    const area = (ax, ay, bx, by, cx, cy) => Math.abs((ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)) / 2);
    const A = area(x1, y1, x2, y2, x3, y3);
    return Math.abs(A - (area(px, py, x2, y2, x3, y3) + area(x1, y1, px, py, x3, y3) + area(x1, y1, x2, y2, px, py))) < 32;
  }
  function hitTestColorRegion(reg, lx, ly) {
    const pad = 5;
    if (reg.kind === 'circle') return Math.hypot(lx - reg.x, ly - reg.y) <= reg.r + pad;
    if (reg.kind === 'ellipse') { const dx = (lx - reg.x) / (reg.rx + pad), dy = (ly - reg.y) / (reg.ry + pad); return dx * dx + dy * dy <= 1; }
    if (reg.kind === 'rect') return lx >= reg.x - pad && lx <= reg.x + reg.w + pad && ly >= reg.y - pad && ly <= reg.y + reg.h + pad;
    if (reg.kind === 'tri') return pointInTriangle(lx, ly, reg.pts);
    return false;
  }
  function getActiveColorHex() {
    if (runtime.colorSwatch === 'rainbow') {
      const pal = COLORING_SWATCHES.filter(s => s.id !== 'rainbow');
      const col = pal[runtime.colorRainbowIdx % pal.length].id;
      runtime.colorRainbowIdx += 1;
      return col;
    }
    return runtime.colorSwatch;
  }
  function fillColorRegion(reg) {
    if (runtime.levelAdvancing) return;
    const page = COLORING_PAGES[runtime.colorPageIdx];
    const fills = runtime.colorFills[runtime.colorPageIdx];
    const isFirstTime = !fills[reg.id];
    fills[reg.id] = getActiveColorHex();
    const cx = reg.kind === 'rect' ? reg.x + reg.w / 2 : (reg.kind === 'tri' ? (reg.pts[0][0] + reg.pts[1][0] + reg.pts[2][0]) / 3 : reg.x);
    const cy = reg.kind === 'rect' ? reg.y + reg.h / 2 : (reg.kind === 'tri' ? (reg.pts[0][1] + reg.pts[1][1] + reg.pts[2][1]) / 3 : reg.y);
    const spk = Math.max(4, Math.min(34, Math.round(Number(projectStates.coloring.sparkleCount) || 16)));
    sfx.play('scale', Object.keys(fills).length);
    spawnParticles(cx, cy, 'sparkle', spk);
    if (isFirstTime && runtime.running) {
      addPoints(1, cx, cy, '🖍️');
      if (Object.keys(fills).length >= page.regions.length) {
        addPoints(2, 0, 56, '🎨 整张完成!', true);
        completeCurrentLevel(
          `🎉 ${page.name} 全部涂满！`,
          '马上翻开下一关童话画！',
          () => {
            runtime.colorPageIdx = (runtime.colorPageIdx + 1) % COLORING_PAGES.length;
            runtime.colorFills[runtime.colorPageIdx] = {};
          },
          1600
        );
      }
    }
  }
  function handleColoringPointerDown(lx, ly) {
    const page = COLORING_PAGES[runtime.colorPageIdx];
    for (let i = page.regions.length - 1; i >= 0; i--) {
      if (hitTestColorRegion(page.regions[i], lx, ly)) { fillColorRegion(page.regions[i]); return; }
    }
  }
  function autoColorNextRegion() {
    const page = COLORING_PAGES[runtime.colorPageIdx], fills = runtime.colorFills[runtime.colorPageIdx];
    const blank = page.regions.find(r => !fills[r.id]);
    if (blank) { const prev = runtime.colorSwatch; runtime.colorSwatch = 'rainbow'; fillColorRegion(blank); runtime.colorSwatch = prev; }
  }
  function nextColoringPage() { runtime.colorPageIdx = (runtime.colorPageIdx + 1) % COLORING_PAGES.length; sfx.play('pop'); syncDynamicUI(); }

  /* --- Art 3: Magic Cake Decorator (Advances ONLY when Flavor + ALL Order Toppings are 100% done!) --- */
  function checkCakeOrderComplete() {
    if (runtime.levelAdvancing) return;
    const order = CAKE_ORDERS[runtime.cakeOrderIdx % CAKE_ORDERS.length];
    const flavorOk = runtime.cakeFlavorIdx === order.flavorIdx;
    const toppingsOk = order.req.every(r => (runtime.cakeOrderProgress[r.id] || 0) >= r.need);
    if (flavorOk && toppingsOk) {
      addPoints(6, 0, 62, '🎉 订单满分!', true);
      completeCurrentLevel(
        `🎉 ${order.title} 完美交付！`,
        '奖励 +6 分，迎来下一关小顾客！',
        () => {
          runtime.cakeOrderIdx = (runtime.cakeOrderIdx + 1) % CAKE_ORDERS.length;
          runtime.cakeOrderProgress = {};
          runtime.cakeItems = [];
        },
        1800
      );
    } else if (!flavorOk && toppingsOk) {
      spawnFloatingText(0, 48, `别忘了点「换蛋糕口味」换成${CAKE_FLAVORS[order.flavorIdx].name}！`);
    }
  }
  function placeCakeTopping(lx, ly) {
    if (runtime.levelAdvancing) return;
    const ps = projectStates.cake;
    const size = Math.max(16, Math.min(44, Number(ps.toppingSize) || 26));
    const kind = runtime.cakeTopping;
    if (kind === 'candle') runtime.cakeCandlesLit = true;
    if (kind === 'sprinkle') {
      const cnt = Math.max(2, Math.min(14, Math.round(Number(ps.sprinkleCount) || 6)));
      for (let i = 0; i < cnt; i++) runtime.cakeItems.push({ kind: 'sprinkle', x: lx + (Math.random() - 0.5) * 44, y: ly + (Math.random() - 0.5) * 28, size: size * 0.42, color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)], tilt: Math.random() * Math.PI, born: performance.now() });
    } else runtime.cakeItems.push({ kind, x: lx, y: ly, size, tilt: (Math.random() - 0.5) * 0.22, born: performance.now() });
    if (runtime.cakeItems.length > 180) runtime.cakeItems.splice(0, runtime.cakeItems.length - 180);
    sfx.play('pop'); spawnParticles(lx, ly, 'sparkle', 9);
    if (runtime.running) {
      runtime.cakeOrderProgress[kind] = (runtime.cakeOrderProgress[kind] || 0) + 1;
      addPoints(1, lx, ly, '🎂');
      checkCakeOrderComplete();
    }
  }
  function blowOutCakeCandles() {
    runtime.cakeCandlesLit = false; sfx.play('birthday'); spawnParticles(0, 56, 'confetti', 48);
    spawnFloatingText(0, 76, '🎉 愿望一定会实现！');
    if (runtime.running) addPoints(2, 0, 30, '🕯️', true);
  }
  function switchCakeFlavor() {
    runtime.cakeFlavorIdx = (runtime.cakeFlavorIdx + 1) % CAKE_FLAVORS.length;
    sfx.play('ok'); spawnParticles(0, -10, 'sparkle', 18);
    if (runtime.running) checkCakeOrderComplete();
    syncDynamicUI();
  }

  /* --- Art 4: Pixel Art Board (Advances ONLY when ALL template cells match exact color!) --- */
  function pixelCoordsFromLogical(lx, ly) {
    const boardW = PIXEL_COLS * PIXEL_CELL, boardH = PIXEL_ROWS * PIXEL_CELL;
    const x0 = -boardW / 2, yTop = boardH / 2 - 4;
    const col = Math.floor((lx - x0) / PIXEL_CELL), row = Math.floor((yTop - ly) / PIXEL_CELL);
    if (col < 0 || col >= PIXEL_COLS || row < 0 || row >= PIXEL_ROWS) return null;
    return { col, row, cx: x0 + (col + 0.5) * PIXEL_CELL, cy: yTop - (row + 0.5) * PIXEL_CELL };
  }
  function checkPixelTemplateComplete() {
    if (runtime.levelAdvancing) return;
    const tpl = PIXEL_TEMPLATES[runtime.pixelTplIdx];
    const exactMatch = tpl.cells.every(([c, r, col]) => runtime.pixelGrid[`${c},${r}`] === col);
    if (exactMatch) {
      addPoints(10, 0, 40, '🏆 精确拼完!', true);
      completeCurrentLevel(
        `🎉 ${tpl.name} 全部拼对！`,
        '奖励 +10 分，解锁下一关像素画！',
        () => {
          runtime.pixelTplIdx = (runtime.pixelTplIdx + 1) % PIXEL_TEMPLATES.length;
          runtime.pixelGrid = {};
        },
        1700
      );
    }
  }
  function paintPixelAt(lx, ly) {
    if (runtime.levelAdvancing) return;
    const cell = pixelCoordsFromLogical(lx, ly);
    if (!cell) return;
    const key = `${cell.col},${cell.row}`;
    if (runtime.pixelSwatch === 'eraser') { if (runtime.pixelGrid[key]) { delete runtime.pixelGrid[key]; sfx.play('pop'); syncDynamicUI(); } return; }
    const prev = runtime.pixelGrid[key];
    if (prev === runtime.pixelSwatch) return;
    runtime.pixelGrid[key] = runtime.pixelSwatch;

    const tpl = PIXEL_TEMPLATES[runtime.pixelTplIdx];
    const targetCell = tpl.cells.find(([c, r]) => c === cell.col && r === cell.row);
    const isExact = targetCell && targetCell[2] === runtime.pixelSwatch;
    sfx.play(isExact ? 'scale' : 'pop', (cell.col + cell.row) % 8);
    spawnParticles(cell.cx, cell.cy, isExact ? 'gold' : 'sparkle', isExact ? 8 : 4);
    if (runtime.running) {
      if (isExact && prev !== targetCell[2]) {
        addPoints(2, cell.cx, cell.cy, '✨ 对色');
        checkPixelTemplateComplete();
      } else {
        syncDynamicUI();
      }
    }
  }
  function nextPixelTemplate() { runtime.pixelTplIdx = (runtime.pixelTplIdx + 1) % PIXEL_TEMPLATES.length; runtime.pixelShowGuide = true; runtime.pixelGrid = {}; sfx.play('pop'); syncDynamicUI(); }

  /* --- Art 5: Night Sky Fireworks --- */
  function spawnWishMeteor() {
    const dir = Math.random() < 0.5 ? 1 : -1;
    runtime.fwMeteor = { x: dir > 0 ? -245 : 245, y: 70 + Math.random() * 58, vx: dir * (3.6 + runtime.currentLevel * 0.6), vy: -0.5, trail: [] };
  }
  function launchFirework(lx, ly, countScore = true) {
    if (countScore && runtime.running && Math.hypot(lx - runtime.fwCloud.x, ly - runtime.fwCloud.y) <= 34) {
      applyPenalty(runtime.fwCloud.x, runtime.fwCloud.y, '⛈️ 点到乌云啦!', 1);
      return;
    }
    if (runtime.fwMeteor && Math.hypot(lx - runtime.fwMeteor.x, ly - runtime.fwMeteor.y) <= 42) {
      const mx = runtime.fwMeteor.x, my = runtime.fwMeteor.y;
      runtime.fwMeteor = null; sfx.play('golden'); spawnParticles(mx, my, 'gold', 32);
      if (countScore && runtime.running) addPoints(4, mx, my, '🌠 捉住流星!', true);
    }
    const ps = projectStates.fireworks;
    const count = Math.max(10, Math.min(44, Math.round(Number(ps.sparkCount) || 22)));
    const radius = Math.max(36, Math.min(120, Number(ps.burstSize) || 74));
    const colA = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)], colB = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
    const style = runtime.fwStyle, rays = [];
    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 * i) / count;
      let vx, vy;
      if (style === 'heart') {
        const hx = 16 * Math.pow(Math.sin(t), 3), hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        vx = (hx / 16) * (radius / 20); vy = (hy / 16) * (radius / 20);
      } else if (style === 'star') {
        const rad = i % 2 === 0 ? 1.15 : 0.5;
        vx = Math.cos(t) * (radius / 21) * rad; vy = Math.sin(t) * (radius / 21) * rad;
      } else { const spd = (radius / 22) * (0.75 + Math.random() * 0.4); vx = Math.cos(t) * spd; vy = Math.sin(t) * spd; }
      rays.push({ x: lx, y: ly, vx, vy, color: i % 2 === 0 ? colA : colB, trail: [] });
      if (style === 'double') rays.push({ x: lx, y: ly, vx: vx * 0.55, vy: vy * 0.55, color: '#FEF08A', trail: [] });
    }
    runtime.fireworks.push({ rays, life: 1 });
    runtime.fwGlows.push({ x: lx, y: ly, r: radius * 0.72, color: colA, alpha: 0.45 });
    if (runtime.fwGlows.length > 26) runtime.fwGlows.shift();
    sfx.play('firework');
    if (countScore && runtime.running) addPoints(1, lx, ly, '🎆');
  }

  /* --- Art 6: Kaleidoscope Mandala --- */
  function addMandalaPoint(lx, ly, countScore = true) {
    const ps = projectStates.mandala;
    const mirrors = Math.max(3, Math.min(16, Math.round(Number(ps.mirrorCount) || 8)));
    const width = Math.max(3, Math.min(26, Number(ps.penWidth) || 10));
    runtime.paintHue = (runtime.paintHue + 3.5) % 360;
    const color = `hsl(${Math.round(runtime.paintHue)}, 95%, 65%)`;
    const from = runtime.mandalaLast || { x: lx, y: ly };
    runtime.mandalaStrokes.push({ x1: from.x, y1: from.y, x2: lx, y2: ly, mirrors, width, color });
    if (runtime.mandalaStrokes.length > 900) runtime.mandalaStrokes.shift();
    if (countScore && runtime.running) {
      runtime.mandalaTravel += Math.hypot(lx - from.x, ly - from.y) + (runtime.mandalaLast ? 0 : 18);
      if (runtime.mandalaTravel >= 58) {
        runtime.mandalaTravel = 0;
        addPoints(1, lx, ly, '🪞');
        sfx.play('spark'); spawnParticles(lx, ly, 'sparkle', 4);
      }
    }
    runtime.mandalaLast = { x: lx, y: ly };
  }
  async function autoDrawMandalaSnowflake(allowEvenIdle = false) {
    if (runtime.projectId !== 'mandala' || runtime.autoDrawing) return;
    if (!runtime.running && !allowEvenIdle) return;
    const id = runtime.runId; runtime.autoDrawing = true; runtime.mandalaLast = null; sfx.play('ok');
    const offset = Math.random() * 0.8;
    await animateOver(1150, id, (t) => { const r = 14 + t * 112; const ang = offset + Math.sin(t * Math.PI * 3.5) * 0.48; addMandalaPoint(Math.cos(ang) * r, Math.sin(ang) * r, runtime.running); });
    runtime.mandalaLast = null; runtime.autoDrawing = false; spawnParticles(0, 0, 'confetti', 16);
  }

  /* --- Art 7: Sticker Stamps (Advances ONLY when current stamp quest hits 100%!) --- */
  function placeStamp(lx, ly, typeOverride = null, countScore = true) {
    if (runtime.levelAdvancing) return;
    const ps = projectStates.stamps;
    const size = Math.max(14, Math.min(48, Number(ps.stampSize) || 26));
    const kind = typeOverride || runtime.activeStamp;
    runtime.stamps.push({ x: lx, y: ly, size, kind, tilt: (Math.random() - 0.5) * 0.35, born: performance.now(), hue: Math.floor(Math.random() * 360) });
    if (runtime.stamps.length > 180) runtime.stamps.shift();
    sfx.play('pop'); spawnParticles(lx, ly, 'sparkle', 8);
    if (countScore && runtime.running) {
      addPoints(1, lx, ly, '🌟');
      if (kind === runtime.stampQuestKind) {
        runtime.stampQuestDone += 1;
        syncDynamicUI();
        if (runtime.stampQuestDone >= runtime.stampQuestNeed) {
          addPoints(5, lx, ly + 26, '✨ 任务完成!', true);
          completeCurrentLevel(
            `🎉 第 ${runtime.currentLevel} 关贴纸任务完成！`,
            '奖励 +5 分，解锁下一关新贴纸！',
            () => pickFreshStampQuest(),
            1400
          );
        }
      }
    }
  }
  async function sprayMagicStamps(allowEvenIdle = false) {
    if (runtime.projectId !== 'stamps' || runtime.levelAdvancing) return;
    if (!runtime.running && !allowEvenIdle) return;
    const count = Math.max(2, Math.min(15, Math.round(Number(projectStates.stamps.sprayCount) || 5)));
    const id = runtime.runId;
    for (let i = 0; i < count; i++) {
      if (runtime.levelAdvancing) break;
      placeStamp(-190 + Math.random() * 380, -90 + Math.random() * 195, STAMP_TYPES[Math.floor(Math.random() * STAMP_TYPES.length)], runtime.running);
      if (!(await sleepMs(100, id))) break;
    }
  }

  /* --- Art 8: Connect-the-Dots (Advances ONLY when the VERY LAST dot of current picture is connected!) --- */
  function advanceDotConnection(forceNext = false, lx = 0, ly = 0) {
    if (runtime.projectId !== 'dots' || runtime.dotCompleted || runtime.levelAdvancing) return;
    const pic = DOT_PICTURES[runtime.dotPicIdx % DOT_PICTURES.length];
    const target = pic.pts[runtime.dotNextIdx];
    if (!target) return;
    const hitRad = runtime.currentLevel >= 2 ? 28 : 34;
    if (!forceNext && Math.hypot(lx - target[0], ly - target[1]) > hitRad) return;
    const pts = isPos(projectStates.dots.dotPoints) ? Math.max(1, Number(projectStates.dots.dotPoints)) : 1;
    sfx.play('scale', runtime.dotNextIdx); spawnParticles(target[0], target[1], 'sparkle', 12);
    runtime.dotNextIdx += 1;
    addPoints(pts, target[0], target[1], '✨');
    if (runtime.dotNextIdx >= pic.pts.length) {
      runtime.dotCompleted = true;
      completeCurrentLevel(
        `🎉 画好啦：${pic.name}！`,
        runtime.currentLevel === 1 ? '第 2 关隐藏虚线，靠眼力找序号！' : '马上解锁下一幅神秘简笔画！',
        () => {
          runtime.dotPicIdx = (runtime.dotPicIdx + 1) % DOT_PICTURES.length;
          runtime.dotNextIdx = 0; runtime.dotCompleted = false;
        },
        1600
      );
    }
  }

  /* --- Play 1: Grade 2-3 Arithmetic Bubbles (Advances ONLY when ALL questions of this level are answered!) --- */
  function nextMathQuestion() {
    const tier = Math.max(1, Math.min(3, Math.round(Number(projectStates.bubble.mathTier) || 2)));
    const lv = runtime.currentLevel;
    const effTier = Math.min(3, tier + (lv >= 3 && tier < 3 ? 1 : 0));
    let expr = '', ans = 0;
    const rInt = (min, max) => min + Math.floor(Math.random() * (max - min + 1));

    if (effTier === 1) {
      if (Math.random() < 0.5) { const a = rInt(12, 58), b = rInt(7, 39); ans = a + b; expr = `${a} + ${b} = ?`; }
      else { const a = rInt(25, 89), b = rInt(8, a - 5); ans = a - b; expr = `${a} - ${b} = ?`; }
    } else if (effTier === 2) {
      const roll = Math.random();
      if (roll < 0.62) { const a = rInt(2, 9), b = rInt(2, 9); ans = a * b; expr = `${a} × ${b} = ?`; }
      else if (roll < 0.82) { const a = rInt(18, 65), b = rInt(14, 34); ans = a + b; expr = `${a} + ${b} = ?`; }
      else { const a = rInt(34, 92), b = rInt(15, a - 9); ans = a - b; expr = `${a} - ${b} = ?`; }
    } else {
      const roll = Math.random();
      if (roll < 0.42) { const b = rInt(2, 9), q = rInt(2, 9), a = b * q; ans = q; expr = `${a} ÷ ${b} = ?`; }
      else if (roll < 0.72) {
        const a = rInt(3, 9), b = rInt(2, 8), c = rInt(2, 12);
        if (Math.random() < 0.6) { ans = a * b + c; expr = `${a} × ${b} + ${c} = ?`; }
        else { const prod = a * b; const sub = rInt(2, Math.max(2, prod - 3)); ans = prod - sub; expr = `${a} × ${b} - ${sub} = ?`; }
      } else { const a = rInt(6, 9), b = rInt(4, 9); ans = a * b; expr = `${a} × ${b} = ?`; }
    }

    runtime.mathExpr = expr; runtime.mathAns = ans; runtime.mathHintVal = null;
    const vals = new Set([ans]);
    let tries = 0;
    while (vals.size < 6 && tries < 80) {
      tries++;
      const off = [1, -1, 2, -2, 3, -3, 10, -10, 4, -4, 5, -5][Math.floor(Math.random() * 12)];
      const cand = ans + off;
      if (cand >= 1 && cand <= 120) vals.add(cand);
    }
    const arr = Array.from(vals).sort(() => Math.random() - 0.5);
    const cols = ['#FB7185', '#38BDF8', '#4ADE80', '#C084FC', '#FB923C', '#14B8A6'];
    runtime.mathBubbles = arr.map((val, i) => ({
      val, baseX: -176 + (i % 3) * 176, baseY: i < 3 ? -34 : -108, phase: i * 1.15, color: cols[i % cols.length], shake: 0, popped: false,
    }));
  }

  function handleMathPointerDown(lx, ly) {
    if (runtime.levelAdvancing || runtime.mathBubbles.some(x => x.popped)) return;
    const t = performance.now() / 1000, swayAmp = 14 * levelSpeedMult();
    for (const b of runtime.mathBubbles) {
      if (b.popped) continue;
      const bx = b.baseX + Math.sin(t * 1.8 + b.phase) * swayAmp, by = b.baseY + Math.cos(t * 2.2 + b.phase) * 7;
      if (Math.hypot(lx - bx, ly - by) <= 34) {
        if (b.val === runtime.mathAns) {
          b.popped = true;
          const pts = isPos(projectStates.bubble.mathPoints) ? Math.max(1, Number(projectStates.bubble.mathPoints)) : 2;
          sfx.play('catch'); spawnParticles(bx, by, 'confetti', 26);
          runtime.mathLevelDone += 1;
          addPoints(pts, bx, by, '🫧 答对!');
          const targetQ = Math.max(3, Math.round(Number(projectStates.bubble.questionsPerLevel) || 6));
          if (runtime.mathLevelDone >= targetQ) {
            completeCurrentLevel(
              `🎉 第 ${runtime.currentLevel} 关口算全对！`,
              runtime.currentLevel >= 2 ? '下一关解锁乘除混合大挑战！' : '下一关泡泡晃得更快哦！',
              () => { runtime.mathLevelDone = 0; nextMathQuestion(); },
              1400
            );
          } else {
            const id = runtime.runId;
            sleepMs(620, id).then((ok) => { if (ok && runtime.projectId === 'bubble') { nextMathQuestion(); syncDynamicUI(); } });
          }
        } else {
          b.shake = 1;
          applyPenalty(bx, by, '再算算哦!', 1);
        }
        return;
      }
    }
  }

  /* --- Play 2: Animal Memory Match (Advances ONLY when ALL pairs on board are matched!) --- */
  function initMemoryBoard(overridePairs = null) {
    const basePairs = Math.max(4, Math.min(8, Math.round(overridePairs || Number(projectStates.memory.pairCount) || 6)));
    const pairs = runtime.currentLevel >= 2 ? 8 : basePairs;
    const chosen = MEMORY_ANIMALS.slice(0, pairs);
    const deck = [];
    chosen.forEach((a) => { deck.push({ animal: a, open: false, matched: false }); deck.push({ animal: a, open: false, matched: false }); });
    for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
    runtime.memCards = deck; runtime.memOpen = []; runtime.memLock = false; runtime.memPeekIds = new Set();
  }

  function getMemoryCardRects() {
    const n = runtime.memCards.length, cols = 4, rows = Math.ceil(n / cols);
    const cardW = rows <= 2 ? 96 : (rows === 3 ? 88 : 82);
    const cardH = rows <= 2 ? 104 : (rows === 3 ? 72 : 53);
    const gapX = 14, gapY = rows <= 2 ? 18 : (rows === 3 ? 10 : 7);
    const totalW = cols * cardW + (cols - 1) * gapX, totalH = rows * cardH + (rows - 1) * gapY;
    const x0 = -totalW / 2, yTop = rows >= 4 ? (totalH / 2 - 24) : (totalH / 2 - 20);
    return runtime.memCards.map((c, idx) => ({ idx, card: c, x: x0 + (idx % cols) * (cardW + gapX), y: yTop - Math.floor(idx / cols) * (cardH + gapY) - cardH, w: cardW, h: cardH }));
  }

  function handleMemoryPointerDown(lx, ly) {
    if (runtime.memLock || runtime.levelAdvancing) return;
    for (const r of getMemoryCardRects()) {
      if (lx >= r.x && lx <= r.x + r.w && ly >= r.y && ly <= r.y + r.h) {
        if (r.card.open || r.card.matched) return;
        r.card.open = true; sfx.play('pop'); runtime.memOpen.push(r);
        if (runtime.memOpen.length === 2) {
          const [a, b] = runtime.memOpen;
          if (a.card.animal.id === b.card.animal.id) {
            a.card.matched = true; b.card.matched = true; runtime.memOpen = [];
            const pts = isPos(projectStates.memory.matchPoints) ? Math.max(1, Number(projectStates.memory.matchPoints)) : 2;
            sfx.play('catch'); spawnParticles(b.x + b.w / 2, b.y + b.h / 2, 'confetti', 22);
            addPoints(pts, b.x + b.w / 2, b.y + b.h / 2, '🐼');
            if (runtime.memCards.every(c => c.matched)) {
              completeCurrentLevel(
                `🎉 第 ${runtime.currentLevel} 盘全部清空！`,
                '下一关发 8 对（16 张）新牌！',
                () => initMemoryBoard(8),
                1500
              );
            }
          } else {
            runtime.memLock = true;
            const flipMs = runtime.difficulty === 'hard' ? 450 : 550;
            sleepMs(flipMs, runtime.runId).then(() => { a.card.open = false; b.card.open = false; runtime.memOpen = []; runtime.memLock = false; });
          }
        }
        return;
      }
    }
  }
  function peekMemoryHint() {
    if (runtime.memLock || runtime.levelAdvancing) return;
    const unmatched = runtime.memCards.map((c, idx) => ({ c, idx })).filter(x => !x.c.matched && !x.c.open);
    if (unmatched.length < 2) return;
    const targetId = unmatched[0].c.animal.id;
    runtime.memPeekIds = new Set(unmatched.filter(x => x.c.animal.id === targetId).slice(0, 2).map(x => x.idx));
    sfx.play('spark');
    sleepMs(800, runtime.runId).then(() => { runtime.memPeekIds = new Set(); });
  }

  /* --- Play 3: Rhythm Rainbow Piano (Advances ONLY when the VERY LAST note of the song is played!) --- */
  function pressPianoKey(keyIdx, isDemo = false) {
    if (keyIdx < 0 || keyIdx > 7) return;
    sfx.play('piano', keyIdx);
    runtime.pianoKeyFlash[keyIdx] = 1;
    const kx = -210 + (keyIdx + 0.5) * 60;
    runtime.pianoNotesFX.push({ x: kx, y: -10, color: PIANO_KEYS[keyIdx].color, text: ['🎵', '🎶', '✨'][keyIdx % 3], life: 1 });
    if (isDemo || runtime.levelAdvancing) return;

    const song = PIANO_SONGS[runtime.pianoSongIdx];
    const target = song.notes[runtime.pianoStepIdx];
    if (keyIdx === target) {
      const basePts = isPos(projectStates.piano.notePoints) ? Math.max(1, Number(projectStates.piano.notePoints)) : 1;
      const fast = (performance.now() - runtime.pianoNoteShownAt) <= 1250;
      const pts = fast ? basePts * 2 : basePts;
      spawnParticles(kx, -20, fast ? 'gold' : 'sparkle', fast ? 16 : 10);
      runtime.pianoStepIdx += 1;
      runtime.pianoNoteShownAt = performance.now();
      addPoints(pts, kx, 10, fast ? '⚡ 完美!' : '🎵', fast);
      if (runtime.pianoStepIdx >= song.notes.length) {
        addPoints(3, 0, 70, `🎉 ${song.name}弹完!`, true);
        completeCurrentLevel(
          `🎉 ${song.name} 完整弹完！`,
          '马上切换下一关新儿歌！',
          () => {
            runtime.pianoSongIdx = (runtime.pianoSongIdx + 1) % PIANO_SONGS.length;
            runtime.pianoStepIdx = 0; runtime.pianoNoteShownAt = performance.now();
            renderStageToolStrip();
          },
          1500
        );
      }
    } else {
      applyPenalty(kx, 10, '弹错键啦!', 1);
    }
  }
  async function playPianoDemo() {
    if (runtime.projectId !== 'piano' || runtime.pianoDemoing) return;
    runtime.pianoDemoing = true; const id = runtime.runId; const song = PIANO_SONGS[runtime.pianoSongIdx];
    for (let i = 0; i < song.notes.length; i++) {
      if (isAborted(id) || runtime.projectId !== 'piano') break;
      pressPianoKey(song.notes[i], true);
      if (!(await sleepMs(310, id))) break;
    }
    runtime.pianoDemoing = false;
  }

  /* --- Classic 7 Action Game Spawners --- */
  function spawnOneFish() {
    if (runtime.fishClones.filter(f => f.alive).length >= 14) return;
    const bad = Math.random() < obstacleChance();
    const golden = !bad && Math.random() < 0.16;
    const swift = !bad && !golden && Math.random() < 0.25;
    const pal = golden ? { body: '#FDE047', fin: '#F59E0B', stripe: '#FFFFFF' }
      : (swift ? { body: '#E2E8F0', fin: '#38BDF8', stripe: '#0284C7' } : FISH_PALETTES[Math.floor(Math.random() * FISH_PALETTES.length)]);
    runtime.fishClones.push({ alive: true, bad, golden, swift, x: -234, y: -128 + Math.random() * 106, size: swift ? 68 : (golden ? 92 : 76 + Math.random() * 28), color: pal.body, fin: pal.fin, stripe: pal.stripe, phase: Math.random() * 6.28 });
  }
  function spawnOneBalloon() {
    if (runtime.balloons.filter(b => b.alive).length >= 14) return;
    const bad = Math.random() < obstacleChance();
    let special = 'normal';
    if (bad) special = 'storm';
    else { const roll = Math.random(); special = roll < 0.12 ? 'rainbow' : (roll < 0.26 ? 'star' : 'normal'); }
    runtime.balloons.push({ alive: true, special, x: -180 + Math.random() * 360, y: -175, color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)], phase: Math.random() * 6.28 });
  }
  function spawnOneStar() {
    if (runtime.stars.filter(s => s.alive).length >= 16) return;
    const bad = Math.random() < obstacleChance();
    const golden = !bad && Math.random() < 0.16;
    const vx = bad && runtime.currentLevel >= 2 ? ((Math.random() - 0.5) * (1.8 + runtime.currentLevel * 0.6)) : 0;
    runtime.stars.push({ alive: true, bad, golden, x: -190 + Math.random() * 380, y: 170, vx, rot: Math.random() * 6.28, size: golden ? 23 : (bad ? 19 : 16 + Math.random() * 4) });
  }
  function spawnOneCarrot() {
    if (runtime.carrots.filter(c => c.alive).length >= 9) return;
    const bad = Math.random() < obstacleChance();
    const golden = !bad && Math.random() < 0.2;
    const y = bad ? (BUNNY_GROUND_Y - 2) : (golden ? (12 + Math.random() * 44) : (-72 + Math.random() * 110));
    runtime.carrots.push({ alive: true, bad, golden, x: 248, y, phase: Math.random() * 6.28 });
  }
  function spawnOneFruit() {
    if (runtime.fruits.filter(f => f.alive).length >= 15) return;
    const bad = Math.random() < obstacleChance();
    const golden = !bad && Math.random() < 0.16;
    runtime.fruits.push({ alive: true, bad, golden, x: -190 + Math.random() * 380, y: 158, kind: bad ? 'pinecone' : (golden ? 'pineapple' : FRUIT_TYPES[Math.floor(Math.random() * FRUIT_TYPES.length)]), rot: (Math.random() - 0.5) * 0.4 });
  }
  function spawnOneButterfly(fromSide = false) {
    const beesAlive = runtime.butterflies.filter(b => b.alive && b.bad).length;
    const maxBees = runtime.currentLevel >= 2 ? 3 : 2;
    const bad = beesAlive < maxBees && Math.random() < Math.max(0.26, obstacleChance());
    const golden = !bad && Math.random() < 0.16;
    const pal = golden ? { wing: '#FDE047', spot: '#F43F5E' } : BUTTERFLY_PALETTES[Math.floor(Math.random() * BUTTERFLY_PALETTES.length)];
    const dir = Math.random() < 0.5 ? 1 : -1;
    runtime.butterflies.push({ alive: true, bad, golden, x: fromSide ? (dir > 0 ? -225 : 225) : (-180 + Math.random() * 360), y: -35 + Math.random() * 145, dir, phase: Math.random() * 6.28, wing: pal.wing, spot: pal.spot });
  }
  function spawnOneMole(staySec) {
    const busy = new Set(runtime.moles.filter(m => m.alive).map(m => m.holeIdx));
    const free = []; for (let i = 0; i < MOLE_HOLES.length; i++) if (!busy.has(i)) free.push(i);
    if (!free.length) return;
    const bad = Math.random() < obstacleChance();
    const golden = !bad && Math.random() < 0.18;
    const lvScale = runtime.currentLevel === 3 ? 0.74 : (runtime.currentLevel === 2 ? 0.85 : 1.0);
    runtime.moles.push({ alive: true, bad, golden, holeIdx: free[Math.floor(Math.random() * free.length)], bornAt: performance.now(), stayMs: Math.max(480, Math.min(3500, (staySec * lvScale * 1000) / diffSpeedMult())), bonked: false });
  }

  async function startGame(resetScore = false) {
    stopGame();
    const id = ++runtime.runId;
    const pid = runtime.projectId;
    const proj = PROJECTS[pid];
    const ps = curProjState();
    proj.fillDefaults(ps);
    runtime.running = true;
    runtime.lastFrameMs = performance.now();
    runtime.pianoNoteShownAt = performance.now();
    if (resetScore) {
      runtime.score = 0; runtime.levelScore = 0; runtime.currentLevel = 1; runtime.levelAdvancing = false;
      ps.trophyShown = false; runtime.combo = 0; runtime.maxCombo = 0; runtime.elapsedSec = 0;
      runtime.mathLevelDone = 0;
    }
    runtime.fishClones = []; runtime.balloons = []; runtime.stars = [];
    runtime.fruits = []; runtime.carrots = []; runtime.butterflies = []; runtime.moles = [];
    runtime.rod = { hookY: HOOK_TOP_Y, angle: 0, casting: false };
    runtime.rocketX = 0; runtime.basketX = 0;
    runtime.bunnyY = BUNNY_GROUND_Y; runtime.bunnyVy = 0; runtime.bunnyJumpsLeft = 2;
    runtime.paintTravel = 0; runtime.paintLast = null; runtime.mandalaLast = null; runtime.mandalaTravel = 0;
    runtime.autoDrawing = false;
    if (pid === 'memory' && runtime.memCards.length === 0) initMemoryBoard();
    if (pid === 'bubble' && runtime.mathBubbles.length === 0) nextMathQuestion();
    syncDynamicUI();

    if (pid === 'fireworks') {
      (async () => { while (!isAborted(id)) { if (!(await sleepMs(3800 + Math.random() * 2400, id))) break; if (!runtime.fwMeteor) spawnWishMeteor(); } })();
    } else if (pid === 'fishing') {
      (async () => { while (!isAborted(id)) { spawnOneFish(); const sec = Math.max(0.28, Math.min(5, (Number(ps.spawnInterval) || 0.9) / levelSpeedMult())); if (!(await sleepMs(sec * (0.85 + Math.random() * 0.3) * 1000, id))) break; } })();
    } else if (pid === 'balloon') {
      (async () => { while (!isAborted(id)) { spawnOneBalloon(); const sec = Math.max(0.24, Math.min(4, (Number(ps.spawnInterval) || 0.72) / levelSpeedMult())); if (!(await sleepMs(sec * (0.85 + Math.random() * 0.3) * 1000, id))) break; } })();
    } else if (pid === 'rocket') {
      (async () => { while (!isAborted(id)) { spawnOneStar(); const sec = Math.max(0.24, Math.min(4, (Number(ps.spawnInterval) || 0.68) / levelSpeedMult())); if (!(await sleepMs(sec * (0.85 + Math.random() * 0.3) * 1000, id))) break; } })();
    } else if (pid === 'bunny') {
      (async () => { while (!isAborted(id)) { spawnOneCarrot(); const sec = (0.95 + Math.random() * 0.45) / levelSpeedMult(); if (!(await sleepMs(sec * 1000, id))) break; } })();
    } else if (pid === 'orchard') {
      (async () => { while (!isAborted(id)) { spawnOneFruit(); const sec = Math.max(0.24, Math.min(4, (Number(ps.spawnInterval) || 0.72) / levelSpeedMult())); if (!(await sleepMs(sec * (0.85 + Math.random() * 0.3) * 1000, id))) break; } })();
    } else if (pid === 'butterfly') {
      const n = Math.max(4, Math.min(12, Math.round(Number(ps.butterflyCount) || 7)));
      for (let i = 0; i < n; i++) spawnOneButterfly(false);
    } else if (pid === 'mole') {
      (async () => { while (!isAborted(id)) { const stay = Math.max(0.55, Math.min(3.5, Number(ps.staySec) || 1.15)); const maxSimult = runtime.currentLevel >= 2 ? 4 : 3; if (runtime.moles.filter(m => m.alive).length < maxSimult) spawnOneMole(stay); if (!(await sleepMs(Math.max(320, (stay * 440) / levelSpeedMult()), id))) break; } })();
    }
  }

  function stopGame() {
    runtime.runId++; runtime.running = false; runtime.levelAdvancing = false;
    runtime.rod.casting = false; runtime.rod.hookY = HOOK_TOP_Y; runtime.rod.angle = 0;
    runtime.moveLeft = false; runtime.moveRight = false; runtime.pointerTargetX = null; runtime.isDraggingStage = false;
    runtime.isPainting = false; runtime.autoDrawing = false; runtime.pianoDemoing = false;
    syncDynamicUI();
  }

  async function castFishingRod(allowEvenIdle = false) {
    if (runtime.projectId !== 'fishing') return;
    const ps = projectStates.fishing;
    if ((!runtime.running && !allowEvenIdle) || runtime.rod.casting) return;
    const id = runtime.runId; runtime.rod.casting = true;
    sfx.play('splash'); spawnParticles(HOOK_X, 14, 'splash', 12);
    const dSpd = Math.max(3, Math.min(30, Number(ps.dropSpeed) || 13));
    if (!(await animateOver(((HOOK_TOP_Y - HOOK_BOTTOM_Y) / dSpd) * 28, id, (t) => { runtime.rod.hookY = HOOK_TOP_Y + (HOOK_BOTTOM_Y - HOOK_TOP_Y) * t; }))) return;
    sfx.play('reel');
    const rSpd = Math.max(3, Math.min(30, Number(ps.reelSpeed) || 10));
    if (!(await animateOver(((HOOK_TOP_Y - HOOK_BOTTOM_Y) / rSpd) * 28, id, (t) => { runtime.rod.hookY = HOOK_BOTTOM_Y + (HOOK_TOP_Y - HOOK_BOTTOM_Y) * t; }))) return;
    runtime.rod.hookY = HOOK_TOP_Y;
    const deg = Math.max(2, Math.min(40, Number(ps.wiggleDeg) || 10));
    await animateOver(300, id, (t) => { runtime.rod.angle = Math.sin(t * Math.PI * 3) * deg; });
    runtime.rod.angle = 0; runtime.rod.casting = false;
  }

  function jumpBunny(allowEvenIdle = false) {
    if (runtime.projectId !== 'bunny') return;
    const ps = projectStates.bunny;
    if (!runtime.running && !allowEvenIdle) return;
    if (runtime.bunnyJumpsLeft > 0) {
      const h = Math.max(8, Math.min(24, Number(ps.jumpHeight) || 14));
      runtime.bunnyVy = h * (runtime.bunnyJumpsLeft === 2 ? 0.74 : 0.68);
      runtime.bunnyJumpsLeft -= 1;
      sfx.play('jump'); spawnParticles(BUNNY_X, runtime.bunnyY - 12, 'sparkle', 10);
    }
  }

  function handleBalloonPointerDown(lx, ly) {
    const ps = projectStates.balloon;
    const r = Math.max(18, Math.min(54, Number(ps.balloonSize) || 28));
    const basePts = isPos(ps.popPoints) ? Math.max(1, Number(ps.popPoints)) : 1;
    const t = performance.now() / 1000, sway = 14 + runtime.currentLevel * 8;
    for (let i = runtime.balloons.length - 1; i >= 0; i--) {
      const b = runtime.balloons[i]; if (!b.alive) continue;
      const bx = b.x + Math.sin(t * (2.6 + runtime.currentLevel * 0.5) + b.phase) * sway;
      if (Math.hypot(bx - lx, b.y - ly) <= r * 1.4) {
        b.alive = false;
        if (b.special === 'storm') { applyPenalty(bx, b.y, '⛈️ 雷云电击!', 2); return; }
        const mult = b.special !== 'normal' ? 2 : 1;
        sfx.play(b.special !== 'normal' ? 'golden' : 'balloon');
        spawnParticles(bx, b.y, b.special !== 'normal' ? 'gold' : 'confetti', 22);
        addPoints(basePts * mult, bx, b.y, b.special === 'rainbow' ? '🌈' : (b.special === 'star' ? '⭐' : '🎈'), b.special !== 'normal');
        if (b.special === 'rainbow') {
          for (const other of runtime.balloons) {
            if (other.alive && other.special !== 'storm' && Math.hypot(other.x - b.x, other.y - b.y) <= 125) {
              other.alive = false; spawnParticles(other.x, other.y, 'confetti', 14);
              addPoints(basePts, other.x, other.y, '🎈');
            }
          }
        }
        return;
      }
    }
  }

  function handleButterflyPointerDown(lx, ly) {
    const ps = projectStates.butterfly;
    const r = Math.max(18, Math.min(44, Number(ps.butterflySize) || 25));
    const basePts = isPos(ps.catchPoints) ? Math.max(1, Number(ps.catchPoints)) : 1;
    for (let i = runtime.butterflies.length - 1; i >= 0; i--) {
      const bf = runtime.butterflies[i]; if (!bf.alive) continue;
      if (Math.hypot(bf.x - lx, bf.y - ly) <= r * 1.55) {
        bf.alive = false;
        if (bf.bad) { applyPenalty(bf.x, bf.y, '🐝 别碰小蜜蜂!', 2); return; }
        const pts = bf.golden ? basePts * 3 : basePts;
        sfx.play(bf.golden ? 'golden' : 'catch');
        spawnParticles(bf.x, bf.y, bf.golden ? 'gold' : 'sparkle', 20);
        addPoints(pts, bf.x, bf.y, bf.golden ? '👑' : '🦋', bf.golden);
        sleepMs(450, runtime.runId).then((ok) => { if (ok && runtime.projectId === 'butterfly' && runtime.running) spawnOneButterfly(true); });
        return;
      }
    }
  }

  function handleMolePointerDown(lx, ly) {
    const ps = projectStates.mole;
    const basePts = isPos(ps.molePoints) ? Math.max(1, Number(ps.molePoints)) : 1;
    for (let i = runtime.moles.length - 1; i >= 0; i--) {
      const m = runtime.moles[i]; if (!m.alive || m.bonked) continue;
      const hole = MOLE_HOLES[m.holeIdx];
      if (Math.hypot(hole.x - lx, (hole.y + 18) - ly) <= 44) {
        m.bonked = true; m.alive = false;
        if (m.bad) { applyPenalty(hole.x, hole.y + 20, '🦔 好扎手!', 2); return; }
        const pts = m.golden ? basePts * 3 : basePts;
        sfx.play(m.golden ? 'golden' : 'bonk');
        spawnParticles(hole.x, hole.y + 20, m.golden ? 'gold' : 'sparkle', 18);
        addPoints(pts, hole.x, hole.y + 20, m.golden ? '👑' : '🐹', m.golden);
        return;
      }
    }
  }

  /* =========================================================
     10. Cross-Browser 60fps Canvas Renderer (ZERO ctx.roundRect!)
     ========================================================= */
  function traceRoundRect(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.moveTo(x + rad, y); c.arcTo(x + w, y, x + w, y + h, rad); c.arcTo(x + w, y + h, x, y + h, rad); c.arcTo(x, y + h, x, y, rad); c.arcTo(x, y, x + w, y, rad); c.closePath();
  }
  const toCanvas = (lx, ly) => ({ x: ((lx + STAGE_W / 2) / STAGE_W) * dom.canvas.width, y: ((STAGE_H / 2 - ly) / STAGE_H) * dom.canvas.height });
  function pointerToLogical(e) {
    const rect = dom.canvas.getBoundingClientRect();
    return { lx: ((e.clientX - rect.left) / Math.max(1, rect.width)) * STAGE_W - STAGE_W / 2, ly: STAGE_H / 2 - ((e.clientY - rect.top) / Math.max(1, rect.height)) * STAGE_H };
  }
  function drawCloud(x, y, sc) { ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.arc(x, y, 16 * sc, 0, Math.PI * 2); ctx.arc(x + 18 * sc, y - 5 * sc, 21 * sc, 0, Math.PI * 2); ctx.arc(x + 38 * sc, y, 15 * sc, 0, Math.PI * 2); ctx.fill(); }
  function drawFiveStar(cx, cy, r, fill, stroke, rot = 0) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = fill; if (stroke) ctx.strokeStyle = stroke;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const rad = i % 2 === 0 ? r : r * 0.46; const ang = (Math.PI * i) / 5 - Math.PI / 2; const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad; if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.closePath(); ctx.fill(); if (stroke) ctx.stroke(); ctx.restore();
  }
  function drawHeartShape(cx, cy, r, fill, stroke) {
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = fill; if (stroke) ctx.strokeStyle = stroke;
    ctx.beginPath(); ctx.moveTo(0, r * 0.8);
    ctx.bezierCurveTo(-r * 1.15, r * 0.1, -r * 0.95, -r * 0.9, 0, -r * 0.3);
    ctx.bezierCurveTo(r * 0.95, -r * 0.9, r * 1.15, r * 0.1, 0, r * 0.8);
    ctx.closePath(); ctx.fill(); if (stroke) ctx.stroke(); ctx.restore();
  }
  function drawMiniCrown(cx, cy, r) {
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = Math.max(1.5, r * 0.15);
    ctx.beginPath(); ctx.moveTo(-r * 0.85, r * 0.5); ctx.lineTo(-r * 0.95, -r * 0.4); ctx.lineTo(-r * 0.35, 0); ctx.lineTo(0, -r * 0.72); ctx.lineTo(r * 0.35, 0); ctx.lineTo(r * 0.95, -r * 0.4); ctx.lineTo(r * 0.85, r * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  /* --- Art 1: Rainbow Painter --- */
  function drawPainterScene(w, h, t, exporting=false) {
    ctx.fillStyle = '#fffefb'; ctx.fillRect(0, 0, w, h);
    if (!exporting) {
      ctx.fillStyle = '#d7dfeb';
      for (let x=16; x<w; x+=32) for (let y=16; y<h; y+=32) {
        ctx.beginPath(); ctx.arc(x,y,1.5,0,Math.PI*2); ctx.fill();
      }
    }
    const sc = w / STAGE_W;
    for (const d of runtime.paintDots) {
      const c = toCanvas(d.x, d.y), r = d.r * sc;
      if (d.shape === 'star') drawFiveStar(c.x, c.y, r * 1.15, d.color, null, 0);
      else if (d.shape === 'heart') drawHeartShape(c.x, c.y, r * 1.05, d.color, null);
      else if (d.shape === 'flower') {
        ctx.fillStyle = d.color;
        for (let i = 0; i < 5; i++) { const a = (Math.PI * 2 * i) / 5; ctx.beginPath(); ctx.arc(c.x + Math.cos(a) * r * 0.65, c.y + Math.sin(a) * r * 0.65, r * 0.5, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(c.x, c.y, r * 0.4, 0, Math.PI * 2); ctx.fill();
      } else if (d.shape === 'ice') {
        ctx.fillStyle = d.color; ctx.beginPath(); ctx.arc(c.x, c.y, r * 0.88, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(c.x - r * 0.25, c.y - r * 0.25, r * 0.28, 0, Math.PI * 2); ctx.fill();
      } else { ctx.fillStyle = d.color; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  /* --- Art 2: Coloring Book --- */
  function drawColoringScene(w, h) {
    ctx.fillStyle = '#FFFDF7'; ctx.fillRect(0, 0, w, h);
    const sc = w / STAGE_W;
    ctx.strokeStyle = '#BAE6FD'; ctx.lineWidth = 8 * sc; ctx.strokeRect(8 * sc, 8 * sc, w - 16 * sc, h - 16 * sc);
    const page = COLORING_PAGES[runtime.colorPageIdx], fills = runtime.colorFills[runtime.colorPageIdx];
    for (const reg of page.regions) {
      const col = fills[reg.id] || reg.def;
      ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3.2 * sc; ctx.lineJoin = 'round'; ctx.beginPath();
      if (reg.kind === 'circle') { const c = toCanvas(reg.x, reg.y); ctx.arc(c.x, c.y, reg.r * sc, 0, Math.PI * 2); }
      else if (reg.kind === 'ellipse') { const c = toCanvas(reg.x, reg.y); ctx.ellipse(c.x, c.y, reg.rx * sc, reg.ry * sc, 0, 0, Math.PI * 2); }
      else if (reg.kind === 'rect') { const tl = toCanvas(reg.x, reg.y + reg.h); traceRoundRect(ctx, tl.x, tl.y, reg.w * sc, reg.h * sc, 8 * sc); }
      else if (reg.kind === 'tri') { reg.pts.forEach(([px, py], i) => { const c = toCanvas(px, py); if (i === 0) ctx.moveTo(c.x, c.y); else ctx.lineTo(c.x, c.y); }); ctx.closePath(); }
      ctx.fill(); ctx.stroke(); ctx.restore();
    }
    if (runtime.colorPageIdx === 0) {
      const hc = toCanvas(0, 66);
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.6 * sc;
      ctx.beginPath(); ctx.moveTo(hc.x - 8 * sc, hc.y - 20 * sc); ctx.quadraticCurveTo(hc.x - 24 * sc, hc.y - 44 * sc, hc.x - 32 * sc, hc.y - 38 * sc); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hc.x + 8 * sc, hc.y - 20 * sc); ctx.quadraticCurveTo(hc.x + 24 * sc, hc.y - 44 * sc, hc.x + 32 * sc, hc.y - 38 * sc); ctx.stroke();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(hc.x - 8 * sc, hc.y - 3 * sc, 3 * sc, 0, Math.PI * 2); ctx.arc(hc.x + 8 * sc, hc.y - 3 * sc, 3 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(hc.x, hc.y + 4 * sc, 6 * sc, 0.2, Math.PI - 0.2); ctx.stroke();
    } else if (runtime.colorPageIdx === 3) {
      const hc = toCanvas(112, 72);
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(hc.x, hc.y, 4 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2.4 * sc; ctx.beginPath(); ctx.arc(hc.x + 4 * sc, hc.y + 10 * sc, 10 * sc, 0.2, Math.PI * 0.85); ctx.stroke();
    }
  }

  /* --- Art 3: Cake Decorator --- */
  function drawCakeScene(w, h, t, exporting = false) {
    const sc = w / STAGE_W;
    const bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#FFF1F2'); bg.addColorStop(0.7, '#FFE4E6'); bg.addColorStop(1, '#FDE68A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    if (!exporting) {
      const order = CAKE_ORDERS[runtime.cakeOrderIdx % CAKE_ORDERS.length];
      const flMatch = runtime.cakeFlavorIdx === order.flavorIdx;
      const reqText = order.req.map(r => `${r.icon}${Math.min(r.need, runtime.cakeOrderProgress[r.id] || 0)}/${r.need}`).join(' ');
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.strokeStyle = flMatch ? '#22C55E' : '#F472B6'; ctx.lineWidth = 2.4 * sc;
      ctx.beginPath(); traceRoundRect(ctx, 12 * sc, 12 * sc, 266 * sc, 44 * sc, 12 * sc); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flMatch ? '#15803D' : '#BE185D'; ctx.font = `900 ${Math.round(11.5 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'left'; ctx.fillText(`📋 ${order.title} · 需${CAKE_FLAVORS[order.flavorIdx].name}底${flMatch ? '✓' : '（请换口味）'}`, 20 * sc, 27 * sc);
      ctx.fillStyle = '#0F172A'; ctx.font = `900 ${Math.round(12.5 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.fillText(`${reqText}  (+6分)`, 20 * sc, 45 * sc); ctx.restore();
    }

    ctx.fillStyle = '#FCD34D'; ctx.fillRect(0, h * 0.78, w, h * 0.22);
    ctx.fillStyle = '#F59E0B'; ctx.fillRect(0, h * 0.78, w, 5 * sc);

    const plateC = toCanvas(0, -104);
    ctx.fillStyle = '#E2E8F0'; ctx.fillRect(plateC.x - 24 * sc, plateC.y + 6 * sc, 48 * sc, 28 * sc);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2.6 * sc;
    ctx.beginPath(); ctx.ellipse(plateC.x, plateC.y, 162 * sc, 22 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    const fl = CAKE_FLAVORS[runtime.cakeFlavorIdx];
    const drawTier = (lx, ly, tw, th) => {
      const tl = toCanvas(lx - tw / 2, ly + th);
      ctx.fillStyle = fl.base; ctx.strokeStyle = fl.stroke; ctx.lineWidth = 3 * sc;
      ctx.beginPath(); traceRoundRect(ctx, tl.x, tl.y, tw * sc, th * sc, 16 * sc); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fl.drip; ctx.beginPath();
      const bumps = Math.round(tw / 34); ctx.moveTo(tl.x + 2 * sc, tl.y + 10 * sc);
      for (let i = 0; i < bumps; i++) ctx.arc(tl.x + (i + 0.5) * ((tw * sc) / bumps), tl.y + 16 * sc, (tw * sc) / (bumps * 2), 0, Math.PI);
      ctx.lineTo(tl.x + tw * sc - 2 * sc, tl.y + 2 * sc); ctx.lineTo(tl.x + 2 * sc, tl.y + 2 * sc); ctx.closePath(); ctx.fill();
    };
    drawTier(0, -102, 260, 86); drawTier(0, -18, 178, 76);

    const now = performance.now();
    for (const it of runtime.cakeItems) {
      const c = toCanvas(it.x, it.y);
      const age = Math.min(1, (now - it.born) / 220), b = age < 1 ? (0.4 + 0.72 * Math.sin(age * Math.PI * 0.75)) : 1, r = it.size * sc * 0.55 * b;
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(it.tilt || 0);
      if (it.kind === 'strawberry') {
        ctx.fillStyle = '#F43F5E'; ctx.strokeStyle = '#BE123C'; ctx.lineWidth = 2 * sc;
        ctx.beginPath(); ctx.moveTo(-r * 0.85, -r * 0.4); ctx.quadraticCurveTo(0, -r * 0.95, r * 0.85, -r * 0.4); ctx.quadraticCurveTo(r * 0.9, r * 0.65, 0, r * 1.1); ctx.quadraticCurveTo(-r * 0.9, r * 0.65, -r * 0.85, -r * 0.4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(-r * 0.25, 0, 1.8 * sc, 0, Math.PI * 2); ctx.arc(r * 0.25, r * 0.1, 1.8 * sc, 0, Math.PI * 2); ctx.arc(0, r * 0.45, 1.8 * sc, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.ellipse(0, -r * 0.65, r * 0.65, r * 0.26, 0, 0, Math.PI * 2); ctx.fill();
      } else if (it.kind === 'cherry') {
        ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2.4 * sc; ctx.beginPath(); ctx.moveTo(0, -r * 0.3); ctx.quadraticCurveTo(r * 0.3, -r * 1.1, r * 0.7, -r * 1.2); ctx.stroke();
        ctx.fillStyle = '#E11D48'; ctx.strokeStyle = '#9F1239'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.arc(0, r * 0.15, r * 0.72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(-r * 0.22, -r * 0.05, r * 0.2, 0, Math.PI * 2); ctx.fill();
      } else if (it.kind === 'candle') {
        ctx.fillStyle = '#38BDF8'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2 * sc;
        ctx.beginPath(); traceRoundRect(ctx, -r * 0.35, -r * 1.1, r * 0.7, r * 1.8, 4 * sc); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-r * 0.32, -r * 0.5, r * 0.64, r * 0.24); ctx.fillRect(-r * 0.32, r * 0.1, r * 0.64, r * 0.24);
        if (runtime.cakeCandlesLit) {
          const flk = Math.sin(t * 18 + it.x) * 2 * sc;
          ctx.fillStyle = '#F97316'; ctx.beginPath(); ctx.ellipse(flk * 0.4, -r * 1.52, r * 0.34, r * 0.52, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.ellipse(flk * 0.2, -r * 1.44, r * 0.18, r * 0.3, 0, 0, Math.PI * 2); ctx.fill();
        }
      } else if (it.kind === 'sprinkle') {
        ctx.fillStyle = it.color || '#F43F5E'; ctx.beginPath(); traceRoundRect(ctx, -r * 0.7, -r * 0.32, r * 1.4, r * 0.64, r * 0.32); ctx.fill();
      } else if (it.kind === 'bow') {
        ctx.fillStyle = '#F472B6'; ctx.strokeStyle = '#BE185D'; ctx.lineWidth = 2 * sc;
        ctx.beginPath(); ctx.ellipse(-r * 0.55, 0, r * 0.55, r * 0.4, -0.2, 0, Math.PI * 2); ctx.ellipse(r * 0.55, 0, r * 0.55, r * 0.4, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else drawFiveStar(0, 0, r * 0.95, '#FACC15', '#B45309', 0);
      ctx.restore();
    }
  }

  /* --- Art 4: Pixel Art Board --- */
  function drawPixelScene(w, h, exporting = false) {
    ctx.fillStyle = '#F1F5F9'; ctx.fillRect(0, 0, w, h);
    const sc = w / STAGE_W, boardW = PIXEL_COLS * PIXEL_CELL, boardH = PIXEL_ROWS * PIXEL_CELL;
    const x0 = -boardW / 2, yTop = boardH / 2 - 4, tpl = PIXEL_TEMPLATES[runtime.pixelTplIdx], guideMap = {};
    if (runtime.pixelShowGuide && !exporting) for (const [c, r, col] of tpl.cells) guideMap[`${c},${r}`] = col;

    const fr = toCanvas(x0 - 8, yTop + 8);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 3 * sc;
    ctx.beginPath(); traceRoundRect(ctx, fr.x, fr.y, (boardW + 16) * sc, (boardH + 16) * sc, 16 * sc); ctx.fill(); ctx.stroke();

    for (let r = 0; r < PIXEL_ROWS; r++) {
      for (let c = 0; c < PIXEL_COLS; c++) {
        const key = `${c},${r}`, tl = toCanvas(x0 + c * PIXEL_CELL + 2, yTop - r * PIXEL_CELL - 2), sz = (PIXEL_CELL - 4) * sc;
        const filled = runtime.pixelGrid[key], guide = guideMap[key];
        const wrongColor = !exporting && filled && guide && filled !== guide;
        ctx.fillStyle = filled || '#F8FAFC';
        ctx.strokeStyle = wrongColor ? '#EF4444' : (filled ? 'rgba(15,23,42,0.14)' : '#E2E8F0');
        ctx.lineWidth = (wrongColor ? 2.4 : 1.6) * sc;
        ctx.beginPath(); traceRoundRect(ctx, tl.x, tl.y, sz, sz, 7 * sc); ctx.fill(); ctx.stroke();
        if (filled) { ctx.fillStyle = 'rgba(255,255,255,0.34)'; ctx.beginPath(); ctx.arc(tl.x + sz / 2, tl.y + sz / 2, sz * 0.25, 0, Math.PI * 2); ctx.fill(); }
        else if (guide) { ctx.save(); ctx.globalAlpha = 0.44; ctx.fillStyle = guide; ctx.beginPath(); ctx.arc(tl.x + sz / 2, tl.y + sz / 2, sz * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      }
    }
  }

  /* --- Art 5: Night Sky Fireworks --- */
  function drawFireworksScene(w, h, t, exporting = false) {
    const bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#070B1E'); bg.addColorStop(0.65, '#171C42'); bg.addColorStop(1, '#271D4E');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const sc = w / STAGE_W;
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 89 + 23) % 100) / 100 * w, sy = ((i * 53 + 11) % 72) / 100 * h;
      ctx.fillStyle = `rgba(255,255,255,${(0.35 + 0.55 * Math.abs(Math.sin(t * 2.3 + i))).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(sx, sy, i % 4 === 0 ? 2.2 : 1.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(w * 0.12, h * 0.16, 24 * sc, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0D1330'; ctx.beginPath(); ctx.arc(w * 0.135, h * 0.145, 20 * sc, 0, Math.PI * 2); ctx.fill();

    if (runtime.running && !exporting) {
      runtime.fwCloud.x += runtime.fwCloud.dir * 1.1 * levelSpeedMult();
      if (runtime.fwCloud.x > 180) runtime.fwCloud.dir = -1;
      if (runtime.fwCloud.x < -180) runtime.fwCloud.dir = 1;
    }
    if (!exporting) {
      const cc = toCanvas(runtime.fwCloud.x, runtime.fwCloud.y);
      ctx.save(); ctx.fillStyle = '#334155'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2 * sc;
      ctx.beginPath(); ctx.arc(cc.x - 16 * sc, cc.y + 4 * sc, 16 * sc, 0, Math.PI * 2); ctx.arc(cc.x, cc.y - 4 * sc, 20 * sc, 0, Math.PI * 2); ctx.arc(cc.x + 18 * sc, cc.y + 4 * sc, 15 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.moveTo(cc.x + 2 * sc, cc.y - 4 * sc); ctx.lineTo(cc.x - 6 * sc, cc.y + 8 * sc); ctx.lineTo(cc.x + 1 * sc, cc.y + 8 * sc); ctx.lineTo(cc.x - 4 * sc, cc.y + 18 * sc); ctx.lineTo(cc.x + 8 * sc, cc.y + 4 * sc); ctx.lineTo(cc.x + 1 * sc, cc.y + 4 * sc); ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    if (runtime.fwMeteor) {
      const m = runtime.fwMeteor;
      if (!exporting) {
        m.trail.push({ x: m.x, y: m.y }); if (m.trail.length > 14) m.trail.shift();
        m.x += m.vx; m.y += m.vy;
      }
      if (!exporting && Math.abs(m.x) > 265) runtime.fwMeteor = null;
      else {
        ctx.save(); ctx.strokeStyle = 'rgba(253, 224, 71, 0.8)'; ctx.lineWidth = 4 * sc; ctx.lineCap = 'round';
        ctx.beginPath(); m.trail.forEach((pt, idx) => { const p = toCanvas(pt.x, pt.y); if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }); ctx.stroke();
        const mc = toCanvas(m.x, m.y);
        drawFiveStar(mc.x, mc.y, 14 * sc, '#FEF08A', '#F59E0B', t * 5);
        if (!exporting) {
          ctx.fillStyle = '#FEF08A'; ctx.font = `900 ${Math.round(11 * sc)}px -apple-system, sans-serif`; ctx.textAlign = 'center';
          ctx.fillText('点我+4!', mc.x, mc.y - 18 * sc);
        }
        ctx.restore();
      }
    }

    for (const g of runtime.fwGlows) { const c = toCanvas(g.x, g.y); ctx.save(); ctx.globalAlpha = g.alpha * 0.25; ctx.fillStyle = g.color; ctx.beginPath(); ctx.arc(c.x, c.y, g.r * sc, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    for (let i = runtime.fireworks.length - 1; i >= 0; i--) {
      const fw = runtime.fireworks[i];
      if (!exporting) {
        fw.life -= 0.013;
        if (fw.life <= 0) { runtime.fireworks.splice(i, 1); continue; }
      }
      for (const r of fw.rays) {
        if (!exporting) {
          r.trail.push({ x: r.x, y: r.y }); if (r.trail.length > 7) r.trail.shift();
          r.x += r.vx; r.y += r.vy; r.vx *= 0.965; r.vy = r.vy * 0.965 - 0.05;
        }
        ctx.save(); ctx.globalAlpha = Math.max(0, fw.life); ctx.strokeStyle = r.color; ctx.lineWidth = 3 * sc; ctx.lineCap = 'round';
        if (r.trail.length > 1) { ctx.beginPath(); r.trail.forEach((pt, idx) => { const p = toCanvas(pt.x, pt.y); if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }); ctx.stroke(); }
        const head = toCanvas(r.x, r.y); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(head.x, head.y, 2.8 * sc, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    }
    ctx.fillStyle = '#0F172A';
    [[0, 68, 70], [64, 96, 62], [122, 54, 72], [190, 88, 66], [250, 60, 84], [330, 102, 70], [396, 74, 90]].forEach(([bx, bh, bw]) => {
      const x = (bx / 480) * w, y = h - bh * sc * 0.72, rw = (bw / 480) * w, rh = bh * sc * 0.72;
      ctx.fillRect(x, y, rw, rh); ctx.fillStyle = '#FDE047';
      for (let wy = y + 12; wy < h - 14; wy += 18) for (let wx = x + 10; wx < x + rw - 14; wx += 16) ctx.fillRect(wx, wy, 7, 9);
      ctx.fillStyle = '#0F172A';
    });
  }

  /* --- Art 6: Kaleidoscope Mandala --- */
  function drawMandalaScene(w, h, t, exporting = false) {
    const bg = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.56);
    bg.addColorStop(0, '#312E81'); bg.addColorStop(0.6, '#1E1B4B'); bg.addColorStop(1, '#0F172A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const sc = w / STAGE_W, cx = w / 2, cy = h / 2, slices = Math.max(3, Math.min(16, Math.round(Number(projectStates.mandala.mirrorCount) || 8)));
    if (!exporting) {
      ctx.save(); ctx.strokeStyle = 'rgba(165, 180, 252, 0.2)'; ctx.lineWidth = 1.5;
      for (let i = 0; i < slices; i++) { const a = (Math.PI * 2 * i) / slices; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * w * 0.45, cy + Math.sin(a) * w * 0.45); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(cx, cy, h * 0.43, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    ctx.save(); ctx.translate(cx, cy); ctx.lineCap = 'round';
    for (const st of runtime.mandalaStrokes) {
      const px1 = st.x1 * sc, py1 = -st.y1 * sc, px2 = st.x2 * sc, py2 = -st.y2 * sc;
      ctx.strokeStyle = st.color; ctx.lineWidth = st.width * sc * 0.8;
      for (let i = 0; i < st.mirrors; i++) { const a = (Math.PI * 2 * i) / st.mirrors; ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(px1, py1); ctx.lineTo(px2, py2); ctx.stroke(); ctx.scale(1, -1); ctx.beginPath(); ctx.moveTo(px1, py1); ctx.lineTo(px2, py2); ctx.stroke(); ctx.restore(); }
    }
    ctx.restore();
    drawFiveStar(cx, cy, 8 * sc, '#FDE047', '#F59E0B', t);
  }

  /* --- Art 7: Sticker Stamps --- */
  function drawStampVector(kind, cx, cy, r, tilt, hue) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
    if (kind === 'flower') {
      ctx.fillStyle = `hsl(${(hue % 360)}, 90%, 72%)`; ctx.strokeStyle = 'rgba(15,23,42,0.15)'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) { const a = (Math.PI * 2 * i) / 6; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.44, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'star') { ctx.lineWidth = 2.4; drawFiveStar(0, 0, r, '#FDE047', '#F59E0B', 0); }
    else if (kind === 'heart') { ctx.lineWidth = 2.2; drawHeartShape(0, 0, r, '#FB7185', '#E11D48'); }
    else if (kind === 'crown') { drawMiniCrown(0, 0, r); ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.arc(0, r * 0.18, r * 0.18, 0, Math.PI * 2); ctx.fill(); }
    else { ['#F87171', '#FBBF24', '#4ADE80', '#38BDF8', '#C084FC'].forEach((col, i) => { ctx.strokeStyle = col; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, r * 0.32, r * (0.94 - i * 0.15), Math.PI, 0); ctx.stroke(); }); }
    ctx.restore();
  }
  function drawStampsScene(w, h, t, exporting = false) {
    drawMeadowBackdrop(w, h, t);
    const sc = w / STAGE_W, now = performance.now();
    if (!exporting) {
      const qObj = STAMP_OPTIONS.find(o => o.id === runtime.stampQuestKind) || STAMP_OPTIONS[0];
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.4 * sc;
      ctx.beginPath(); traceRoundRect(ctx, 12 * sc, 12 * sc, 218 * sc, 36 * sc, 12 * sc); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0369A1'; ctx.font = `900 ${Math.round(13 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(`✨ 任务：贴 ${qObj.label} ${runtime.stampQuestDone}/${runtime.stampQuestNeed} (+5)`, 20 * sc, 30 * sc); ctx.restore();
    }
    for (const st of runtime.stamps) {
      const c = toCanvas(st.x, st.y), age = Math.min(1, (now - st.born) / 220), bounce = age < 1 ? (0.4 + 0.75 * Math.sin(age * Math.PI * 0.72)) : 1;
      drawStampVector(st.kind, c.x, c.y, st.size * sc * bounce, st.tilt, st.hue);
    }
  }

  /* --- Art 8: Connect-the-Dots --- */
  function drawDotsScene(w, h, t, exporting = false) {
    ctx.fillStyle = '#FFFDF5'; ctx.fillRect(0, 0, w, h);
    const sc = w / STAGE_W;
    ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 10 * sc; ctx.strokeRect(8 * sc, 8 * sc, w - 16 * sc, h - 16 * sc);
    const pic = DOT_PICTURES[runtime.dotPicIdx % DOT_PICTURES.length], pts = pic.pts;
    const lw = Math.max(4, Math.min(20, Number(projectStates.dots.lineWidth) || 10)) * sc;

    if (!exporting) {
      ctx.save(); ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2 * sc;
      ctx.beginPath(); traceRoundRect(ctx, 18 * sc, 16 * sc, 182 * sc, 34 * sc, 12 * sc); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B45309'; ctx.font = `800 ${Math.round(13 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(runtime.dotCompleted ? `🎨 ${pic.name}` : (runtime.currentLevel >= 2 ? `🔍 无虚线 · 找数字 ${runtime.dotNextIdx + 1}` : `❓ 连线中 · 找数字 ${runtime.dotNextIdx + 1}`), 109 * sc, 33 * sc); ctx.restore();
    }

    if (runtime.currentLevel === 1 && !exporting) {
      ctx.save(); ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)'; ctx.lineWidth = 2.4 * sc; ctx.setLineDash([7 * sc, 7 * sc]);
      ctx.beginPath(); pts.forEach(([px, py], i) => { const c = toCanvas(px, py); if (i === 0) ctx.moveTo(c.x, c.y); else ctx.lineTo(c.x, c.y); }); ctx.closePath(); ctx.stroke(); ctx.restore();
    }
    if (runtime.dotCompleted) {
      ctx.save(); ctx.fillStyle = pic.fill; ctx.beginPath();
      pts.forEach(([px, py], i) => { const c = toCanvas(px, py); if (i === 0) ctx.moveTo(c.x, c.y); else ctx.lineTo(c.x, c.y); });
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    if (runtime.dotNextIdx >= 2) {
      ctx.save(); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const segs = runtime.dotCompleted ? pts.length : (runtime.dotNextIdx - 1);
      for (let i = 0; i < segs; i++) {
        const a = toCanvas(pts[i][0], pts[i][1]), b = toCanvas(pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1]);
        ctx.strokeStyle = `hsl(${(i * 42) % 360}, 88%, 56%)`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      ctx.restore();
    }
    pts.forEach(([px, py], i) => {
      const c = toCanvas(px, py), isDone = i < runtime.dotNextIdx, isNext = !runtime.dotCompleted && i === runtime.dotNextIdx;
      const showHalo = isNext && runtime.currentLevel === 1;
      if (showHalo) { ctx.fillStyle = 'rgba(250, 204, 21, 0.35)'; ctx.beginPath(); ctx.arc(c.x, c.y, (19 + Math.sin(t * 7) * 4) * sc, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = isDone ? '#22C55E' : (showHalo ? '#F59E0B' : '#FFFFFF');
      ctx.strokeStyle = isDone ? '#15803D' : (showHalo ? '#B45309' : '#475569');
      ctx.lineWidth = 2.4 * sc;
      ctx.beginPath(); ctx.arc(c.x, c.y, (showHalo ? 14 : 11.5) * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = (isDone || showHalo) ? '#FFFFFF' : '#1E293B';
      ctx.font = `900 ${Math.round(12 * sc)}px -apple-system, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), c.x, c.y + 0.5);
    });
  }

  /* --- Play 1: Grade 2-3 Arithmetic Bubbles --- */
  function drawBubbleMathScene(w, h, t) {
    drawMeadowBackdrop(w, h, t);
    const sc = w / STAGE_W;
    if (runtime.mathBubbles.length === 0) nextMathQuestion();

    const bx = w * 0.08, by = h * 0.07, bw = w * 0.58, bh = h * 0.31;
    ctx.save(); ctx.fillStyle = '#065F46'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 5 * sc;
    ctx.beginPath(); traceRoundRect(ctx, bx, by, bw, bh, 16 * sc); ctx.fill(); ctx.stroke();
    const tierLabel = ['100以内加减', '二年级乘加', '三年级乘除混合'][Math.min(2, (Number(projectStates.bubble.mathTier) || 2) - 1)];
    ctx.fillStyle = '#A7F3D0'; ctx.font = `800 ${Math.round(11.5 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
    ctx.textAlign = 'center'; ctx.fillText(`🦉 ${tierLabel} · 戳错 -1 分`, bx + bw / 2, by + bh * 0.24);
    ctx.fillStyle = '#FEF08A'; ctx.font = `900 ${Math.round(30 * sc)}px -apple-system, sans-serif`;
    ctx.textBaseline = 'middle'; ctx.fillText(runtime.mathExpr, bx + bw / 2, by + bh * 0.64);
    ctx.restore();

    const swayAmp = 14 * levelSpeedMult();
    for (const b of runtime.mathBubbles) {
      if (b.popped) continue;
      if (b.shake > 0) b.shake = Math.max(0, b.shake - 0.08);
      const sx = Math.sin(b.shake * 28) * 7;
      const bxLog = b.baseX + Math.sin(t * 1.8 + b.phase) * swayAmp + sx, byLog = b.baseY + Math.cos(t * 2.2 + b.phase) * 7;
      const c = toCanvas(bxLog, byLog), r = 31 * sc;
      ctx.save();
      if (runtime.mathHintVal === b.val) { ctx.fillStyle = 'rgba(250, 204, 21, 0.45)'; ctx.beginPath(); ctx.arc(c.x, c.y, (39 + Math.sin(t * 8) * 4) * sc, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = b.color; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.2 * sc;
      ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(c.x - r * 0.34, c.y - r * 0.34, r * 0.22, r * 0.12, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.font = `900 ${Math.round(23 * sc)}px -apple-system, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(b.val), c.x, c.y + 1 * sc);
      ctx.restore();
    }
  }

  /* --- Play 2: Animal Memory Match --- */
  function drawAnimalFace(animal, cx, cy, r) {
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = animal.ear;
    if (animal.id === 'rabbit') { ctx.beginPath(); ctx.ellipse(-r * 0.36, -r * 0.82, r * 0.2, r * 0.48, -0.1, 0, Math.PI * 2); ctx.ellipse(r * 0.36, -r * 0.82, r * 0.2, r * 0.48, 0.1, 0, Math.PI * 2); ctx.fill(); }
    else if (animal.id === 'cat' || animal.id === 'fox') { ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 0.25); ctx.lineTo(-r * 0.65, -r * 0.92); ctx.lineTo(-r * 0.15, -r * 0.6); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(r * 0.75, -r * 0.25); ctx.lineTo(r * 0.65, -r * 0.92); ctx.lineTo(r * 0.15, -r * 0.6); ctx.closePath(); ctx.fill(); }
    else if (animal.id === 'frog') { ctx.beginPath(); ctx.arc(-r * 0.46, -r * 0.56, r * 0.3, 0, Math.PI * 2); ctx.arc(r * 0.46, -r * 0.56, r * 0.3, 0, Math.PI * 2); ctx.fill(); }
    else if (animal.id !== 'chick') { ctx.beginPath(); ctx.arc(-r * 0.58, -r * 0.56, r * 0.28, 0, Math.PI * 2); ctx.arc(r * 0.58, -r * 0.56, r * 0.28, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = animal.face; ctx.strokeStyle = 'rgba(15,23,42,0.18)'; ctx.lineWidth = Math.max(1.6, r * 0.08);
    ctx.beginPath(); ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (animal.id === 'panda') { ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.ellipse(-r * 0.28, -r * 0.08, r * 0.18, r * 0.14, -0.25, 0, Math.PI * 2); ctx.ellipse(r * 0.28, -r * 0.08, r * 0.18, r * 0.14, 0.25, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = animal.id === 'panda' ? '#FFFFFF' : '#0F172A'; ctx.beginPath(); ctx.arc(-r * 0.26, -r * 0.08, r * 0.09, 0, Math.PI * 2); ctx.arc(r * 0.26, -r * 0.08, r * 0.09, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(244, 63, 94, 0.32)'; ctx.beginPath(); ctx.arc(-r * 0.42, r * 0.14, r * 0.12, 0, Math.PI * 2); ctx.arc(r * 0.42, r * 0.14, r * 0.12, 0, Math.PI * 2); ctx.fill();
    if (animal.id === 'chick') { ctx.fillStyle = '#F97316'; ctx.beginPath(); ctx.moveTo(-r * 0.16, r * 0.06); ctx.lineTo(r * 0.16, r * 0.06); ctx.lineTo(0, r * 0.28); ctx.closePath(); ctx.fill(); }
    else if (animal.id === 'pig') { ctx.fillStyle = '#F472B6'; ctx.beginPath(); ctx.ellipse(0, r * 0.14, r * 0.24, r * 0.16, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#9D174D'; ctx.beginPath(); ctx.arc(-r * 0.08, r * 0.14, r * 0.04, 0, Math.PI * 2); ctx.arc(r * 0.08, r * 0.14, r * 0.04, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(0, r * 0.1, r * 0.08, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#0F172A'; ctx.lineWidth = Math.max(1.4, r * 0.06); ctx.beginPath(); ctx.arc(0, r * 0.16, r * 0.16, 0.2, Math.PI - 0.2); ctx.stroke(); }
    ctx.restore();
  }
  function drawMemoryScene(w, h) {
    const sc = w / STAGE_W;
    const bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#FEF9C3'); bg.addColorStop(1, '#FDE68A');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    if (runtime.memCards.length === 0) initMemoryBoard();
    for (const r of getMemoryCardRects()) {
      const tl = toCanvas(r.x, r.y + r.h), cw = r.w * sc, ch = r.h * sc;
      const showFace = r.card.open || r.card.matched || runtime.memPeekIds.has(r.idx);
      ctx.save();
      if (showFace) {
        ctx.fillStyle = r.card.animal.bg; ctx.strokeStyle = r.card.matched ? '#22C55E' : '#0EA5E9'; ctx.lineWidth = (r.card.matched ? 3.5 : 2.6) * sc;
        ctx.beginPath(); traceRoundRect(ctx, tl.x, tl.y, cw, ch, 12 * sc); ctx.fill(); ctx.stroke();
        drawAnimalFace(r.card.animal, tl.x + cw / 2, tl.y + ch * 0.44, Math.min(cw, ch) * 0.34);
        ctx.fillStyle = '#1E293B'; ctx.font = `900 ${Math.round(Math.min(12.5, r.h * 0.2) * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
        ctx.textAlign = 'center'; ctx.fillText(r.card.animal.name, tl.x + cw / 2, tl.y + ch * 0.88);
        if (r.card.matched) { ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(tl.x + cw - 10 * sc, tl.y + 10 * sc, 7.5 * sc, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.font = `900 ${Math.round(9.5 * sc)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('✓', tl.x + cw - 10 * sc, tl.y + 10.5 * sc); }
      } else {
        ctx.fillStyle = '#0EA5E9'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.8 * sc;
        ctx.beginPath(); traceRoundRect(ctx, tl.x, tl.y, cw, ch, 12 * sc); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.beginPath(); traceRoundRect(ctx, tl.x + 5 * sc, tl.y + 5 * sc, cw - 10 * sc, ch - 10 * sc, 8 * sc); ctx.fill();
        drawFiveStar(tl.x + cw / 2, tl.y + ch / 2, Math.min(cw, ch) * 0.25, '#FEF08A', '#F59E0B', 0);
      }
      ctx.restore();
    }
  }

  /* --- Play 3: Rhythm Rainbow Piano --- */
  function drawPianoScene(w, h, t) {
    const sc = w / STAGE_W;
    const bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#EEF2FF'); bg.addColorStop(1, '#E0E7FF');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const song = PIANO_SONGS[runtime.pianoSongIdx], targetKey = song.notes[runtime.pianoStepIdx];

    ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#C7D2FE'; ctx.lineWidth = 2.4 * sc;
    ctx.beginPath(); traceRoundRect(ctx, 14 * sc, 14 * sc, 304 * sc, 64 * sc, 16 * sc); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#312E81'; ctx.font = `900 ${Math.round(14 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
    ctx.textAlign = 'left'; ctx.fillText(`🎵 ${song.name}（1.2秒内⚡双倍 · 错 -1）`, 24 * sc, 36 * sc);
    song.notes.forEach((n, i) => {
      const nx = 30 * sc + i * 20 * sc, ny = 58 * sc, done = i < runtime.pianoStepIdx, cur = i === runtime.pianoStepIdx;
      ctx.fillStyle = done ? '#22C55E' : (cur ? '#F59E0B' : '#E2E8F0');
      ctx.beginPath(); ctx.arc(nx, ny, (cur ? 8.5 : 6.5) * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = (done || cur) ? '#FFFFFF' : '#475569'; ctx.font = `900 ${Math.round(9.5 * sc)}px -apple-system, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n + 1), nx, ny + 0.5);
    });
    ctx.restore();

    const keyW = 54 * sc, gap = 5 * sc, startX = (w - (8 * keyW + 7 * gap)) / 2, keyTop = h * 0.36, keyH = h * 0.57;
    for (let i = 0; i < 8; i++) {
      const k = PIANO_KEYS[i], flash = runtime.pianoKeyFlash[i];
      if (flash > 0) runtime.pianoKeyFlash[i] = Math.max(0, flash - 0.06);
      const isTarget = i === targetKey, kx = startX + i * (keyW + gap), pressY = flash * 10 * sc;
      if (isTarget) {
        const bob = Math.sin(t * 7) * 6 * sc;
        ctx.save(); drawFiveStar(kx + keyW / 2, keyTop - 26 * sc + bob, 14 * sc, '#FACC15', '#D97706', t * 1.5);
        ctx.fillStyle = '#EA580C'; ctx.font = `900 ${Math.round(11.5 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
        ctx.textAlign = 'center'; ctx.fillText('快按', kx + keyW / 2, keyTop - 4 * sc + bob * 0.5); ctx.restore();
      }
      ctx.save();
      if (isTarget) { ctx.fillStyle = 'rgba(250, 204, 21, 0.45)'; ctx.beginPath(); traceRoundRect(ctx, kx - 4 * sc, keyTop - 4 * sc + pressY, keyW + 8 * sc, keyH + 8 * sc, 16 * sc); ctx.fill(); }
      ctx.fillStyle = flash > 0.1 ? k.light : k.color;
      ctx.strokeStyle = isTarget ? '#FDE047' : 'rgba(255,255,255,0.85)'; ctx.lineWidth = (isTarget ? 4 : 2.2) * sc;
      ctx.beginPath(); traceRoundRect(ctx, kx, keyTop + pressY, keyW, keyH - pressY * 0.4, 14 * sc); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); traceRoundRect(ctx, kx + 6 * sc, keyTop + 8 * sc + pressY, keyW - 12 * sc, 24 * sc, 8 * sc); ctx.fill();
      const fy = keyTop + keyH * 0.44 + pressY;
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(kx + keyW * 0.34, fy, 4 * sc, 0, Math.PI * 2); ctx.arc(kx + keyW * 0.66, fy, 4 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(kx + keyW * 0.34, fy, 2 * sc, 0, Math.PI * 2); ctx.arc(kx + keyW * 0.66, fy, 2 * sc, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4 * sc; ctx.lineCap = 'round';
      ctx.beginPath(); if (flash > 0.15) ctx.arc(kx + keyW / 2, fy + 10 * sc, 6 * sc, 0, Math.PI * 2); else ctx.arc(kx + keyW / 2, fy + 8 * sc, 6 * sc, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center';
      ctx.font = `900 ${Math.round(21 * sc)}px -apple-system, sans-serif`; ctx.fillText(k.num, kx + keyW / 2, keyTop + keyH * 0.74 + pressY);
      ctx.font = `800 ${Math.round(12 * sc)}px -apple-system, sans-serif`; ctx.fillText(k.name, kx + keyW / 2, keyTop + keyH * 0.89 + pressY);
      ctx.restore();
    }
    for (let i = runtime.pianoNotesFX.length - 1; i >= 0; i--) {
      const nf = runtime.pianoNotesFX[i]; nf.y += 1.6; nf.life -= 0.02;
      if (nf.life <= 0) { runtime.pianoNotesFX.splice(i, 1); continue; }
      const c = toCanvas(nf.x, nf.y); ctx.save(); ctx.globalAlpha = nf.life; ctx.font = `900 ${Math.round(22 * sc)}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText(nf.text, c.x, c.y); ctx.restore();
    }
  }

  /* --- Classic 7 Action Game Renderers --- */
  function drawIslandBackdrop(w, h, t) {
    const wl = h * 0.42; const sky = ctx.createLinearGradient(0, 0, 0, wl); sky.addColorStop(0, '#38BDF8'); sky.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, wl);
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(w * 0.12, h * 0.15, w * 0.055, 0, Math.PI * 2); ctx.fill();
    const cx = ((t * 12) % (w + 180)) - 90; drawCloud(cx, h * 0.17, w / 680); drawCloud((cx + w * 0.45) % (w + 160) - 80, h * 0.11, w / 820);
    ctx.fillStyle = '#FCD34D'; ctx.beginPath(); ctx.ellipse(w * 0.80, wl + 4, w * 0.18, h * 0.08, 0, Math.PI, 0); ctx.fill();
    const sway = Math.sin(t * 1.8) * 3;
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = Math.max(4, w * 0.011); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w * 0.84, wl - 10); ctx.quadraticCurveTo(w * 0.86, h * 0.27, w * 0.81 + sway, h * 0.18); ctx.stroke();
    ctx.fillStyle = '#16A34A'; [-1.0, -0.35, 0.3, 0.95, 2.3].forEach(a => { ctx.save(); ctx.translate(w * 0.81 + sway, h * 0.18); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(w * 0.036, 0, w * 0.044, h * 0.014, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
    const sea = ctx.createLinearGradient(0, wl, 0, h); sea.addColorStop(0, '#0284C7'); sea.addColorStop(0.55, '#0369A1'); sea.addColorStop(1, '#0C4A6E');
    ctx.fillStyle = sea; ctx.fillRect(0, wl, w, h - wl);
    ctx.strokeStyle = 'rgba(186,230,253,0.32)'; ctx.lineWidth = 2;
    for (let r = 0; r < 4; r++) { const wy = wl + h * (0.08 + r * 0.14); ctx.beginPath(); for (let x = 0; x <= w; x += 24) { const y = wy + Math.sin(x * 0.028 + t * 2 + r) * 3.5; if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); }
  }
  function drawOldBoot(lx, ly, phase, t) {
    const sc = dom.canvas.width / STAGE_W; const pos = toCanvas(lx, ly);
    ctx.save(); ctx.translate(pos.x, pos.y + Math.sin(t * 3 + phase) * 3 * sc); ctx.rotate(Math.sin(t * 2 + phase) * 0.15);
    ctx.fillStyle = '#78350F'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2 * sc;
    ctx.beginPath(); traceRoundRect(ctx, -12 * sc, -16 * sc, 16 * sc, 22 * sc, 4 * sc); ctx.fill(); ctx.stroke();
    ctx.beginPath(); traceRoundRect(ctx, -12 * sc, 0, 28 * sc, 12 * sc, 5 * sc); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF08A'; ctx.font = `900 ${Math.round(10 * sc)}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('别钓-2', 2 * sc, -20 * sc);
    ctx.restore();
  }
  function drawFish(lx, ly, sizePct, pal, phase, t, golden = false) {
    const sc = (dom.canvas.width / STAGE_W) * (sizePct / 100); const pos = toCanvas(lx, ly); const fin = Math.sin(t * 11 + phase) * 4.5 * sc;
    ctx.save(); ctx.translate(pos.x, pos.y + Math.sin(t * 4.5 + phase) * 3 * sc);
    ctx.fillStyle = pal.fin; ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.6 * sc;
    ctx.beginPath(); ctx.moveTo(-13 * sc, 0); ctx.lineTo(-26 * sc, -11 * sc + fin); ctx.lineTo(-22 * sc, 0); ctx.lineTo(-26 * sc, 11 * sc + fin); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = pal.body; ctx.beginPath(); ctx.ellipse(2 * sc, 0, 18 * sc, 12 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = pal.stripe;
    ctx.beginPath(); traceRoundRect(ctx, -7 * sc, -10 * sc, 5.5 * sc, 20 * sc, 2.5 * sc); ctx.fill();
    ctx.beginPath(); traceRoundRect(ctx, 4 * sc, -11 * sc, 4.5 * sc, 22 * sc, 2 * sc); ctx.fill();
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(13 * sc, -3 * sc, 3 * sc, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(14 * sc, -4 * sc, 1.1 * sc, 0, Math.PI * 2); ctx.fill();
    if (golden) drawMiniCrown(4 * sc, -16 * sc, 9 * sc);
    ctx.restore();
  }
  function drawBoatAndRod(t) {
    const sc = dom.canvas.width / STAGE_W; const bob = Math.sin(t * 2.8) * 2.5 * sc; const bp = toCanvas(132, 26);
    ctx.save(); ctx.translate(bp.x, bp.y + bob);
    ctx.fillStyle = '#F472B6'; ctx.beginPath(); traceRoundRect(ctx, -10 * sc, -26 * sc, 20 * sc, 18 * sc, 6 * sc); ctx.fill();
    ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(0, -34 * sc, 10 * sc, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(-4 * sc, -34 * sc, 1.6 * sc, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.ellipse(0, -41 * sc, 16 * sc, 4 * sc, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FBBF24'; ctx.beginPath(); ctx.arc(0, -42 * sc, 9 * sc, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2 * sc;
    ctx.beginPath(); ctx.moveTo(-36 * sc, -10 * sc); ctx.lineTo(36 * sc, -10 * sc); ctx.lineTo(26 * sc, 7 * sc); ctx.lineTo(-26 * sc, 7 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(-10 * sc, -18 * sc); ctx.rotate((runtime.rod.angle * Math.PI) / 180);
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 4.2 * sc; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-48 * sc, -34 * sc, -94 * sc, -22 * sc); ctx.stroke(); ctx.restore(); ctx.restore();
    const rad = (runtime.rod.angle * Math.PI) / 180;
    const tipC = toCanvas(122 + (-94 * Math.cos(rad) + 22 * Math.sin(rad)), 44 - (-94 * Math.sin(rad) - 22 * Math.cos(rad)));
    const hookC = toCanvas(HOOK_X, runtime.rod.hookY);
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.moveTo(tipC.x, tipC.y + bob); ctx.lineTo(hookC.x, hookC.y); ctx.stroke();
    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(hookC.x, hookC.y - 14 * sc, 5.5 * sc, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(hookC.x, hookC.y - 14 * sc, 5.5 * sc, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 3 * sc; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hookC.x, hookC.y - 8 * sc); ctx.lineTo(hookC.x, hookC.y + 4 * sc); ctx.arc(hookC.x + 5 * sc, hookC.y + 4 * sc, 5 * sc, Math.PI, 0, true); ctx.stroke(); ctx.restore();
  }
  function drawMeadowBackdrop(w, h, t, opts = {}) {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78); sky.addColorStop(0, '#38BDF8'); sky.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    if (opts.rainbow) ['rgba(248,113,113,0.35)', 'rgba(251,191,36,0.35)', 'rgba(74,222,128,0.35)', 'rgba(96,165,250,0.35)', 'rgba(192,132,252,0.35)'].forEach((col, i) => { ctx.strokeStyle = col; ctx.lineWidth = h * 0.025; ctx.beginPath(); ctx.arc(w * 0.56, h * 0.82, w * 0.42 - i * h * 0.024, Math.PI, 0); ctx.stroke(); });
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(w * 0.12, h * 0.15, w * 0.052, 0, Math.PI * 2); ctx.fill();
    const cx = ((t * 14) % (w + 180)) - 90; drawCloud(cx, h * 0.16, w / 660); drawCloud((cx + w * 0.5) % (w + 180) - 90, h * 0.12, w / 760);
    if (opts.orchardTrees) {
      [[w * 0.08, h * 0.84], [w * 0.92, h * 0.84]].forEach(([tx, ty]) => { ctx.fillStyle = '#92400E'; ctx.fillRect(tx - w * 0.024, h * 0.25, w * 0.048, ty - h * 0.25); });
      ctx.fillStyle = '#15803D'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc((i / 8) * w, h * 0.05, w * 0.095, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#22C55E'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(((i + 0.5) / 8) * w, h * 0.02, w * 0.075, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.fillStyle = '#4ADE80'; ctx.beginPath(); ctx.ellipse(w * 0.28, h * 0.94, w * 0.42, h * 0.2, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.ellipse(w * 0.78, h * 0.96, w * 0.44, h * 0.22, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#16A34A'; ctx.fillRect(0, h * (opts.highGrass ? 0.36 : 0.84), w, h * (opts.highGrass ? 0.64 : 0.16));
    if (opts.flowers) {
      const flCols = ['#FB7185', '#FACC15', '#C084FC', '#F472B6', '#FFFFFF'];
      for (let i = 0; i < 12; i++) { const fx = (0.06 + i * 0.082) * w, fy = h * (0.86 + (i % 3) * 0.04); ctx.fillStyle = flCols[i % flCols.length]; for (let p = 0; p < 5; p++) { const a = (Math.PI * 2 * p) / 5; ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 7, fy + Math.sin(a) * 7, 5, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  function drawBalloonSprite(lx, ly, rL, color, phase, t, special = 'normal') {
    const sc = dom.canvas.width / STAGE_W, sway = 14 + runtime.currentLevel * 8;
    const pos = toCanvas(lx + Math.sin(t * (2.6 + runtime.currentLevel * 0.5) + phase) * sway, ly), r = rL * sc;
    ctx.save(); ctx.translate(pos.x, pos.y);
    ctx.strokeStyle = 'rgba(255,255,255,0.88)'; ctx.lineWidth = 2.2 * sc; ctx.beginPath(); ctx.moveTo(0, r * 1.15); ctx.quadraticCurveTo(8 * sc, r * 1.65, -4 * sc, r * 2.1); ctx.stroke();
    if (special === 'storm') {
      ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.6 * sc;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.9, r * 1.0, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.moveTo(2 * sc, -r * 0.45); ctx.lineTo(-r * 0.25, r * 0.06); ctx.lineTo(r * 0.05, r * 0.06); ctx.lineTo(-r * 0.15, r * 0.5); ctx.lineTo(r * 0.3, -r * 0.08); ctx.lineTo(0, -r * 0.08); ctx.closePath(); ctx.fill();
      ctx.restore(); return;
    }
    if (special === 'rainbow') {
      const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#F43F5E'); g.addColorStop(0.35, '#FACC15'); g.addColorStop(0.68, '#38BDF8'); g.addColorStop(1, '#C084FC');
      ctx.fillStyle = g;
    } else ctx.fillStyle = special === 'star' ? '#FACC15' : color;
    ctx.strokeStyle = special !== 'normal' ? '#FFFFFF' : 'rgba(15,23,42,0.16)'; ctx.lineWidth = (special !== 'normal' ? 3 : 2) * sc;
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.88, r * 1.05, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (special === 'star' || special === 'rainbow') drawFiveStar(0, 2 * sc, r * 0.42, '#FFFFFF', '#F59E0B', t * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.36, r * 0.2, r * 0.34, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function drawSpaceBackdrop(w, h, t) { const bg = ctx.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#0F172A'); bg.addColorStop(0.55, '#1E1B4B'); bg.addColorStop(1, '#312E81'); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 42; i++) { const sx = ((i * 97 + 31) % 100) / 100 * w, sy = ((i * 61 + 17) % 100) / 100 * h; ctx.fillStyle = `rgba(255,255,255,${(0.35 + 0.55 * Math.abs(Math.sin(t * 2 + i))).toFixed(2)})`; ctx.beginPath(); ctx.arc(sx, sy, i % 3 === 0 ? 2.4 : 1.5, 0, Math.PI * 2); ctx.fill(); } ctx.save(); ctx.translate(w * 0.16, h * 0.24); ctx.fillStyle = '#A78BFA'; ctx.beginPath(); ctx.arc(0, 0, w * 0.048, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(253,224,71,0.65)'; ctx.lineWidth = w * 0.01; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.09, w * 0.02, -0.25, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
  function drawStarSprite(lx, ly, rL, rot, golden = false, bad = false) {
    const sc = dom.canvas.width / STAGE_W; const pos = toCanvas(lx, ly);
    if (bad) {
      ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(rot); ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#F97316'; ctx.lineWidth = 2.4 * sc;
      ctx.beginPath(); ctx.arc(0, 0, rL * sc * 0.92, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(-5 * sc, -4 * sc, 4 * sc, 0, Math.PI * 2); ctx.arc(6 * sc, 5 * sc, 3 * sc, 0, Math.PI * 2); ctx.fill(); ctx.restore(); return;
    }
    ctx.lineWidth = 2.4 * sc;
    if (golden) { ctx.fillStyle = 'rgba(244,114,182,0.35)'; ctx.beginPath(); ctx.arc(pos.x, pos.y, rL * sc * 1.25, 0, Math.PI * 2); ctx.fill(); }
    drawFiveStar(pos.x, pos.y, rL * sc, golden ? '#F472B6' : '#FDE047', golden ? '#FEF08A' : '#F59E0B', rot);
  }
  function drawRocketSprite(lx, t) { const sc = dom.canvas.width / STAGE_W; const pos = toCanvas(lx, -88); const fl = 1 + Math.sin(t * 28) * 0.22; ctx.save(); ctx.translate(pos.x, pos.y); ctx.fillStyle = '#FB923C'; ctx.beginPath(); ctx.moveTo(-10 * sc, 24 * sc); ctx.lineTo(10 * sc, 24 * sc); ctx.lineTo(0, (44 * fl) * sc); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.moveTo(-16 * sc, 6 * sc); ctx.lineTo(-28 * sc, 24 * sc); ctx.lineTo(-12 * sc, 22 * sc); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(16 * sc, 6 * sc); ctx.lineTo(28 * sc, 24 * sc); ctx.lineTo(12 * sc, 22 * sc); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.2 * sc; ctx.beginPath(); ctx.ellipse(0, 0, 17 * sc, 28 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(0, -14 * sc, 13 * sc, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#38BDF8'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2.5 * sc; ctx.beginPath(); ctx.arc(0, 2 * sc, 8 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); }
  function drawBunnySprite(lx, ly, t) { const sc = dom.canvas.width / STAGE_W; const gc = toCanvas(lx, BUNNY_GROUND_Y - 16); const ha = Math.max(0, ly - BUNNY_GROUND_Y); const sh = Math.max(0.45, 1 - ha / 190); ctx.fillStyle = 'rgba(15,23,42,0.18)'; ctx.beginPath(); ctx.ellipse(gc.x, gc.y, 24 * sc * sh, 6 * sc * sh, 0, 0, Math.PI * 2); ctx.fill(); const pos = toCanvas(lx, ly); const ew = Math.sin(t * 7) * 0.08 + (ha > 6 ? -0.18 : 0); ctx.save(); ctx.translate(pos.x, pos.y); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(-20 * sc, 6 * sc, 8 * sc, 0, Math.PI * 2); ctx.fill(); [-7, 6].forEach((ex, i) => { ctx.save(); ctx.translate(ex * sc, -24 * sc); ctx.rotate(ew * (i === 0 ? -1 : 1)); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.ellipse(0, -14 * sc, 6.5 * sc, 17 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FDA4AF'; ctx.beginPath(); ctx.ellipse(0, -13 * sc, 3.2 * sc, 11 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.ellipse(-2 * sc, 6 * sc, 20 * sc, 16 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(8 * sc, -13 * sc, 15 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(14 * sc, -16 * sc, 2.8 * sc, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FDA4AF'; ctx.beginPath(); ctx.arc(13 * sc, -9 * sc, 3.6 * sc, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  function drawCarrotSprite(lx, ly, phase, t, golden = false, bad = false) {
    const sc = dom.canvas.width / STAGE_W;
    if (bad) { const pos = toCanvas(lx, ly); ctx.save(); ctx.translate(pos.x, pos.y); ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4 * sc; ctx.beginPath(); ctx.ellipse(0, 4 * sc, 17 * sc, 13 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(-5 * sc, 1 * sc, 4 * sc, 0, Math.PI * 2); ctx.fill(); ctx.restore(); return; }
    const pos = toCanvas(lx, ly + Math.sin(t * 6 + phase) * 5);
    ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(-0.35);
    ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.ellipse(12 * sc, -4 * sc, 9 * sc, 4 * sc, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(12 * sc, 4 * sc, 9 * sc, 4 * sc, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = golden ? '#FDE047' : '#F97316'; ctx.strokeStyle = golden ? '#CA8A04' : '#C2410C'; ctx.lineWidth = 2 * sc;
    ctx.beginPath(); ctx.moveTo(-20 * sc, 0); ctx.lineTo(10 * sc, -10 * sc); ctx.quadraticCurveTo(15 * sc, 0, 10 * sc, 10 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (golden) drawFiveStar(0, 0, 7 * sc, '#FFFFFF', '#F59E0B', t * 3); ctx.restore();
  }
  function drawFruitSprite(lx, ly, kind, rot) {
    const sc = dom.canvas.width / STAGE_W; const pos = toCanvas(lx, ly); ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(rot);
    if (kind === 'pinecone') { ctx.fillStyle = '#78350F'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.2 * sc; ctx.beginPath(); ctx.ellipse(0, 2 * sc, 13 * sc, 16 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.6 * sc; ctx.beginPath(); ctx.moveTo(-8 * sc, -4 * sc); ctx.lineTo(8 * sc, 6 * sc); ctx.moveTo(8 * sc, -4 * sc); ctx.lineTo(-8 * sc, 6 * sc); ctx.stroke(); }
    else if (kind === 'pineapple') { ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.moveTo(0, -24 * sc); ctx.lineTo(-10 * sc, -10 * sc); ctx.lineTo(10 * sc, -10 * sc); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.4 * sc; ctx.beginPath(); ctx.ellipse(0, 4 * sc, 15 * sc, 18 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); drawFiveStar(0, 4 * sc, 7 * sc, '#FFFFFF', '#D97706', 0); }
    else if (kind === 'apple') { ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#B91C1C'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.arc(0, 2 * sc, 15 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.ellipse(7 * sc, -15 * sc, 6 * sc, 3.5 * sc, -0.4, 0, Math.PI * 2); ctx.fill(); }
    else if (kind === 'orange') { ctx.fillStyle = '#FB923C'; ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.arc(0, 1 * sc, 15 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.ellipse(5 * sc, -14 * sc, 6 * sc, 3.5 * sc, -0.3, 0, Math.PI * 2); ctx.fill(); }
    else if (kind === 'strawberry') { ctx.fillStyle = '#F43F5E'; ctx.strokeStyle = '#BE123C'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.moveTo(-13 * sc, -6 * sc); ctx.quadraticCurveTo(0, -14 * sc, 13 * sc, -6 * sc); ctx.quadraticCurveTo(14 * sc, 10 * sc, 0, 16 * sc); ctx.quadraticCurveTo(-14 * sc, 10 * sc, -13 * sc, -6 * sc); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.ellipse(0, -10 * sc, 10 * sc, 4 * sc, 0, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#CA8A04'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.arc(0, 5 * sc, 13 * sc, 0, Math.PI * 2); ctx.arc(0, -6 * sc, 9 * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.ellipse(6 * sc, -16 * sc, 5 * sc, 3 * sc, -0.4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function drawBasketSprite(lx) { const sc = dom.canvas.width / STAGE_W; const pos = toCanvas(lx, -96); ctx.save(); ctx.translate(pos.x, pos.y); ctx.strokeStyle = '#92400E'; ctx.lineWidth = 4 * sc; ctx.beginPath(); ctx.arc(0, -10 * sc, 24 * sc, Math.PI, 0); ctx.stroke(); ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.4 * sc; ctx.beginPath(); ctx.moveTo(-34 * sc, -10 * sc); ctx.lineTo(34 * sc, -10 * sc); ctx.lineTo(25 * sc, 18 * sc); ctx.lineTo(-25 * sc, 18 * sc); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#B45309'; ctx.beginPath(); traceRoundRect(ctx, -37 * sc, -14 * sc, 74 * sc, 8 * sc, 4 * sc); ctx.fill(); ctx.restore(); }
  function drawButterflySprite(lx, ly, rL, wingCol, spotCol, phase, t, golden = false, bad = false) {
    const sc = dom.canvas.width / STAGE_W; const pos = toCanvas(lx, ly); const r = rL * sc;
    ctx.save(); ctx.translate(pos.x, pos.y);
    if (bad) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(-5 * sc, -r * 0.45, r * 0.35, r * 0.25, -0.4, 0, Math.PI * 2); ctx.ellipse(5 * sc, -r * 0.45, r * 0.35, r * 0.25, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2 * sc; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.65, r * 0.46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#0F172A'; ctx.fillRect(-r * 0.28, -r * 0.38, r * 0.16, r * 0.76); ctx.fillRect(r * 0.06, -r * 0.38, r * 0.16, r * 0.76); ctx.restore(); return; }
    const flap = 0.35 + 0.65 * Math.abs(Math.cos(t * 14 + phase));
    [-1, 1].forEach(side => { ctx.save(); ctx.scale(side * flap, 1); ctx.fillStyle = wingCol; ctx.strokeStyle = golden ? '#B45309' : 'rgba(15,23,42,0.22)'; ctx.lineWidth = 1.6 * sc; ctx.beginPath(); ctx.ellipse(r * 0.52, -r * 0.25, r * 0.62, r * 0.48, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(r * 0.42, r * 0.34, r * 0.46, r * 0.38, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = spotCol; ctx.beginPath(); ctx.arc(r * 0.56, -r * 0.26, r * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.ellipse(0, 0, 3.5 * sc, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
    if (golden) drawMiniCrown(0, -r * 0.85, 8.5 * sc); ctx.restore();
  }
  function drawMoleScene(w, h, t) {
    drawMeadowBackdrop(w, h, t, { highGrass: true });
    const sc = w / STAGE_W, now = performance.now();
    MOLE_HOLES.forEach((hole, idx) => {
      const c = toCanvas(hole.x, hole.y);
      ctx.fillStyle = '#78350F'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 44 * sc, 15 * sc, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#451A03'; ctx.beginPath(); ctx.ellipse(c.x, c.y + 2 * sc, 36 * sc, 11 * sc, 0, 0, Math.PI * 2); ctx.fill();
      let pop = 0; const active = runtime.moles.find(m => m.alive && m.holeIdx === idx);
      if (active) { const age = now - active.bornAt; pop = age < 140 ? age / 140 : (age > active.stayMs - 140 ? Math.max(0, (active.stayMs - age) / 140) : 1); }
      else if (!runtime.running && idx === 1) pop = 0.82 + Math.sin(t * 3) * 0.14;
      if (pop > 0.02) {
        ctx.save(); ctx.beginPath(); ctx.rect(c.x - 44 * sc, c.y - 84 * sc, 88 * sc, 87 * sc); ctx.clip();
        const my = c.y + (1 - pop) * 44 * sc - 20 * sc, isGold = active && active.golden, isBad = active && active.bad;
        if (isBad) {
          ctx.fillStyle = '#475569';
          for (let sp = -3; sp <= 3; sp++) { const a = -Math.PI / 2 + sp * 0.36; ctx.beginPath(); ctx.moveTo(c.x + Math.cos(a) * 18 * sc, my + Math.sin(a) * 18 * sc); ctx.lineTo(c.x + Math.cos(a) * 32 * sc, my + Math.sin(a) * 32 * sc); ctx.lineTo(c.x + Math.cos(a + 0.25) * 18 * sc, my + Math.sin(a + 0.25) * 18 * sc); ctx.closePath(); ctx.fill(); }
          ctx.fillStyle = '#FDE68A'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2 * sc;
          ctx.beginPath(); ctx.arc(c.x, my + 2 * sc, 21 * sc, Math.PI, 0); ctx.lineTo(c.x + 21 * sc, my + 32 * sc); ctx.lineTo(c.x - 21 * sc, my + 32 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(c.x - 8 * sc, my - 3 * sc, 3 * sc, 0, Math.PI * 2); ctx.arc(c.x + 8 * sc, my - 3 * sc, 3 * sc, 0, Math.PI * 2); ctx.arc(c.x, my + 4 * sc, 3.8 * sc, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = isGold ? '#FACC15' : '#A16207'; ctx.strokeStyle = isGold ? '#B45309' : '#713F12'; ctx.lineWidth = 2.2 * sc;
          ctx.beginPath(); ctx.arc(c.x, my, 24 * sc, Math.PI, 0); ctx.lineTo(c.x + 24 * sc, my + 32 * sc); ctx.lineTo(c.x - 24 * sc, my + 32 * sc); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.ellipse(c.x, my + 4 * sc, 11 * sc, 8 * sc, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#F43F5E'; ctx.beginPath(); ctx.arc(c.x, my + 1 * sc, 4 * sc, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FDA4AF'; ctx.beginPath(); ctx.arc(c.x - 14 * sc, my + 3 * sc, 4.2 * sc, 0, Math.PI * 2); ctx.arc(c.x + 14 * sc, my + 3 * sc, 4.2 * sc, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(c.x - 9 * sc, my - 6 * sc, 3.2 * sc, 0, Math.PI * 2); ctx.arc(c.x + 9 * sc, my - 6 * sc, 3.2 * sc, 0, Math.PI * 2); ctx.fill();
          if (isGold) drawMiniCrown(c.x, my - 26 * sc, 10 * sc);
        }
        ctx.restore();
      }
      ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.ellipse(c.x, c.y + 13 * sc, 46 * sc, 10 * sc, 0, 0, Math.PI); ctx.fill();
    });
  }

  /* --- Top-Right Honest 0%->100% Per-Level Progress Scoreboard --- */
  function drawLevelBanner(w, h) {
    if (performance.now() > runtime.levelBanner.until || !runtime.levelBanner.text) return;
    const sc = w / STAGE_W, bw = 296 * sc, bh = 62 * sc, bx = (w - bw) / 2, by = h * 0.36;
    ctx.save(); ctx.fillStyle = 'rgba(15, 23, 42, 0.88)'; ctx.strokeStyle = '#FDE047'; ctx.lineWidth = 3 * sc;
    ctx.beginPath(); traceRoundRect(ctx, bx, by, bw, bh, 18 * sc); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF08A'; ctx.font = `900 ${Math.round(17.5 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(runtime.levelBanner.text, w / 2, by + 23 * sc);
    if (runtime.levelBanner.sub) { ctx.fillStyle = '#FFFFFF'; ctx.font = `700 ${Math.round(12.5 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`; ctx.fillText(runtime.levelBanner.sub, w / 2, by + 46 * sc); }
    ctx.restore();
  }

  function stepPhysics(t) {
    const pid = runtime.projectId, ps = curProjState(), lvMult = levelSpeedMult();
    if (pid === 'bunny' && (runtime.bunnyY > BUNNY_GROUND_Y || runtime.bunnyVy !== 0)) {
      runtime.bunnyY += runtime.bunnyVy; runtime.bunnyVy -= 0.56;
      if (runtime.bunnyY <= BUNNY_GROUND_Y) { runtime.bunnyY = BUNNY_GROUND_Y; runtime.bunnyVy = 0; runtime.bunnyJumpsLeft = 2; }
    }
    if (!runtime.running) return;
    if (pid === 'fishing') {
      const spd = Math.min(20, (Number(ps.fishSpeed) || 4.8) * lvMult), basePts = Math.max(1, Number(ps.catchPoints) || 1);
      for (let i = runtime.fishClones.length - 1; i >= 0; i--) {
        const f = runtime.fishClones[i]; if (!f.alive) { runtime.fishClones.splice(i, 1); continue; }
        f.x += spd * (f.swift ? 0.78 : 0.55); if (f.x > 270) { runtime.fishClones.splice(i, 1); continue; }
        if (runtime.rod.hookY <= 18 && Math.hypot(f.x - HOOK_X, f.y - runtime.rod.hookY) <= 34) {
          f.alive = false;
          if (f.bad) { applyPenalty(f.x, f.y, '👢 钓到旧皮靴!', 2); continue; }
          const pts = f.golden ? basePts * 3 : (f.swift ? basePts * 2 : basePts);
          sfx.play(f.golden ? 'golden' : 'catch'); spawnParticles(f.x, f.y, f.golden ? 'gold' : 'sparkle', 18);
          addPoints(pts, f.x, f.y, f.golden ? '👑' : (f.swift ? '⚡银鱼' : '🐟'), f.golden || f.swift);
        }
      }
    } else if (pid === 'balloon') {
      const spd = Math.min(16, (Number(ps.floatSpeed) || 4.0) * lvMult);
      for (let i = runtime.balloons.length - 1; i >= 0; i--) { const b = runtime.balloons[i]; if (!b.alive) { runtime.balloons.splice(i, 1); continue; } b.y += spd * 0.6; if (b.y > 210) runtime.balloons.splice(i, 1); }
    } else if (pid === 'rocket') {
      const rSpd = Math.min(24, Number(ps.rocketSpeed) || 12);
      if (runtime.moveLeft) runtime.rocketX -= rSpd * 0.72;
      if (runtime.moveRight) runtime.rocketX += rSpd * 0.72;
      if (runtime.pointerTargetX !== null) { const d = runtime.pointerTargetX - runtime.rocketX; if (Math.abs(d) > 2) runtime.rocketX += Math.sign(d) * Math.min(Math.abs(d), rSpd * 0.95); }
      runtime.rocketX = Math.max(-210, Math.min(210, runtime.rocketX));
      const fSpd = Math.min(16, (Number(ps.fallSpeed) || 4.5) * lvMult), basePts = Math.max(1, Number(ps.starPoints) || 1);
      for (let i = runtime.stars.length - 1; i >= 0; i--) {
        const s = runtime.stars[i]; if (!s.alive) { runtime.stars.splice(i, 1); continue; }
        s.y -= fSpd * 0.62; s.x += (s.vx || 0); if (s.x < -215 || s.x > 215) s.vx = -(s.vx || 0);
        s.rot += 0.05; if (s.y < -180) { runtime.stars.splice(i, 1); continue; }
        if (Math.hypot(s.x - runtime.rocketX, s.y - (-88)) <= 40) {
          s.alive = false;
          if (s.bad) { applyPenalty(s.x, s.y, '☄️ 撞到陨石!', 2); continue; }
          const pts = s.golden ? basePts * 3 : basePts;
          sfx.play(s.golden ? 'golden' : 'catch'); spawnParticles(s.x, s.y, s.golden ? 'gold' : 'sparkle', 20);
          addPoints(pts, s.x, s.y, s.golden ? '🌟' : '⭐', s.golden);
        }
      }
    } else if (pid === 'bunny') {
      const cSpd = Math.min(16, (Number(ps.carrotSpeed) || 5.8) * lvMult), basePts = Math.max(1, Number(ps.carrotPoints) || 1);
      for (let i = runtime.carrots.length - 1; i >= 0; i--) {
        const c = runtime.carrots[i]; if (!c.alive) { runtime.carrots.splice(i, 1); continue; }
        c.x -= cSpd * 0.72; if (c.x < -270) { runtime.carrots.splice(i, 1); continue; }
        if (Math.hypot(c.x - BUNNY_X, c.y - runtime.bunnyY) <= (c.bad ? 33 : 40)) {
          c.alive = false;
          if (c.bad) { applyPenalty(c.x, c.y + 18, '🪨 绊到石头!', 2); continue; }
          const pts = c.golden ? basePts * 3 : basePts;
          sfx.play(c.golden ? 'golden' : 'catch'); spawnParticles(c.x, c.y, c.golden ? 'gold' : 'sparkle', 18);
          addPoints(pts, c.x, c.y, c.golden ? '🥇' : '🥕', c.golden);
        }
      }
    } else if (pid === 'orchard') {
      const bSpd = Math.min(24, Number(ps.basketSpeed) || 13);
      if (runtime.moveLeft) runtime.basketX -= bSpd * 0.72;
      if (runtime.moveRight) runtime.basketX += bSpd * 0.72;
      if (runtime.pointerTargetX !== null) { const d = runtime.pointerTargetX - runtime.basketX; if (Math.abs(d) > 2) runtime.basketX += Math.sign(d) * Math.min(Math.abs(d), bSpd * 0.95); }
      runtime.basketX = Math.max(-200, Math.min(200, runtime.basketX));
      const fSpd = Math.min(16, (Number(ps.fallSpeed) || 4.3) * lvMult), basePts = Math.max(1, Number(ps.fruitPoints) || 1);
      for (let i = runtime.fruits.length - 1; i >= 0; i--) {
        const fr = runtime.fruits[i]; if (!fr.alive) { runtime.fruits.splice(i, 1); continue; }
        fr.y -= fSpd * 0.62; if (fr.y < -180) { runtime.fruits.splice(i, 1); continue; }
        if (Math.hypot(fr.x - runtime.basketX, fr.y - (-92)) <= 42) {
          fr.alive = false;
          if (fr.bad) { applyPenalty(fr.x, fr.y, '🌰 接到硬松果!', 2); continue; }
          const pts = fr.golden ? basePts * 3 : basePts;
          sfx.play(fr.golden ? 'golden' : 'catch'); spawnParticles(fr.x, fr.y, fr.golden ? 'gold' : 'confetti', 16);
          addPoints(pts, fr.x, fr.y, fr.golden ? '🍍' : '🍎', fr.golden);
        }
      }
    } else if (pid === 'butterfly') {
      const spd = Math.min(12, (Number(ps.wingSpeed) || 3.8) * lvMult);
      const n = Math.max(4, Math.min(12, Math.round(Number(ps.butterflyCount) || 7)));
      while (runtime.butterflies.filter(b => b.alive).length < n) spawnOneButterfly(true);
      for (let i = runtime.butterflies.length - 1; i >= 0; i--) {
        const bf = runtime.butterflies[i]; if (!bf.alive) { runtime.butterflies.splice(i, 1); continue; }
        bf.x += bf.dir * spd * 0.56; bf.y += Math.sin(t * 4.4 + bf.phase) * 1.45;
        if (bf.x > 220) bf.dir = -1; if (bf.x < -220) bf.dir = 1;
        bf.y = Math.max(-65, Math.min(125, bf.y));
      }
    } else if (pid === 'mole') {
      const now = performance.now();
      for (let i = runtime.moles.length - 1; i >= 0; i--) if (!runtime.moles[i].alive || now - runtime.moles[i].bornAt >= runtime.moles[i].stayMs) runtime.moles.splice(i, 1);
    }
  }

  function drawFX() {
    const sc = dom.canvas.width / STAGE_W;
    for (let i = runtime.particles.length - 1; i >= 0; i--) {
      const pt = runtime.particles[i]; pt.x += pt.vx; pt.y += pt.vy; if (pt.shape === 'rect') pt.vy -= 0.08; pt.life -= pt.decay;
      if (pt.life <= 0) { runtime.particles.splice(i, 1); continue; }
      const c = toCanvas(pt.x, pt.y);
      ctx.save(); ctx.globalAlpha = Math.max(0, pt.life); ctx.fillStyle = pt.color;
      if (pt.shape === 'rect') { ctx.translate(c.x, c.y); ctx.rotate(pt.life * 8); ctx.fillRect(-pt.size * sc * 0.7, -pt.size * sc * 0.4, pt.size * sc * 1.4, pt.size * sc * 0.8); }
      else { ctx.beginPath(); ctx.arc(c.x, c.y, pt.size * sc, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    for (let i = runtime.floatingTexts.length - 1; i >= 0; i--) {
      const ft = runtime.floatingTexts[i]; ft.y += 1.15; ft.life -= 0.02;
      if (ft.life <= 0) { runtime.floatingTexts.splice(i, 1); continue; }
      const c = toCanvas(ft.x, ft.y);
      ctx.save(); ctx.globalAlpha = Math.max(0, ft.life);
      ctx.font = `900 ${Math.round(17 * sc)}px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif`;
      ctx.textAlign = 'center'; ctx.strokeStyle = 'rgba(15,23,42,0.72)'; ctx.lineWidth = 3 * sc;
      ctx.strokeText(ft.text, c.x, c.y); ctx.fillStyle = '#FEF08A'; ctx.fillText(ft.text, c.x, c.y); ctx.restore();
    }
  }

  function drawCurrentScene(w, h, t, exporting = false) {
    const pid = runtime.projectId, ps = curProjState();
    if (pid === 'painter') drawPainterScene(w, h, t, exporting);
    else if (pid === 'coloring') drawColoringScene(w, h);
    else if (pid === 'cake') drawCakeScene(w, h, t, exporting);
    else if (pid === 'pixel') drawPixelScene(w, h, exporting);
    else if (pid === 'fireworks') drawFireworksScene(w, h, t, exporting);
    else if (pid === 'mandala') drawMandalaScene(w, h, t, exporting);
    else if (pid === 'stamps') drawStampsScene(w, h, t, exporting);
    else if (pid === 'dots') drawDotsScene(w, h, t, exporting);
    else if (pid === 'piano') drawPianoScene(w, h, t);
    else if (pid === 'memory') drawMemoryScene(w, h);
    else if (pid === 'bubble') drawBubbleMathScene(w, h, t);
    else if (pid === 'fishing') {
      drawIslandBackdrop(w, h, t);
      const alive = runtime.fishClones.filter(f => f.alive);
      if (alive.length === 0) drawFish(-125, -68, 95, FISH_PALETTES[0], 0, t, false);
      for (const f of alive) { if (f.bad) drawOldBoot(f.x, f.y, f.phase, t); else drawFish(f.x, f.y, f.size, { body: f.color, fin: f.fin, stripe: f.stripe }, f.phase, t, f.golden); }
      drawBoatAndRod(t);
    } else if (pid === 'balloon') {
      drawMeadowBackdrop(w, h, t);
      const r = Math.max(18, Math.min(48, Number(ps.balloonSize) || 28));
      const alive = runtime.balloons.filter(b => b.alive);
      if (alive.length === 0) { drawBalloonSprite(-90, -10, r, BALLOON_COLORS[0], 0, t); drawBalloonSprite(0, 22, r, BALLOON_COLORS[2], 1.7, t, 'rainbow'); drawBalloonSprite(95, -16, r, BALLOON_COLORS[1], 3.1, t); }
      for (const b of alive) drawBalloonSprite(b.x, b.y, r, b.color, b.phase, t, b.special);
    } else if (pid === 'rocket') {
      drawSpaceBackdrop(w, h, t);
      const alive = runtime.stars.filter(s => s.alive);
      if (alive.length === 0) { drawStarSprite(-110, 62, 20, t, false); drawStarSprite(95, 36, 23, -t, true); }
      for (const s of alive) drawStarSprite(s.x, s.y, s.size, s.rot, s.golden, s.bad);
      drawRocketSprite(runtime.rocketX, t);
    } else if (pid === 'bunny') {
      drawMeadowBackdrop(w, h, t, { rainbow: true });
      const alive = runtime.carrots.filter(c => c.alive);
      if (alive.length === 0) drawCarrotSprite(105, -24, 0, t, true);
      for (const c of alive) drawCarrotSprite(c.x, c.y, c.phase, t, c.golden, c.bad);
      drawBunnySprite(BUNNY_X, runtime.bunnyY, t);
    } else if (pid === 'orchard') {
      drawMeadowBackdrop(w, h, t, { orchardTrees: true });
      const alive = runtime.fruits.filter(f => f.alive);
      if (alive.length === 0) { drawFruitSprite(-85, 45, 'apple', -0.1); drawFruitSprite(75, 25, 'pineapple', 0.12); }
      for (const fr of alive) drawFruitSprite(fr.x, fr.y, fr.kind, fr.rot);
      drawBasketSprite(runtime.basketX);
    } else if (pid === 'butterfly') {
      drawMeadowBackdrop(w, h, t, { flowers: true });
      const r = Math.max(18, Math.min(40, Number(ps.butterflySize) || 25));
      const alive = runtime.butterflies.filter(b => b.alive);
      if (alive.length === 0) { drawButterflySprite(-80, 35, r, BUTTERFLY_PALETTES[0].wing, BUTTERFLY_PALETTES[0].spot, 0, t); drawButterflySprite(75, 10, r, '#FDE047', '#F43F5E', 2.2, t, true); }
      for (const bf of alive) drawButterflySprite(bf.x, bf.y, r, bf.wing, bf.spot, bf.phase, t, bf.golden, bf.bad);
    } else drawMoleScene(w, h, t);
  }

  function saveArtwork() {
    const pid = runtime.projectId;
    const w = dom.canvas.width, h = dom.canvas.height, t = performance.now() / 1000;
    ctx.clearRect(0, 0, w, h);
    drawCurrentScene(w, h, t, true);
    let url = '';
    try {
      url = dom.canvas.toDataURL('image/png');
    } catch (err) {
      showToast('导出失败，请重试');
      return;
    } finally {
      ctx.clearRect(0, 0, w, h);
      drawCurrentScene(w, h, t, false);
      drawFX();
      drawLevelBanner(w, h);
    }
    const a = document.createElement('a');
    a.href = url;
    a.download = `${PROJECTS[pid].name}-作品.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    sfx.play('ok');
    showToast('作品已保存为 PNG 图片！');
  }

  function renderFrame(now) {
    try {
      const dt = runtime.lastFrameMs ? Math.min(0.25, (now - runtime.lastFrameMs) / 1000) : 0;
      runtime.lastFrameMs = now;
      const modalOpen = !!activeDialog();
      if (runtime.running && !modalOpen) {
        runtime.elapsedSec += dt;
        const txt = formatTime(runtime.elapsedSec);
        if (txt !== lastTimerText) { lastTimerText = txt; dom.timerPill.textContent = txt; }
      }

      const t = now / 1000, w = dom.canvas.width, h = dom.canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (!modalOpen && runtime.running) stepPhysics(t);

      drawCurrentScene(w, h, t, false);
      drawFX();
      drawLevelBanner(w, h);
    } catch (e) {} finally {
      requestAnimationFrame(renderFrame);
    }
  }

  /* =========================================================
     11. Bulletproof iPhone Touch + Mouse + Keyboard Events
     ========================================================= */
  function pauseGame() {
    const moveFocus = document.activeElement === dom.btnStop;
    stopGame();
    if (moveFocus && $('btn-resume')) $('btn-resume').focus({ preventScroll: true });
  }

  function resumeGame() {
    const moveFocus = document.activeElement === dom.btnPlay || document.activeElement === $('btn-resume');
    startGame(false);
    if (moveFocus && dom.btnStop) dom.btnStop.focus({ preventScroll: true });
  }

  function setStageExpanded(expanded) {
    const btn = $('btn-expand');
    document.body.classList.toggle('stage-expanded', expanded);
    if (btn) {
      btn.setAttribute('aria-pressed', String(expanded));
      btn.innerHTML = icon(expanded ? 'shrink' : 'expand');
      btn.title = expanded ? '退出放大' : '放大舞台';
      btn.setAttribute('aria-label', btn.title);
    }
  }

  function resetCurrentProject() {
    const pid = runtime.projectId;
    stopGame();
    closeAllDialogs();
    projectStates[pid] = PROJECTS[pid].freshState();
    applyDifficulty(runtime.difficulty);
    runtime.score = 0;
    clearRuntimeCanvasData();
    rulesKey = '';
    if (pid === 'memory') initMemoryBoard();
    if (pid === 'bubble') nextMathQuestion();
    renderStageToolStrip();
    renderStepCard();
    startGame(true);
  }

  dom.diffBtns.forEach(btn => btn.addEventListener('click', () => applyDifficulty(btn.dataset.diff)));

  dom.catArt.addEventListener('click', () => {
    if (runtime.category !== 'art') { sfx.play('pop'); switchProject(ART_PROJECTS[0]); }
  });
  dom.catPlay.addEventListener('click', () => {
    if (runtime.category !== 'play') { sfx.play('pop'); switchProject(PLAY_PROJECTS[0]); }
  });

  dom.btnReopenModal.addEventListener('click', () => openModal());
  dom.btnModalX.addEventListener('click', closeModal);
  dom.btnModalGo.addEventListener('click', closeModal);
  dom.modalBackdrop.addEventListener('click', (e) => { if (e.target === dom.modalBackdrop) closeModal(); });

  $('btn-rules').addEventListener('click', openRules);
  $('btn-close-rules').addEventListener('click', closeRules);
  $('rules-backdrop').addEventListener('click', (e) => { if (e.target === $('rules-backdrop')) closeRules(); });
  dom.trophyBackdrop.addEventListener('click', (e) => { if (e.target === dom.trophyBackdrop) hideDialog(dom.trophyBackdrop); });

  dom.btnPrev.addEventListener('click', () => { const ps = curProjState(); if (ps.step > 0) goToStep(ps.step - 1, false); });
  dom.btnNext.addEventListener('click', () => { const proj = PROJECTS[runtime.projectId]; const ps = curProjState(); if (ps.step < proj.steps.length - 1) goToStep(ps.step + 1, false); else closeRules(); });

  dom.btnPlay.addEventListener('click', resumeGame);
  dom.btnStop.addEventListener('click', pauseGame);
  $('btn-resume').addEventListener('click', resumeGame);
  $('pause-cover').addEventListener('click', (e) => { if (e.target === $('pause-cover')) resumeGame(); });
  dom.btnRestartProject.addEventListener('click', resetCurrentProject);
  $('btn-expand').addEventListener('click', () => {
    sfx.play('pop');
    setStageExpanded(!document.body.classList.contains('stage-expanded'));
  });
  $('btn-undo').addEventListener('click', undoPaint);
  $('btn-save').addEventListener('click', saveArtwork);

  $('size-range').addEventListener('input', (e) => {
    const pid = runtime.projectId;
    const opt = sizeOptions[pid];
    if (!opt) return;
    const val = Number(e.target.value);
    curProjState()[opt[0]] = val;
    $('size-value').textContent = String(val);
    const pct = Math.max(0, Math.min(100, (100 * (val - opt[2])) / Math.max(1, opt[3] - opt[2])));
    e.target.style.setProperty('--fill', pct + '%');
    dom.blocksCountPill.textContent = PROJECTS[pid].buildBlocks(curProjState()).length + ' 块';
  });

  dom.btnStageAction.addEventListener('click', () => {
    if (!runtime.running) startGame(false);
    if (runtime.projectId === 'fishing') castFishingRod(true);
    else if (runtime.projectId === 'bunny') jumpBunny(true);
  });

  dom.btnArtMagic.addEventListener('click', () => {
    if (!runtime.running) startGame(false);
    const pid = runtime.projectId;
    if (pid === 'painter') autoDrawRainbowFlower(true);
    else if (pid === 'coloring') autoColorNextRegion();
    else if (pid === 'cake') blowOutCakeCandles();
    else if (pid === 'pixel') nextPixelTemplate();
    else if (pid === 'fireworks') launchFirework(-130 + Math.random() * 260, -10 + Math.random() * 110, runtime.running);
    else if (pid === 'mandala') autoDrawMandalaSnowflake(true);
    else if (pid === 'stamps') sprayMagicStamps(true);
    else if (pid === 'dots') advanceDotConnection(true);
    else if (pid === 'piano') playPianoDemo();
    else if (pid === 'memory') peekMemoryHint();
    else if (pid === 'bubble') { runtime.mathHintVal = runtime.mathAns; sfx.play('spark'); }
  });

  dom.btnArtClear.addEventListener('click', () => {
    const pid = runtime.projectId;
    sfx.play('pop');
    if (pid === 'painter') { if (runtime.autoDrawing || !runtime.paintDots.length) return; rememberPaper(); runtime.paintDots = []; runtime.paintLast = null; syncPaper(); showToast('画板已清空，点「撤销」可恢复'); }
    else if (pid === 'coloring') nextColoringPage();
    else if (pid === 'cake') switchCakeFlavor();
    else if (pid === 'pixel') { runtime.pixelGrid = {}; syncDynamicUI(); }
    else if (pid === 'fireworks') { runtime.fireworks = []; runtime.fwGlows = []; }
    else if (pid === 'mandala') { runtime.mandalaStrokes = []; runtime.mandalaLast = null; }
    else if (pid === 'stamps') { runtime.stamps = []; }
    else if (pid === 'dots') { runtime.dotPicIdx = (runtime.dotPicIdx + 1) % DOT_PICTURES.length; runtime.dotNextIdx = 0; runtime.dotCompleted = false; syncDynamicUI(); }
    else if (pid === 'piano') { runtime.pianoSongIdx = (runtime.pianoSongIdx + 1) % PIANO_SONGS.length; runtime.pianoStepIdx = 0; runtime.pianoNoteShownAt = performance.now(); renderStageToolStrip(); syncDynamicUI(); }
    else if (pid === 'memory') initMemoryBoard();
    else if (pid === 'bubble') nextMathQuestion();
  });

  const bindHold = (el, side) => {
    const on = (e) => { e.preventDefault(); if (!runtime.running) startGame(false); runtime.pointerTargetX = null; runtime[side] = true; };
    const off = () => { runtime[side] = false; };
    el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off); el.addEventListener('pointerleave', off); el.addEventListener('pointercancel', off);
  };
  bindHold(dom.btnMoveLeft, 'moveLeft');
  bindHold(dom.btnMoveRight, 'moveRight');

  dom.canvas.addEventListener('touchstart', (e) => { e.preventDefault(); }, { passive: false });
  dom.canvas.addEventListener('touchmove', (e) => { e.preventDefault(); }, { passive: false });

  dom.canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { dom.canvas.setPointerCapture(e.pointerId); } catch (err) {}
    if (!runtime.running) startGame(false);

    const pid = runtime.projectId;
    const { lx, ly } = pointerToLogical(e);

    if (pid === 'painter') { if (runtime.autoDrawing) return; rememberPaper(); runtime.isPainting = true; runtime.paintLast = null; addPaintSegment(lx, ly, true); return; }
    if (pid === 'coloring') { handleColoringPointerDown(lx, ly); return; }
    if (pid === 'cake') { placeCakeTopping(lx, ly); return; } // Deliberate taps only — no accidental micro-drag spam!
    if (pid === 'pixel') { runtime.isPainting = true; paintPixelAt(lx, ly); return; }
    if (pid === 'fireworks') { launchFirework(lx, ly, true); return; }
    if (pid === 'mandala') { runtime.isPainting = true; runtime.mandalaLast = null; addMandalaPoint(lx, ly, true); return; }
    if (pid === 'stamps') { runtime.isPainting = true; runtime.stampLastPos = { x: lx, y: ly }; placeStamp(lx, ly, null, true); return; }
    if (pid === 'dots') { advanceDotConnection(false, lx, ly); return; }
    if (pid === 'piano') {
      const keyIdx = Math.floor(((lx + 232) / 464) * 8);
      if (keyIdx >= 0 && keyIdx < 8 && ly <= 54) pressPianoKey(keyIdx, false);
      return;
    }
    if (pid === 'memory') { handleMemoryPointerDown(lx, ly); return; }
    if (pid === 'bubble') { handleMathPointerDown(lx, ly); return; }
    if (pid === 'fishing') { castFishingRod(true); return; }
    if (pid === 'bunny') { jumpBunny(true); return; }
    if (pid === 'balloon') { handleBalloonPointerDown(lx, ly); return; }
    if (pid === 'butterfly') { handleButterflyPointerDown(lx, ly); return; }
    if (pid === 'mole') { handleMolePointerDown(lx, ly); return; }
    if (pid === 'rocket' || pid === 'orchard') { runtime.isDraggingStage = true; runtime.pointerTargetX = lx; return; }
  });

  dom.canvas.addEventListener('pointermove', (e) => {
    const pid = runtime.projectId;
    const { lx, ly } = pointerToLogical(e);
    if (pid === 'painter' && runtime.isPainting) { e.preventDefault(); addPaintSegment(lx, ly, true); }
    else if (pid === 'mandala' && runtime.isPainting) { e.preventDefault(); addMandalaPoint(lx, ly, true); }
    else if (pid === 'pixel' && runtime.isPainting) { e.preventDefault(); paintPixelAt(lx, ly); }
    else if (pid === 'stamps' && runtime.isPainting) {
      e.preventDefault();
      if (!runtime.stampLastPos || Math.hypot(lx - runtime.stampLastPos.x, ly - runtime.stampLastPos.y) >= 34) {
        runtime.stampLastPos = { x: lx, y: ly }; placeStamp(lx, ly, null, true);
      }
    } else if ((pid === 'rocket' || pid === 'orchard') && runtime.isDraggingStage) {
      e.preventDefault(); runtime.pointerTargetX = lx;
    }
  });

  const endPointer = () => {
    runtime.pointerTargetX = null; runtime.isDraggingStage = false; runtime.isPainting = false;
    runtime.paintLast = null; runtime.mandalaLast = null; runtime.stampLastPos = null;
  };
  dom.canvas.addEventListener('pointerup', endPointer);
  dom.canvas.addEventListener('pointercancel', endPointer);
  dom.canvas.addEventListener('pointerleave', endPointer);

  dom.btnSound.addEventListener('click', () => {
    sfx.enabled = !sfx.enabled;
    dom.btnSound.setAttribute('aria-pressed', String(sfx.enabled));
    dom.btnSound.innerHTML = icon(sfx.enabled?'sound':'mute');
    dom.btnSound.title = sfx.enabled?'关闭声音':'开启声音';
    dom.btnSound.setAttribute('aria-label',dom.btnSound.title);
  });

  // Clicking "再挑战一关" adds 1 brand-new bonus level (with fresh 0->100% progress!)
  dom.btnTrophyKeep.addEventListener('click', () => {
    const pid = runtime.projectId;
    const ps = curProjState();
    ps.totalLevels = getTotalLevels(ps) + 1;
    ps.trophyShown = false;
    runtime.currentLevel = getTotalLevels(ps);
    runtime.levelScore = 0;
    runtime.levelAdvancing = false;
    hideDialog(dom.trophyBackdrop);

    if (pid === 'coloring') { runtime.colorPageIdx = (runtime.colorPageIdx + 1) % COLORING_PAGES.length; runtime.colorFills[runtime.colorPageIdx] = {}; }
    else if (pid === 'cake') { runtime.cakeOrderIdx = (runtime.cakeOrderIdx + 1) % CAKE_ORDERS.length; runtime.cakeOrderProgress = {}; runtime.cakeItems = []; }
    else if (pid === 'pixel') { runtime.pixelTplIdx = (runtime.pixelTplIdx + 1) % PIXEL_TEMPLATES.length; runtime.pixelGrid = {}; }
    else if (pid === 'stamps') pickFreshStampQuest();
    else if (pid === 'dots') { runtime.dotPicIdx = (runtime.dotPicIdx + 1) % DOT_PICTURES.length; runtime.dotNextIdx = 0; runtime.dotCompleted = false; }
    else if (pid === 'piano') { runtime.pianoSongIdx = (runtime.pianoSongIdx + 1) % PIANO_SONGS.length; runtime.pianoStepIdx = 0; runtime.pianoNoteShownAt = performance.now(); renderStageToolStrip(); }
    else if (pid === 'memory') initMemoryBoard(8);
    else if (pid === 'bubble') { runtime.mathLevelDone = 0; nextMathQuestion(); }

    sfx.play('levelup');
    showLevelBanner(`🔥 加赛第 ${runtime.currentLevel} 关！`, '冲刺全新高分记录！');
    renderStepCard();
    syncDynamicUI();
  });

  dom.btnTrophyNextProj.addEventListener('click', () => {
    const list = runtime.category === 'art' ? ART_PROJECTS : PLAY_PROJECTS;
    const nextIdx = (list.indexOf(runtime.projectId) + 1) % list.length;
    hideDialog(dom.trophyBackdrop);
    switchProject(list[nextIdx]);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const dlg = activeDialog();
      if (dlg) {
        e.preventDefault();
        if (dlg.id === 'rules-backdrop') closeRules();
        else if (dlg.id === 'modal-backdrop') closeModal();
        else hideDialog(dlg);
        return;
      }
      if (document.body.classList.contains('stage-expanded')) {
        e.preventDefault();
        setStageExpanded(false);
        return;
      }
    }
    if (activeDialog()) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && runtime.projectId === 'painter') {
      e.preventDefault();
      undoPaint();
      return;
    }
    if (runtime.projectId === 'piano' && e.key >= '1' && e.key <= '8') {
      if (!runtime.running) startGame(false);
      pressPianoKey(Number(e.key) - 1, false);
      return;
    }
    if (e.code === 'Space') {
      if (runtime.projectId === 'fishing' || runtime.projectId === 'bunny') {
        e.preventDefault();
        if (!runtime.running) startGame(false);
        if (runtime.projectId === 'fishing') castFishingRod(true);
        else jumpBunny(true);
      }
    } else if (runtime.projectId === 'rocket' || runtime.projectId === 'orchard') {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); if (!runtime.running) startGame(false); runtime.pointerTargetX = null; runtime.moveLeft = true; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); if (!runtime.running) startGame(false); runtime.pointerTargetX = null; runtime.moveRight = true; }
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') runtime.moveLeft = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') runtime.moveRight = false;
  });

  // Boot directly into 🎨 彩虹画板!
  dom.canvasWrap.dataset.game = 'painter';
  dom.canvasWrap.style.background = PROJECTS.painter.stageBg;
  renderStageToolStrip();
  renderStepCard();
  startGame(true);
  requestAnimationFrame(renderFrame);
})();
