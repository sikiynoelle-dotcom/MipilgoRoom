/* ============================================================================
 * 3D 化身設定檔 (avatars_3d.js)
 * 支援單張備援 imageUrl 與 4 向貼圖 directions (front / left / right / back)
 * ============================================================================ */
(function () {
  const AVATARS_3D = [
    {
      avatarId: '0',
      id: 'wooyeon',
      nameZh: '大明星李偶然',
      nameKo: '이우연',
      roleZh: '頂級演員',
      roleKo: '톱배우',
      descZh: '深咖啡色頭髮、白 T 恤外搭敞開的黑色西裝外套與黑長褲，表面從容紳士，私下卻極具佔有慾。',
      descKo: '짙은 갈색 머리에 흰 티셔츠와 검은 재킷 차림. 겉으로는 여유롭지만 내면은 집착이 강한 톱배우.',
      imageUrl: './img/avatar_wooyeon_front.png',
      directions: {
        front: './img/avatar_wooyeon_front.png',
        left:  './img/avatar_wooyeon_left.png',
        right: './img/avatar_wooyeon_right.png',
        back:  './img/avatar_wooyeon_back.png'
      },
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
      nameZh: '經紀人崔仁涉',
      nameKo: '최인섭',
      roleZh: '經紀人',
      roleKo: '매니저',
      descZh: '褐色頭髮且個性拘謹，鼻樑上有細緻雀斑，完美掌握偶然所有喜好。',
      descKo: '갈색 머리와 단정한 성격, 콧등의 주근깨가 특징인 매니저.',
      imageUrl: './img/avatar_inseop_front.png',
      directions: {
        front: './img/avatar_inseop_front.png',
        left:  './img/avatar_inseop_left.png',
        right: './img/avatar_inseop_right.png',
        back:  './img/avatar_inseop_back.png'
      },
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
      nameZh: '菲利浦 (Philip)',
      nameKo: '필립',
      roleZh: '焦點人物',
      roleKo: '인물',
      descZh: '眾人眼中的白馬王子，俐落有型。',
      descKo: '모두의 시선을 끄는 세련된 인물.',
      imageUrl: './img/avatar_philip_front.png',
      directions: {
        front: './img/avatar_philip_front.png',
        left:  './img/avatar_philip_left.png',
        right: './img/avatar_philip_right.png',
        back:  './img/avatar_philip_back.png'
      },
      rig3d: {
        spriteSize: 1.52,
        baseYRatio: 0.34,
        shadowWidthRatio: 0.58,
        shadowHeightRatio: 0.22,
        walkHopAmp: 0.06,
        walkSpeed: 0.046
      }
    },
    {
      avatarId: '3',
      id: 'peter',
      nameZh: '小彼得 (Peter)',
      nameKo: '피터',
      roleZh: '純真少年',
      roleKo: '소년',
      descZh: '大眼單純、鼻樑上有雀斑，脆弱又擁有許多夢想。',
      descKo: '큰 눈과 콧등의 주근깨가 매력적인 순수한 소년.',
      imageUrl: './img/avatar_peter_front.png',
      directions: {
        front: './img/avatar_peter_front.png',
        left:  './img/avatar_peter_left.png',
        right: './img/avatar_peter_right.png',
        back:  './img/avatar_peter_back.png'
      },
      rig3d: {
        spriteSize: 1.52,
        baseYRatio: 0.34,
        shadowWidthRatio: 0.58,
        shadowHeightRatio: 0.22,
        walkHopAmp: 0.065,
        walkSpeed: 0.045
      }
    }
  ];

  window.AVATARS_3D = AVATARS_3D;
  window.getAvatar3DByKey = function (key) {
    const k = String(key ?? '0').toLowerCase();
    return (
      AVATARS_3D.find(
        (a) => String(a.avatarId) === k || String(a.id).toLowerCase() === k
      ) || AVATARS_3D[0]
    );
  };
})();
