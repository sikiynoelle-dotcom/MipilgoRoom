/* ============================================================================
   第三季題庫檔 (season3.js)
   擴充方式：只要在 questions 陣列裡繼續往下加物件，進入第三季小房間時會自動
             隨機抽取 10 題（前 5 題放左牆、後 5 題放右牆）！
   ============================================================================ */

window.SEASON_3_DATA = {
  season: 3,
  roomTitle: '第三季小房間',
  roomSubtitle: '確定故意的真心與並肩前行',
  theme: {
    wallTop: '#5e3447',
    wallFace: '#874c66',
    floorA: '#fae3e8',
    floorB: '#f2d3db',
    trim: '#f6c959'
  },
  questions: [
    {
      itemName: '電影',
      icon: 'movie',
      question: '在聚餐事件後，李偶然帶崔仁涉去哪裡？',
      options: ['遊樂園', '電影院', '拍戲片場', '攝影棚'],
      answer: 1,
      explanation: '李偶然在聚餐聽到仁涉想去看電影。'
    },
    {
      itemName: '咖啡',
      icon: 'coffee',
      question: '李偶然撞見咖啡廳店員向崔仁涉索要電話，提到崔仁涉被告白的次數是幾次？',
      options: ['2次', '3次', '4次', '5次'],
      answer: 1,
      explanation: '李偶然的算法崔仁涉被告白3次。'
    },
    {
      itemName: '汽車',
      icon: 'car',
      question: '在擦撞事故後，李偶然警告崔仁涉不要接近的女生中，哪一個也有去夏威夷？',
      options: ['金海信', '李多英', '尹雅琳', '咖啡廳店員'],
      answer: 1,
      explanation: '李多英因為工作有一起去。'
    },
    {
      itemName: '診斷書',
      icon: 'report',
      question: '李偶然向崔仁涉坦白自己有什麼性格？',
      options: ['ADD', 'APD', 'ADHD', 'ADSL'],
      answer: 1,
      explanation: '李偶然坦白自己有反社會人格障礙（APD）。'
    },
    {
      itemName: '碎掉的蛋糕',
      icon: 'smashedcake',
      question: '崔仁涉在夏威夷篇跑出去買什麼後來被砸爛？',
      options: ['磚頭', '蛋糕', '衣服', '杯子'],
      answer: 1,
      explanation: '仁涉看到是偶然的生日跑去買蛋糕，結果被砸爛。'
    },
    {
      itemName: '汽車',
      icon: 'car',
      question: '從夏威夷回韓國的車上，李偶然叫金代表什麼？',
      options: ['社長大人', '爸爸', '混蛋', '哥哥'],
      answer: 1,
      explanation: '李偶然對社長打賭如果跟仁涉交往就叫他爸爸。'
    },
    {
      itemName: '含羞草',
      icon: 'mimosa',
      question: '崔仁涉為了取回什麼才回屋塔房？',
      options: ['向日葵', '含羞草', '玫瑰花', '薰衣草'],
      answer: 1,
      explanation: '仁涉為了取回含羞草才回去。'
    },
    {
      itemName: '刀子',
      icon: 'knife',
      question: '崔仁涉被誤會拿走什麼導致被刺傷？',
      options: ['禮物', '信件', '衣服', '手錶'],
      answer: 1,
      explanation: '私生粉以為仁涉把自己的信都拿走一怒之下刺傷仁涉。'
    },
    {
      itemName: '照片',
      icon: 'photo',
      question: '李偶然在轉交給崔仁涉照片背面寫了什麼？',
      options: ['I love you', 'Enjoy your vacation', 'Keep a memory green', "You're my today and all of my tomorrows"],
      answer: 1,
      explanation: 'Enjoy your vacation'
    },
    {
      itemName: '確定故意的書封',
      icon: 'sunmoon',
      question: '縱觀全三季，為什麼故事會從《未必故意的戀愛史》走向《確定故意的戀愛史》？',
      options: ['因為出版社編輯覺得改名字比較好賣', '從最初帶有目的的「非本意接近」，變成「明知故犯、堅定選擇彼此的愛」', '因為李偶然不小心簽錯了演出合約', '因為兩人在拍戲時不小心假戲真做'],
      answer: 1,
      explanation: '起初的接近或許帶著「未必故意」的試探與目的，但最終每一次心動與選擇，全都是「確定故意」的深愛！'
    }
  ],
  corridor: {
    title: '劇情走道 03 ‧ 確定故意的戀愛史（結局紀念館）',
    subtitle: '走過最後一段星光長廊，領取你的全通關紀念證書！',
    scenes: [
      {
        title: '名場面 I：夏威夷的坦白與生日蛋糕',
        body: '李偶然向崔仁涉坦白了自己擁有 APD 的性格，而得知當天是偶然生日的仁涉跑出去買了蛋糕。\n\n回韓國的車上，兌現賭約的李偶然甚至開口叫了金代表一聲「爸爸」！'
      },
      {
        title: '名場面 II：含羞草與照片背面的留言',
        body: '為了取回心愛的含羞草而回到屋塔房，卻意外捲入私生粉誤會信件被拿走而刺傷的事件。\n\n經歷驚險風波後，李偶然轉交給仁涉的照片背面，寫著溫柔的「Enjoy your vacation」。'
      },
      {
        title: '名場面 III：未必故意 ➔ 確定故意',
        body: '所有的相遇或許始於「未必故意」，但往後餘生的每一次牽手、每一次擁抱，全都是我們「確定故意」的選擇。\n\n恭喜你完成全三季記憶展間探索！'
      }
    ]
  }
};