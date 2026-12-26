/* ============================================================================
   《未必故意的戀愛史》3D 展間專用化身設定檔 (avatars_3d.js)
   對應圖片：
   - ./img/avatar_wooyeon.png (李偶然)
   - ./img/avatar_inseop.png  (崔仁涉)
   - ./img/avatar_philip.png  (菲利浦)
   - ./img/avatar_peter.png   (小彼得)
   ============================================================================ */

window.AVATAR_3D_POOL = [
  {
    avatarId: '0',
    id: 'wooyeon',
    imageUrl: './img/avatar_wooyeon.png',
    defaultNameZh: '磚頭',
    defaultNameKo: '벽돌',
    nameZh: '大明星李偶然',
    nameKo: '이우연',
    roleZh: '頂級演員',
    roleKo: '톱스타 배우',
    descZh: '深咖啡色頭髮、白 T 恤外搭敞開的黑色西裝外套與黑長褲，表面從容紳士，私下卻極具佔有慾。',
    descKo: '여유로운 젠틀맨 같지만 내면에는 강한 집착과 소유욕을 품은 톱스타.',
    rig3d: {
      spriteSize: 1.52,
      baseYRatio: 0.34,
      shadowWidthRatio: 0.58,
      shadowHeightRatio: 0.22,
      walkHopAmp: 0.06,
      walkSpeed: 0.045
    }
  },
  {
    avatarId: '1',
    id: 'inseop',
    imageUrl: './img/avatar_inseop.png',
    defaultNameZh: '仁涉的筆記本',
    defaultNameKo: '인섭의 노트',
    nameZh: '經紀人崔仁涉',
    nameKo: '최인섭',
    roleZh: '隨行經紀人',
    roleKo: '매니저',
    descZh: '褐色頭髮且個性拘謹，目標成為沒存在感、期滿被開除的經紀人，完美掌握偶然所有喜好。',
    descKo: '신중하고 절제된 성격으로 우연의 취향과 동선을 완벽히 파악하는 매니저.',
    rig3d: {
      spriteSize: 1.52,
      baseYRatio: 0.34,
      shadowWidthRatio: 0.58,
      shadowHeightRatio: 0.22,
      walkHopAmp: 0.055,
      walkSpeed: 0.045
    }
  },
  {
    avatarId: '2',
    id: 'philip',
    imageUrl: './img/avatar_philip.png',
    defaultNameZh: '橄欖球',
    defaultNameKo: '럭비공',
    nameZh: '菲利浦 (Philip)',
    nameKo: '필립',
    roleZh: '王子',
    roleKo: '왕자',
    descZh: '有錢貴公子、球隊四分衛，每天都有女生搶搭他的法拉利。',
    descKo: '부잣집 도련님이자 미식축구 쿼터백으로, 매일 여자들이 페라리 조수석을 노리는 인물.',
    rig3d: {
      spriteSize: 1.52,
      baseYRatio: 0.34,
      shadowWidthRatio: 0.58,
      shadowHeightRatio: 0.22,
      walkHopAmp: 0.06,
      walkSpeed: 0.047
    }
  },
  {
    avatarId: '3',
    id: 'peter',
    imageUrl: './img/avatar_peter.png',
    defaultNameZh: '彼得日記',
    defaultNameKo: '피터의 일기',
    nameZh: '小彼得 (Peter)',
    nameKo: '피터',
    roleZh: '體弱東方人，等待心臟手術中',
    roleKo: '심장 수술을 기다리는 허약한 동양인',
    descZh: '大眼單純的小彼得，體弱東方人，等待心臟手術中。',
    descKo: '큰 눈과 여린 마음을 지닌, 심장 수술을 기다리는 허약한 동양인.',
    rig3d: {
      spriteSize: 1.48,
      baseYRatio: 0.34,
      shadowWidthRatio: 0.56,
      shadowHeightRatio: 0.21,
      walkHopAmp: 0.068,
      walkSpeed: 0.046
    }
  }
];

window.getAvatar3DByKey = function getAvatar3DByKey(key) {
  const k = String(key ?? '0');
  return (
    window.AVATAR_3D_POOL.find((item) => item.avatarId === k || item.id === k) ||
    window.AVATAR_3D_POOL[0]
  );
};
