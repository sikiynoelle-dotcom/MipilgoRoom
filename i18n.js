(function () {
  const STORAGE_KEY = 'pixel_gallery_lang';
  const DICT = {
    zh: {
      lobbyBadge: 'MAIN ENTRY ‧ 總入口大廳',
      lobbyTitle: '像素記憶展間 ✦ 章節選單',
      lobbySub: '選擇你想進入的作品章節',
      ch1Btn: '🚪 進入章節 01：《未必故意的戀愛史》（S1～S3 記憶展間）',
      ch2Btn: '🔒 章節 02（擴充預留中...）',
      archNote: '架構說明：index.html（總入口）➔ 2D 主展間 / S1 3D 房間 ➔ 動態載入各季 JS 題庫'
    },
    ko: {
      lobbyBadge: 'MAIN ENTRY ‧ 메인 로비',
      lobbyTitle: '픽셀 기억 전시관 ✦ 챕터 선택',
      lobbySub: '입장할 챕터를 선택하세요',
      ch1Btn: '🚪 챕터 01 입장: 《미필적 고의에 의한 연애사》 (S1~S3)',
      ch2Btn: '🔒 챕터 02 (준비 중...)',
      archNote: '구조: index.html (로비) ➔ 2D 전시관 / S1 3D 방 ➔ 시즌별 JS 퀴즈 로드'
    }
  };

  window.getCurrentLang = function () {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'zh';
    } catch (e) {
      return 'zh';
    }
  };

  window.setCurrentLang = function (lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang === 'ko' ? 'ko' : 'zh');
    } catch (e) {}
  };

  window.t = function (key) {
    const lang = window.getCurrentLang();
    return (DICT[lang] && DICT[lang][key]) || key;
  };
})();