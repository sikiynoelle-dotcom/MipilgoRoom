/* ============================================================================
   보스 문제 도전 퀴즈 뱅크 (boseStage_ko.js)
   설명: 모든 문항은 3지선다이며, BossStage.html 진입 시 무작위 5문제가 출제됩니다.
   ============================================================================ */

window.BOSS_STAGE_DATA_KO = {
  title: '보스 문제 도전',
  timeLimitSec: 50,
  questionCount: 5,
  questions: [
    {
      id: 'Q1',
      question: '인섭의 옥탑방(Season 1 도전) 배경에 등장하는 시구의 출처는?',
      options: [
        'Das Stunden-Buch (Rainer Maria Rilke)',
        'The Wind Among the Reeds (W. B. Yeats)',
        'Der Teppich des Lebens und die Lieder von Traum und Tod(Stefan George)'
      ],
      answer: 0
    },
    {
      id: 'Q2',
      question: '이우연의 방(Season 2 도전) 배경에 등장하는 시구의 출처는?',
      options: [
        'Das Buch der Bilder (Rainer Maria Rilke)',
        'Verses About the Beautiful Lady (Alexander Blok)',
        'Album de vers anciens (Paul Valéry)'
      ],
      answer: 0
    },
    {
      id: 'Q3',
      question: '인섭의 옥탑방(Season 1 도전) 배경에 등장하는 시구는 어느 굿즈에서 나온 것일까요?',
      options: [
        'ACO 오디오 드라마',
        '모펀 메리 크리스마스 향초',
        'BNND 피터 다이어리'
      ],
      answer: 0
    },
    {
      id: 'Q4',
      question: '이우연의 방(Season 2 도전) 배경에 등장하는 시구는 어느 굿즈에서 나온 것일까요?',
      options: [
        'ACO 오디오 드라마',
        '모펀 메리 크리스마스 향초',
        'BNND 피터 다이어리'
      ],
      answer: 2
    },
    {
      id: 'Q5',
      question: '다음 중 이우연이 들을 법한 곡은 무엇일까요?',
      options: [
        'Dmitri Shostakovich:Waltz No. 2',
        'Johann Strauss II:An der schönen blauen Donau',
        'Frédéric Chopin:Minute Waltz'
      ],
      answer: 0
    },
    {
      id: 'Q6',
      question: '우연과 인섭 메리 크리스마스 향초의 미들 노트(MIDDLE)는?',
      options: [
        'Bergamot',
        'Iris, Lily, Rose',
        'Musk, Cedarwood, Agarwood'
      ],
      answer: 1
    },
    {
      id: 'Q7',
      question: `인섭 씨에게
???? 에게는 산타가 찾아간다고 하던데, 혹시 오늘 그새X 안 오면 제가 대신 찾아갈게요^^
Merry Christmas.
여기서 ???에 들어갈 말은 무엇일까요?`,
      options: [
        '착한 아이',
        '착한 사람',
        '어린이'
      ],
      answer: 1
    },
    {
      id: 'Q8',
      question: '향수 Enjoy your vacation의 미들 노트(MIDDLE)는?',
      options: [
        'Pink Pepper, Aldehydes',
        'Peony, Violet, Orange Flower',
        'Musk, Sandalwood'
      ],
      answer: 1
    },
    {
      id: 'Q9',
      question: '향수 Keep a memory green의 미들 노트(MIDDLE)는?',
      options: [
        'Bergamot, Cardamom, Clove',
        'Neroli, Jasmine, Rose',
        'Cedarwood, Sandalwood'
      ],
      answer: 1
    },
    {
      id: 'Q10',
      question: '인섭이 JN엔터테인먼트에 입사할 때 프로필에 적힌 토익 점수는?',
      options: [
        '800',
        '850',
        '990'
      ],
      answer: 0
    }
    // 이후 문항을 추가할 때는 boseStage.js와 번호 및 answer 인덱스를 맞춰 주세요.
  ]
};
