/* ============================================================================
   第三季題庫檔 (season3.js)
   擴充方式：只要在 questions 陣列裡繼續往下加物件，進入第三季小房間時會自動
             隨機抽取 10 題（前 5 題放左牆、後 5 題放右牆）！
   ============================================================================ */

window.SEASON_3_DATA = {
  season: 3,
  roomTitle: '夏威夷沙灘',
  roomSubtitle: '未必故意的真心與並肩前行',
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
      itemName: '植物',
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
      itemName: '未必故意的書封',
      icon: 'sunmoon',
      question: '縱觀全三季，為什麼故事會從《未必故意的戀愛史》走向《確定故意的戀愛史》？',
      options: ['因為出版社編輯覺得改名字比較好賣', '從最初帶有目的的「非本意接近」，變成「明知故犯、堅定選擇彼此的愛」', '因為李偶然不小心簽錯了演出合約', '因為兩人在拍戲時不小心假戲真做'],
      answer: 1,
      explanation: '起初的接近或許帶著「未必故意」的試探與目的，但最終每一次心動與選擇，全都是「確定故意」的深愛！'
    },
    {
      itemName: '電影',
      icon: 'movie',
      question: '李偶然帶崔仁涉看哪種類型的電影？',
      options: ['科幻片', '奇幻冒險', '恐怖驚悚', '文藝愛情'],
      answer: 2,
      explanation: '李偶然半夜帶崔仁涉看恐怖電影...'
    },
    {
      itemName: '汽車',
      icon: 'car',
      question: '從電影院回到車上，汽車發生什麼事？',
      options: ['車窗被打破', '被別台車撞', '輪胎被刺破', '車漆被惡意刮掉'],
      answer: 2,
      explanation: '冒雨回到停車場，他們卻因為汽車輪胎被刺破導致只能回到車內躲雨。'
    },
    {
      itemName: '意外',
      icon: 'accident',
      question: '從咖啡廳離開的路上被惡意追撞事件中，李偶然為了什麼事而生氣？',
      options: ['崔仁涉被對方抓住領子又打頭', '崔仁涉不願意李偶然幫忙處理', '汽車維修費很貴', '被惡意威脅'],
      answer: 0,
      explanation: '李偶然看到製造車禍方對崔仁涉抓住領子又打頭馬上下車，回到車上對崔仁涉說"如果想惹我，就當著我的面讓人抓住領子挨打吧!"。'
    },
    {
      itemName: '衣服',
      icon: 'closes',
      question: '在幫崔仁涉買衣服的時候，李偶然不滿意什麼？',
      options: ['店員想幫崔仁涉挑衣服', '店員纏著李偶然簽名', '崔仁涉不想買衣服', '店裡的衣服都不適合崔仁涉'],
      answer: 0,
      explanation: '李偶然不滿意店員幫崔仁涉挑衣服，他主張崔仁涉的衣服要由自己親自挑。'
    },
    {
      itemName: '等待',
      icon: 'waiting',
      question: '在賣場時，李偶然臨時被編輯長約去討論拍攝事情的期間，崔仁涉在做什麼？',
      options: ['崔仁涉一起去聽拍攝事宜', '崔仁涉去書店看書', '崔仁涉去逛街', '崔仁涉去咖啡廳喝咖啡等待'],
      answer: 1,
      explanation: '崔仁涉等待期間去書店看夏威夷旅遊書。'
    },
    {
      itemName: '旅行',
      icon: 'travel',
      question: '去夏威夷是崔仁涉第幾次旅行？',
      options: ['第一次', '第二次', '第十次', '數不清次數'],
      answer: 0,
      explanation: '因為身體不好，崔仁涉幾乎都待在家裡，去夏威夷是人生第一次旅行。'
    },
    {
      itemName: '游泳',
      icon: 'swim',
      question: '崔仁涉為什麼不喜歡游泳？',
      options: ['他是旱鴨子', '不想被看到心臟手術疤痕', '沒有合適的泳褲', '李偶然不讓他下水'],
      answer: 1,
      explanation: '因為手術疤痕的關係，崔仁涉不游泳也不去大眾澡堂。'
    },
    {
      itemName: '陽台',
      icon: 'Balcony',
      question: '在夏威夷，崔仁涉在李偶然的陽台看到什麼？',
      options: ['絕美的海景', '星光閃閃的銀河', '超大月亮', '雨後的彩虹'],
      answer: 3,
      explanation: '李偶然想讓崔仁涉看到雨後的巨大彩虹，叫喚仁涉到陽台。'
    },
    {
      itemName: '發瘋',
      icon: 'crazy',
      question: '李偶然為什麼在夏威夷發瘋？',
      options: ['崔仁涉被刺傷', '以為崔仁涉離開', '崔仁涉被找麻煩', '崔仁涉被其他人告白'],
      answer: 1,
      explanation: '李偶然以為崔仁涉離開，到處尋找崔仁涉時感受到滿滿的絕望。'
    },
    {
      itemName: '理由',
      icon: 'reason',
      question: '李偶然找什麼理由順理成章得到去美國見崔仁涉的機會？',
      options: ['有私事要處理', '去海外拍攝雜誌', '故意製造車禍', '壓力太大旅遊放鬆'],
      answer: 2,
      explanation: '為了到美國見崔仁涉，李偶然設計車禍讓自己得到完美的休假空檔。'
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
