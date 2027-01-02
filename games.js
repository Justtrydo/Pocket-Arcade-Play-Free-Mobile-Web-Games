// Pocket Arcade — Game Catalog
// To add a new game:
// 1. Put your built HTML5 game folder inside ./games/<game-id>/ (with index.html inside)
// 2. Put a 16:9 cover image inside ./covers/<game-id>.jpg
// 3. Add a new entry to window.ARCADE_GAMES below!

window.ARCADE_GAMES = [
  {
    id: 'solo-meal-cafe',
    url: './games/solo-meal-cafe/index.html',
    cover: './covers/solo-meal-cafe.jpg',
    featured: true,
    category: 'simulation',
    orientation: 'portrait',
    badge: { en: 'NEW · 3 LANGS', 'zh-TW': '新作 · 3語言', 'zh-CN': '新作 · 3语言' },
    title: {
      en: 'Solo Meal Café',
      'zh-TW': '一人食',
      'zh-CN': '一人食'
    },
    tagline: {
      en: 'Cozy hand-drawn clicker: enjoy ramen, rice bowls, steaks, fried chicken & iced drinks bite by bite!',
      'zh-TW': '治癒系手繪風點擊料理：拉麵、肥牛飯、西餐排餐、炸雞與冰飲，一口一口吃光光！',
      'zh-CN': '治愈系手绘风点击料理：拉面、肥牛饭、西餐排餐、炸鸡与冰饮，一口一口吃光光！'
    },
    tags: {
      en: ['Cozy', 'Clicker', 'Food'],
      'zh-TW': ['治癒', '點擊', '料理'],
      'zh-CN': ['治愈', '点击', '料理']
    }
  },
  {
    id: 'roti-canai-master',
    url: './games/roti-canai-master/index.html',
    cover: './covers/roti-canai-master.jpg',
    featured: false,
    category: 'arcade',
    orientation: 'any',
    badge: { en: '5 LANGS', 'zh-TW': '5語言', 'zh-CN': '5语言' },
    title: {
      en: 'Roti Canai Master',
      'zh-TW': '印度飛餅大師',
      'zh-CN': '印度飞饼大师'
    },
    tagline: {
      en: 'Catch flying roti across Easy / Medium / Hard, then beat Hard to unlock the Hidden Boss Toss level!',
      'zh-TW': '挑戰簡單／中等／困難接餅關卡，通關困難即可解鎖隱藏關「老闆甩餅」，預判風向拋給隊友！',
      'zh-CN': '挑战简单／中等／困难接饼关卡，通关困难即可解锁隐藏关「老板抛饼」，预判风向抛给队友！'
    },
    tags: {
      en: ['Arcade', 'WASD', 'Mamak'],
      'zh-TW': ['街機', 'WASD', '嘛嘛檔'],
      'zh-CN': ['街机', 'WASD', '嘛嘛档']
    }
  },
  {
    id: 'cny-hotpot-bbq-3d',
    url: './games/cny-hotpot-bbq-3d/index.html',
    cover: './covers/cozy-window-hotpot-bbq-cover.jpg',
    featured: false,
    category: 'simulation',
    orientation: 'any',
    badge: { en: '3D VOXEL · 5 LANGS', 'zh-TW': '3D 體素 · 5語言', 'zh-CN': '3D 体素 · 5语言' },
    title: {
      en: 'Cozy Window Hotpot & BBQ',
      'zh-TW': '窗邊暖鍋燒烤（新年版）',
      'zh-CN': '窗边暖锅烧烤（新年版）'
    },
    tagline: {
      en: 'Relaxing 3D voxel cooking sim: 6 broths, 35+ hotpot & BBQ items, mandarins, 0% drinks, fireworks & 5 cats!',
      'zh-TW': '治癒系3D體素點擊料理：6種鍋底、35+火鍋與燒烤食材、沙糖桔、無酒精飲料、煙花與5隻貓咪！',
      'zh-CN': '治愈系3D体素点击料理：6种锅底、35+火锅与烧烤食材、沙糖桔、无酒精饮料、烟花与5只猫咪！'
    },
    tags: {
      en: ['Cozy', '3D Voxel', 'Cooking'],
      'zh-TW': ['治癒', '3D體素', '料理'],
      'zh-CN': ['治愈', '3D体素', '料理']
    }
  },
  {
    id: 'late-lah-malaysia',
    url: './games/late-lah-malaysia/index.html',
    cover: './covers/late-lah-malaysia.jpg',
    featured: false,
    category: 'arcade',
    orientation: 'any',
    badge: { en: '5 LANGS', 'zh-TW': '5語言', 'zh-CN': '5语言' },
    title: {
      en: 'Late Lah! — Malaysia Rush',
      'zh-TW': '要遲到了啦！— 馬來西亞趕課大作戰',
      'zh-CN': '要迟到了啦！— 马来西亚赶课大作战'
    },
    tagline: {
      en: 'WASD rush from Secondary School → 17yo JPJ Test (Bukit & Parking) → University → Working Life jam!',
      'zh-TW': '用WASD從中學一路衝刺：17歲JPJ考車（上坡起步/停車）→ 大學 → 社會上班大塞車與TNG收費站！',
      'zh-CN': '用WASD从中学一路冲刺：17岁JPJ考车（上坡起步/停车）→ 大学 → 社会上班大堵车与TNG收费站！'
    },
    tags: {
      en: ['Arcade', 'WASD', 'JPJ Test'],
      'zh-TW': ['街機', 'WASD', 'JPJ考車'],
      'zh-CN': ['街机', 'WASD', 'JPJ考车']
    }
  },
  {
    id: 'smash-lah-badminton',
    url: './games/smash-lah-badminton/index.html',
    cover: './covers/smash-lah-badminton.jpg',
    featured: false,
    category: 'sports',
    orientation: 'any',
    badge: { en: '5 LANGS', 'zh-TW': '5語言', 'zh-CN': '5语言' },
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
