/* ============================================================================
   魔王問題挑戰題庫 (boseStage.js)
   說明：選項皆採 3 選 1；進入 BossStage.html 時會隨機抽選 5 題。
   ============================================================================ */

window.BOSS_STAGE_DATA = {
  title: '魔王問題挑戰',
  timeLimitSec: 50,
  questionCount: 5,
  questions: [
    {
      id: 'Q1',
      question: '在仁涉的屋塔房(Season 1挑戰)背景出現的詩句出處?',
      options: [
        'Das Stunden-Buch (Rainer Maria Rilke)',
        'The Wind Among the Reeds (W. B. Yeats)',
        'Der Teppich des Lebens und die Lieder von Traum und Tod(Stefan George)'
      ],
      answer: 0
    },
    {
      id: 'Q2',
      question: '在李偶然的房間(Season 2挑戰)背景出現的詩句出處?',
      options: [
        'Das Buch der Bilder (Rainer Maria Rilke)',
        'Verses About the Beautiful Lady (Alexander Blok)',
        'Album de vers anciens (Paul Valéry)'
      ],
      answer: 0
    },
    {
      id: 'Q3',
      question: '在仁涉的屋塔房(Season 1挑戰)背景出現的詩句，出自哪一個周邊',
      options: [
        'ACO廣播劇',
        'Mofun聖誕快樂香氛蠟燭',
        'BNND彼得日記本'
      ],
      answer: 0
    },
    {
      id: 'Q4',
      question: '在李偶然的房間(Season 2挑戰)背景出現的詩句，出自哪一個周邊?',
      options: [
        'ACO廣播劇',
        'Mofun聖誕快樂香氛蠟燭',
        'BNND彼得日記本'
      ],
      answer: 2
    },
    {
      id: 'Q5',
      question: '下面哪一個是李偶然會聽的歌?',
      options: [
        'Dmitri Shostakovich:Waltz No. 2',
        'Johann Strauss II:An der schönen blauen Donau',
        'Frédéric Chopin:Minute Waltz'
      ],
      answer: 0
    },
    {
      id: 'Q6',
      question: '偶然和仁涉聖誕快樂香氛蠟燭香調的MIDDLE?',
      options: [
        'Bergamot',
        'Iris, Lily, Rose',
        'Musk, Cedarwood, Agarwood'
      ],
      answer: 1
    },
    {
      id: 'Q7',
      question: `給仁涉
聽說聖誕老人只會去找乖孩子，所以呢，如果今天那傢伙不來話—我就親自去找你吧^^
Merry Christmas
其中，???是下列哪一個`,
      options: [
        '乖孩子',
        '好孩子',
        '小朋友'
      ],
      answer: 1
    },
    {
      id: 'Q8',
      question: '香水Enjoy your vacation香調的MIDDLE?',
      options: [
        'Pink Pepper, Aldehydes',
        'Peony, Violet, Orange Flower',
        'Musk, Sandalwood'
      ],
      answer: 1
    },
    {
      id: 'Q9',
      question: '香水Keep a memory green香調的MIDDLE?',
      options: [
        'Bergamot, Cardamom, Clove',
        'Neroli, Jasmine, Rose',
        'Cedarwood, Sandalwood'
      ],
      answer: 1
    },
    {
      id: 'Q10',
      question: '仁涉進JN娛樂的個人資料中，多益幾分?',
      options: [
        '800',
        '850',
        '990'
      ],
      answer: 0
    }
    // 你可以在這裡繼續往下加題目，每次進入會隨機抽 5 題
  ]
};
