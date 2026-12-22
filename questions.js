/* ============================================================================
   《未必故意的戀愛史》粉絲自製像素互動遊戲 — 獨立題庫與劇情走道資料檔 (questions.js)
   說明：可直接編輯此檔案來修改題目、選項、正確答案索引 (0=A, 1=B, 2=C, 3=D) 與劇情解析。
   ============================================================================ */

window.SEASONS_DATA = [
  {
    season: 1,
    roomTitle: '第一季小房間',
    roomSubtitle: '秘密經紀人與挑剔大明星',
    theme: {
      wallTop: '#5e4b3c',
      wallFace: '#856b54',
      floorA: '#ebd9be',
      floorB: '#e1ccb0',
      trim: '#f6c959'
    },
    questions: [
      {
        wall: 'left',
        index: 1,
        itemName: '經紀人證件',
        icon: 'badge',
        question: '頂級演員李偶然在外界眼中零負評，但他唯一為人詬病的缺點是什麼？',
        options: [
          '經常在片場耍大牌遲到',
          '經紀人更換極度頻繁，沒人撐得過三個月',
          '拒絕拍攝任何愛情戲碼',
          '私生活混亂常上八卦頭條'
        ],
        answer: 1,
        explanation: '李偶然表面完美溫和，私下卻極度挑剔冷漠，導致歷任經紀人都撐不過三個月便離職。'
      },
      {
        wall: 'left',
        index: 2,
        itemName: '紅色高跟鞋',
        icon: 'heel',
        question: '崔仁涉之所以應徵成為李偶然的經紀人，是為了哪位摯友？',
        options: [
          '凱文（Kevin）',
          '導演金成宇',
          '珍妮（Jenny）',
          '李偶然的母親'
        ],
        answer: 2,
        explanation: '仁涉為了幫珍妮報仇，刻意接近李偶然並蒐集他的把柄以毀掉他的事業。'
      },
      {
        wall: 'left',
        index: 3,
        itemName: '隨身筆記本',
        icon: 'postcard',
        question: '崔仁涉對李偶然的各種生活習慣與挑剔要求瞭若指掌，他對外宣稱的原因是什麼？',
        options: [
          '自己事先花錢買通了前任經紀人',
          '自己是李偶然多年的超級鐵粉',
          '自己擁有過目不忘的特殊記憶力',
          '經紀公司提供了詳細的機密手冊'
        ],
        answer: 1,
        explanation: '仁涉把所有關於李偶然的習慣與喜好都記在筆記本裡，並用「超級粉絲」的身分完美掩飾自己的真實目的。'
      },
      {
        wall: 'left',
        index: 4,
        itemName: '冰美式咖啡',
        icon: 'coffee',
        question: '面對無微不至、幾乎挑不出任何毛病的崔仁涉，李偶然最初對他的真實評價是什麼？',
        options: [
          '終於遇到這輩子最合拍的靈魂伴侶',
          '覺得他笨手笨腳很快就會被開除',
          '覺得他完美到「很可疑」，甚至一定很討厭自己',
          '懷疑他是狗仔隊派來的商業間諜'
        ],
        answer: 2,
        explanation: '敏銳的李偶然察覺到仁涉的順從背後缺乏真心，反而覺得他「完美得像個假人，其實心裡一定非常討厭自己」。'
      },
      {
        wall: 'left',
        index: 5,
        itemName: '異國明信片',
        icon: 'postcard',
        question: '崔仁涉與李偶然早在學生時期就曾有過交集，當時兩人在哪個國家生活？',
        options: [
          '英國',
          '加拿大',
          '澳洲',
          '美國'
        ],
        answer: 3,
        explanation: '兩人在學生時期同在美國生活並就讀同一所學校，這段過往成為整部作品最核心的情感伏筆。'
      },
      {
        wall: 'right',
        index: 6,
        itemName: '舊相片與書',
        icon: 'photo',
        question: '學生時期的李偶然與崔仁涉，各自使用的英文名字是什麼？',
        options: [
          '菲利普（Philip）與 彼得（Peter）',
          '亞當（Adam）與 諾亞（Noah）',
          '傑克（Jack）與 湯姆（Tom）',
          '路易（Louis）與 山姆（Sam）'
        ],
        answer: 0,
        explanation: '年少時的李偶然是耀眼的「菲利普」，而內向善良的崔仁涉則是「彼得」。'
      },
      {
        wall: 'right',
        index: 7,
        itemName: '舊書包',
        icon: 'glasses',
        question: '在珍妮的認知裡，當年的李偶然是她的白馬王子；但對「彼得」而言，菲利普其實是什麼樣的存在？',
        options: [
          '經常欺負自己的校園惡霸',
          '素未謀面的陌生學長',
          '不敢說出口、深埋心底的初戀',
          '搶走自己獎學金的競爭對手'
        ],
        answer: 2,
        explanation: '仁涉從學生時代就一直默默暗戀著菲利普，卻因為珍妮的關係與自卑感而將這份心意深深隱藏。'
      },
      {
        wall: 'right',
        index: 8,
        itemName: '劇本與紅筆',
        icon: 'badge',
        question: '在片場與日常相處中，崔仁涉的哪種特質反而越來越勾起李偶然的興趣與好奇？',
        options: [
          '總是主動對李偶然撒嬌討好',
          '工作過度周到卻又刻意保持距離、公私分明',
          '經常在片場當眾反駁李偶然的演技',
          '總是不小心把咖啡灑在李偶然身上'
        ],
        answer: 1,
        explanation: '仁涉越是禮貌疏離、只按規矩辦事，越讓習慣眾人追捧的李偶然感到挫敗與好奇，忍不住想撕開他的面具。'
      },
      {
        wall: 'right',
        index: 9,
        itemName: '醫藥箱',
        icon: 'medicine',
        question: '崔仁涉慶生喝醉時，原本只把經紀人當工具的李偶然做出了什麼反常舉動？',
        options: [
          '直接打電話叫公司換掉他',
          '丟下他一個人自己開車去片場',
          '讓計程車司機背他回自己家',
          '扣光他當月的全勤獎金'
        ],
        answer: 2,
        explanation: '第一季李偶然只在仁涉喝醉時讓司機背他回自己家。'
      },
      {
        wall: 'right',
        index: 10,
        itemName: '秘密信封',
        icon: 'envelope',
        question: '隨著第一季進入尾聲，兩人原本單純的「大明星與粉絲經紀人」關係因為什麼而開始失控？',
        options: [
          '仁涉突然中了樂透決定辭職環遊世界',
          '李偶然對仁涉的好奇轉變成產生強烈的獨佔慾',
          '經紀公司宣布破產解散',
          '李偶然決定退出演藝圈去美國念書'
        ],
        answer: 1,
        explanation: '李偶然意識到自己對仁涉的執著早已超越對普通經紀人的興趣，強勢地一步步逼近仁涉的內心。'
      }
    ],
    corridor: {
      title: '劇情走道 01 ‧ 假面粉絲與大明星的試探',
      subtitle: '沿著長廊前進，回顧第一季的經典心動瞬間',
      scenes: [
        {
          title: '名場面 I：過度完美的「超級粉絲」',
          body: '「我什麼都可以為李偶然先生做到。」\n\n帶著溫和微笑、事事周到的新經紀人崔仁涉，本以為只要扮演好狂熱粉絲就能順利完成任務；卻沒想到，越是滴水不漏的偽裝，越讓敏銳的李偶然感到興致盎然。'
        },
        {
          title: '名場面 II：慶生醉酒後的破例收留',
          body: '向來冷漠挑剔、不讓外人踏入私人空間的李偶然，在仁涉慶生喝醉時，竟破例讓計程車司機背他回自己家。\n\n在意識模糊之間，仁涉彷彿又看見了記憶裡那個耀眼卻遙不可及的少年身影。'
        },
        {
          title: '名場面 III：好奇化為強烈的獨佔慾',
          body: '一場場看似「未必故意」的肢體接觸與言語試探，讓原本清晰的界線徹底模糊。\n\n當李偶然對仁涉的好奇轉變成強烈的獨佔慾，第二季的真相風暴即將揭開序幕！'
        }
      ]
    }
  },
  {
    season: 2,
    roomTitle: '第二季小房間',
    roomSubtitle: '揭開的面具與舊日傷痕',
    theme: {
      wallTop: '#242942',
      wallFace: '#363f63',
      floorA: '#cfd7eb',
      floorB: '#bfc9e0',
      trim: '#80cbc4'
    },
    questions: [
      {
        wall: 'left',
        index: 1,
        itemName: '破碎的皇冠',
        icon: 'crown',
        question: '當李偶然發現崔仁涉並非真心崇拜他、而是懷抱特定目的接近自己時，真相揭露的關鍵是？',
        options: [
          '仁涉在夢話裡說出了全部計畫',
          '筆記本與過往的線索被揭開，偽裝徹底攤牌',
          '珍妮親自打電話向李偶然自首',
          '狗仔拍到了仁涉與競爭對手見面'
        ],
        answer: 1,
        explanation: '當所有線索串連起來，李偶然終於明白仁涉從頭到尾都在演戲，卻也因此看見了仁涉背後的真實身分。'
      },
      {
        wall: 'left',
        index: 2,
        itemName: '泛黃日記本',
        icon: 'postcard',
        question: '在過去的回憶篇中，年少的彼得之所以把對菲利普的喜歡藏在心底，最主要的原因是什麼？',
        options: [
          '因為菲利普當時已經結婚了',
          '因為彼得準備要搬家回韓國',
          '因為珍妮深愛著菲利普，彼得不想背叛摯友',
          '因為菲利普討厭戴眼鏡的人'
        ],
        answer: 2,
        explanation: '善良到近乎自我犧牲的仁涉，為了成全珍妮而選擇把自己的初戀永遠鎖進心底。'
      },
      {
        wall: 'left',
        index: 3,
        itemName: '學校儲物櫃',
        icon: 'locker',
        question: '學生時期的「菲利普」在眾人眼中高不可攀，但他面對「彼得」時其實展現了怎樣的一面？',
        options: [
          '親切的對待彼得',
          '他完全不認得彼得',
          '經常拜託彼得幫他寫全部科目的作業',
          '把彼得當成跑腿買午餐的小弟'
        ],
        answer: 1,
        explanation: '在學生時代，菲利普對彼得毫無印象。'
      },
      {
        wall: 'left',
        index: 4,
        itemName: '機票與行李箱',
        icon: 'ticket',
        question: '當李偶然徹底得知崔仁涉接近自己的真實動機後，他採取了什麼行動？',
        options: [
          '立刻報警指控仁涉商業詐欺',
          '給他一筆錢叫他永遠消失在眼前',
          '沒有放手，反而以更強勢的姿態將仁涉留在身邊',
          '召開記者會公開仁涉的背叛行為'
        ],
        answer: 2,
        explanation: '比起被欺騙的憤怒，李偶然更無法接受仁涉離開自己，因此選擇將他牢牢困在自己身邊。'
      },
      {
        wall: 'left',
        index: 5,
        itemName: '懷錶與鎖鏈',
        icon: 'watch',
        question: '崔仁涉原本打算完成任務後就抽身離開，是什麼原因讓他無法真正狠下心毀掉李偶然？',
        options: [
          '因為違約金高達一百億韓元',
          '內心深處的「彼得」依然喜歡著菲利普',
          '因為發現李偶然其實是自己的遠房親戚',
          '因為珍妮臨時改變主意取消了計畫'
        ],
        answer: 1,
        explanation: '即便理智告訴自己必須完成報仇，仁涉對李偶然的愛與心疼卻讓他一次次心軟退讓。'
      },
      {
        wall: 'right',
        index: 6,
        itemName: '電影獎盃',
        icon: 'trophy',
        question: '在第二季的演藝圈工作與私人情感拉扯中，李偶然最無法忍受崔仁涉做出什麼行為？',
        options: [
          '幫他接了太多廣告代言',
          '仁涉為了別人而委屈自己、甚至隨時準備離開的態度',
          '忘記幫他準備冰美式咖啡',
          '在片場和導演聊得太開心'
        ],
        answer: 1,
        explanation: '李偶然最痛恨的不是仁涉的謊言，而是仁涉總是把自己排在最後順位、毫不在乎自身幸福的模樣。'
      },
      {
        wall: 'right',
        index: 7,
        itemName: '威士忌酒杯',
        icon: 'whiskey',
        question: '面對崔仁涉不斷的逃避、道歉與自我否定，李偶然用什麼方式逼迫他正視彼此的關係？',
        options: [
          '假裝自己失憶忘記了一切',
          '徹底戳破他的自我欺騙，逼他承認喜歡自己',
          '故意與其他女演員傳出緋聞刺激他',
          '寫了一封長達十頁的檢討書'
        ],
        answer: 1,
        explanation: '李偶然不再允許仁涉躲在「罪人」與「經紀人」的殼裡，強硬地逼他直視自己真實的渴望。'
      },
      {
        wall: 'right',
        index: 8,
        itemName: 'OK繃與診斷書',
        icon: 'bandaid',
        question: '崔仁涉長期壓抑真實情緒並背負過往的罪惡感，這對他的身心造成了什麼影響？',
        options: [
          '變得越來越愛在片場發脾氣',
          '經常陷入過度自責、焦慮甚至身體病痛的狀態',
          '開始暴飲暴食體重直線上升',
          '決定轉行去當一名心理諮商師'
        ],
        answer: 1,
        explanation: '仁涉習慣把所有錯都攬在自己身上，長期的心理重壓讓他的身體也頻頻發出警訊。'
      },
      {
        wall: 'right',
        index: 9,
        itemName: '破碎的門',
        icon: 'brokendoor',
        question: '崔仁涉在準備離開時，李偶然怎麼進到他的屋塔房？',
        options: [
          '仁涉去開門',
          '踹破門',
          '找房東拿鑰匙',
          '門沒鎖'
        ],
        answer: 1,
        explanation: '偶然直接踹破門。'
      },
      {
        wall: 'right',
        index: 10,
        itemName: '雙人剪影畫',
        icon: 'couple',
        question: '第二季最終話結束時，李偶然與崔仁涉的關係迎來了什麼樣的重大轉變？',
        options: [
          '兩人決定從此分道揚鑣各自安好',
          '退回成完全不認識的普通同事',
          '秘密徹底攤牌，仁涉被偶然抓住',
          '仁涉辭職去當了另一位演員的經紀人'
        ],
        answer: 2,
        explanation: '經歷了劇烈的情感碰撞後，兩人終於跨越了「復仇與偽裝」的高牆。'
      }
    ],
    corridor: {
      title: '劇情走道 02 ‧ 彼得與菲利普的青春真相',
      subtitle: '走過雨夜與過往記憶，見證秘密揭開的時刻',
      scenes: [
        {
          title: '名場面 I：鎖在日記裡的少年暗戀',
          body: '美國校園的陽光下，菲利普永遠是眾人焦點，而彼得只敢在角落偷偷注視。\n\n「因為是珍妮喜歡的人，所以我不能喜歡。」這份溫柔卻殘忍的自我約束，成了兩人錯過多年的起點。'
        },
        {
          title: '名場面 II：撕開偽裝的對峙',
          body: '當所有計畫與謊言被攤在陽光下，李偶然戳破了崔仁涉的自我欺騙，逼他承認自己並非無動於衷。\n\n無法欺騙自己的心跳聲，遠比任何復仇計畫都來得震耳欲聾。'
        },
        {
          title: '名場面 III：屋塔房被踹破的門',
          body: '在崔仁涉準備收拾行李悄然離開時，李偶然直接踹破了屋塔房的門，再也不給他逃跑的機會。\n\n秘密徹底攤牌，仁涉被偶然牢牢抓住，迎向第三季的「確定故意」！'
        }
      ]
    }
  },
  {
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
        wall: 'left',
        index: 1,
        itemName: '電影',
        icon: 'movie',
        question: '在聚餐事件後，李偶然帶崔仁涉去哪裡？',
        options: [
          '遊樂園',
          '電影院',
          '拍戲片場',
          '攝影棚'
        ],
        answer: 1,
        explanation: '李偶然在聚餐聽到仁涉想去看電影。'
      },
      {
        wall: 'left',
        index: 2,
        itemName: '咖啡',
        icon: 'coffee',
        question: '李偶然撞見咖啡廳店員向崔仁涉索要電話，提到崔仁涉被告白的次數是幾次？',
        options: [
          '2次',
          '3次',
          '4次',
          '5次'
        ],
        answer: 1,
        explanation: '李偶然的算法崔仁涉被告白3次。'
      },
      {
        wall: 'left',
        index: 3,
        itemName: '汽車',
        icon: 'car',
        question: '在擦撞事故後，李偶然警告崔仁涉不要接近的女生中，哪一個也有去夏威夷？',
        options: [
          '金海信',
          '李多英',
          '尹雅琳',
          '咖啡廳店員'
        ],
        answer: 1,
        explanation: '李多英因為工作有一起去。'
      },
      {
        wall: 'left',
        index: 4,
        itemName: '診斷書',
        icon: 'report',
        question: '李偶然向崔仁涉坦白自己有什麼性格？',
        options: [
          'ADD',
          'APD',
          'ADHD',
          'ADSL'
        ],
        answer: 1,
        explanation: '李偶然坦白自己有反社會人格障礙（APD）。'
      },
      {
        wall: 'left',
        index: 5,
        itemName: '碎掉的蛋糕',
        icon: 'smashedcake',
        question: '崔仁涉在夏威夷篇跑出去買什麼後來被砸爛？',
        options: [
          '磚頭',
          '蛋糕',
          '衣服',
          '杯子'
        ],
        answer: 1,
        explanation: '仁涉看到是偶然的生日跑去買蛋糕，結果被砸爛。'
      },
      {
        wall: 'right',
        index: 6,
        itemName: '汽車',
        icon: 'car',
        question: '從夏威夷回韓國的車上，李偶然叫金代表什麼？',
        options: [
          '社長大人',
          '爸爸',
          '混蛋',
          '哥哥'
        ],
        answer: 1,
        explanation: '李偶然對社長打賭如果跟仁涉交往就叫他爸爸。'
      },
      {
        wall: 'right',
        index: 7,
        itemName: '含羞草',
        icon: 'mimosa',
        question: '崔仁涉為了取回什麼才回屋塔房？',
        options: [
          '向日葵',
          '含羞草',
          '玫瑰花',
          '薰衣草'
        ],
        answer: 1,
        explanation: '仁涉為了取回含羞草才回去。'
      },
      {
        wall: 'right',
        index: 8,
        itemName: '刀子',
        icon: 'knife',
        question: '崔仁涉被誤會拿走什麼導致被刺傷？',
        options: [
          '禮物',
          '信件',
          '衣服',
          '手錶'
        ],
        answer: 1,
        explanation: '私生粉以為仁涉把自己的信都拿走一怒之下刺傷仁涉。'
      },
      {
        wall: 'right',
        index: 9,
        itemName: '照片',
        icon: 'photo',
        question: '李偶然在轉交給崔仁涉照片背面寫了什麼？',
        options: [
          'I love you',
          'Enjoy your vacation',
          'Keep a memory green',
          "You're my today and all of my tomorrows"
        ],
        answer: 1,
        explanation: 'Enjoy your vacation'
      },
      {
        wall: 'right',
        index: 10,
        itemName: '確定故意的書封',
        icon: 'sunmoon',
        question: '縱觀全三季，為什麼故事會從《未必故意的戀愛史》走向《確定故意的戀愛史》？',
        options: [
          '因為出版社編輯覺得改名字比較好賣',
          '從最初帶有目的的「非本意接近」，變成「明知故犯、堅定選擇彼此的愛」',
          '因為李偶然不小心簽錯了演出合約',
          '因為兩人在拍戲時不小心假戲真做'
        ],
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
  }
];