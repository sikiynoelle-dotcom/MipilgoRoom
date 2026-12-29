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
      question: '在仁涉的屋塔房出現的詩句是什麼?',
      options: [
        'Das Stunden-Buch (Rainer Maria Rilke)',
        'The Wind Among the Reeds (W. B. Yeats)',
        'Der Teppich des Lebens und die Lieder von Traum und Tod(Stefan George)'
      ],
      answer: 0
    },
    {
      id: 'Q2',
      question: '從夏威夷回韓國的車上，李偶然兌現賭約叫金代表什麼?',
      options: [
        '社長大人',
        '爸爸',
        '代表'
      ],
      answer: 1
    },
    {
      id: 'Q3',
      question: '李偶然在轉交給崔仁涉的照片背面寫了哪句話?',
      options: [
        'I love you',
        'Enjoy your vacation',
        'Keep a memory green'
      ],
      answer: 1
    },
    {
      id: 'Q4',
      question: '崔仁涉為了取回什麼才回到屋塔房?',
      options: [
        '向日葵',
        '含羞草',
        '薰衣草'
      ],
      answer: 1
    },
    {
      id: 'Q5',
      question: '李偶然向崔仁涉坦白自己有什麼性格?',
      options: [
        'APD',
        'ADHD',
        'ADSL'
      ],
      answer: 0
    }
    // 你可以在這裡繼續往下加題目，每次進入會隨機抽 5 題
  ]
};