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
    nameZh: '菲利浦 (Philip)',
    nameKo: '필립',
    roleZh: '白馬王子',
    roleKo: '프린스',
    descZh: '眾人眼中的白馬王子，每天都有不同女生想成為他法拉利的副駕。',
    descKo: '화려한 존재감과 여유를 지닌 인기남.',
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
    nameZh: '小彼得 (Peter)',
    nameKo: '피터',
    roleZh: '純真追夢者',
    roleKo: '피터',
    descZh: '大眼單純的小彼得，脆弱又擁有許多夢想。',
    descKo: '맑은 눈과 여린 마음, 많은 꿈을 품은 인물.',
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
