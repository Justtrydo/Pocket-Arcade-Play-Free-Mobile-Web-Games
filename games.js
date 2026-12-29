// Pocket Arcade — Game Catalog
// To add a new game:
// 1. Put your built HTML5 game folder inside ./games/<game-id>/ (with index.html inside)
// 2. Put a 16:9 cover image inside ./covers/<game-id>.jpg
// 3. Add a new entry to window.ARCADE_GAMES below!

window.ARCADE_GAMES = [
  {
    id: 'smash-lah-badminton',
    url: './games/smash-lah-badminton/index.html',
    cover: './covers/smash-lah-badminton.jpg',
    featured: true,
    category: 'sports',
    orientation: 'any',
    badge: { en: 'NEW · 5 LANGS', 'zh-TW': '新作 · 5語言', 'zh-CN': '新作 · 5语言' },
    title: {
      en: 'Smash Lah! Badminton',
      'zh-TW': '羽球冠軍之路',
      'zh-CN': '羽球冠军之路'
    },
    tagline: {
      en: 'Climb 5 Malaysian indoor courts, unleash 3 ultimates, and beat the legendary Slipper Uncle!',
      'zh-TW': '挑戰5座馬來西亞經典室內羽球館，施展3大必殺技，擊敗穿拖鞋的隱世大叔！',
      'zh-CN': '挑战5座马来西亚经典室内羽球馆，施展3大必杀技，击败穿拖鞋的隐世大叔！'
    },
    tags: {
      en: ['Sports', 'Pixel Art', 'Boss Fight'],
      'zh-TW': ['羽球', '像素', 'Boss戰'],
      'zh-CN': ['羽球', '像素', 'Boss战']
    }
  },
  {
    id: 'midnight-swatter',
    url: './games/midnight-swatter/index.html',
    cover: './covers/midnight-swatter.jpg',
    featured: false,
    category: 'arcade',
    orientation: 'any',
    badge: { en: '5 LANGS', 'zh-TW': '5語言', 'zh-CN': '5语言' },
    title: {
      en: 'Midnight Swatter',
      'zh-TW': '深夜電蚊拍',
      'zh-CN': '深夜电蚊拍'
    },
    tagline: {
      en: 'Zap 5 waves of midnight mosquitoes until dawn. Hold A to zap, B to recharge, dodge fireflies!',
      'zh-TW': '按住通電橫掃5波深夜蚊群，B鍵緊急快充、避開螢火蟲，熬到天亮擊敗蚊子王！',
      'zh-CN': '按住通电横扫5波深夜蚊群，B键紧急快充、避开萤火虫，熬到天亮击败蚊子王！'
    },
    tags: {
      en: ['Arcade', 'Pixel Art', 'Boss Fight'],
      'zh-TW': ['街機', '像素', 'Boss戰'],
      'zh-CN': ['街机', '像素', 'Boss战']
    }
  },
  {
    id: 'hoof-care',
    url: './games/hoof-care/index.html',
    cover: './covers/hoof-care.jpg',
    featured: false,
    category: 'simulation',
    orientation: 'portrait',
    badge: { en: '3D ASMR', 'zh-TW': '3D 解壓', 'zh-CN': '3D 解压' },
    title: {
      en: 'Farrier: 3D Hoof Care',
      'zh-TW': '修蹄師：3D馬蹄護理',
      'zh-CN': '修蹄师：3D马蹄护理'
    },
    tagline: {
      en: 'Satisfying 3D hoof trimming & farrier simulation. Scrape mud, trim walls, rasp level, and shoe hooves.',
      'zh-TW': '寫實3D修蹄模擬與解壓護理：刮草泥、修蹄壁、削蹄底、打磨校平並釘上新蹄鐵。',
      'zh-CN': '写实3D修蹄模拟与解压护理：刮草泥、修蹄壁、削蹄底、打磨校平并钉上新蹄铁。'
    },
    tags: {
      en: ['Simulation', '3D', 'Relaxing'],
      'zh-TW': ['模擬', '3D', '解壓'],
      'zh-CN': ['模拟', '3D', '解压']
    }
  }
];
