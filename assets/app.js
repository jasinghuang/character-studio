(function () {
  'use strict';

  const { sections, defaults } = window.CharacterSchema;
  const DRAFT_KEY = 'character-studio.draft.v1';
  const THEME_KEY = 'character-studio.theme.v1';

  const PREV_SVG = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const NEXT_SVG = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const PLUS_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.5V12.5M3.5 8H12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const REF_CHECK = '<span class="ref-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  /* ── Theme-Adaptive Vector Artwork ── */
  const STYLE_SVGS = {
    '逼真真人': '<svg viewBox="0 0 100 84" fill="none"><defs><radialGradient id="s1" cx="38%" cy="32%" r="62%"><stop offset="0%" stop-color="#faf7f2"/><stop offset="56%" stop-color="#d8d3c8"/><stop offset="100%" stop-color="#a8a397"/></radialGradient></defs><ellipse cx="50" cy="28" rx="12.5" ry="15" fill="url(#s1)"/><path d="M22 84C24 64 34 55 50 55C66 55 76 64 78 84" fill="#525750"/><path d="M42 50C45 57 55 57 58 50L56 41H44L42 50Z" fill="#d0cabd"/></svg>',
    '超写实': '<svg viewBox="0 0 100 84" fill="none"><defs><linearGradient id="s2" x1="22" y1="12" x2="78" y2="76" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ffffff"/><stop offset="48%" stop-color="#cbc5b8"/><stop offset="100%" stop-color="#7c776d"/></linearGradient></defs><ellipse cx="50" cy="28" rx="12.5" ry="15" fill="url(#s2)"/><path d="M22 84C24 63 34 54 50 54C66 54 76 63 78 84" fill="#323632"/><path d="M42 50C45 57 55 57 58 50L56 41H44L42 50Z" fill="#c0b9ac"/><circle cx="75" cy="18" r="6.5" stroke="var(--art-mid)" stroke-width="1" stroke-dasharray="2 2"/></svg>',
    '游戏角色': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 11L62 20L59 38L50 44L41 38L38 20L50 11Z" fill="#c7cdd8" stroke="#475569" stroke-width="1.3"/><path d="M20 84L27 60L39 53L50 59L61 53L73 60L80 84H20Z" fill="#3b495e"/><path d="M27 60L41 65L50 59L59 65L73 60" stroke="#94a3b8" stroke-width="1.4"/></svg>',
    '动画电影': '<svg viewBox="0 0 100 84" fill="none"><path d="M37 26C37 17 43 12 50 12C57 12 63 17 63 26C63 36 57 42 50 44C43 42 37 36 37 26Z" fill="#fdece2" stroke="var(--art-ink)" stroke-width="1.7"/><path d="M50 12C57 12 63 17 63 26C63 36 57 42 50 44V12Z" fill="#f1d3bf"/><path d="M24 84C27 64 36 55 50 55C64 55 73 64 76 84Z" fill="#4f6d9a" stroke="var(--art-ink)" stroke-width="1.7"/></svg>',
    '3D 渲染': '<svg viewBox="0 0 100 84" fill="none"><defs><radialGradient id="s5" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#d5dbe6"/><stop offset="100%" stop-color="#8f99aa"/></radialGradient></defs><rect x="37" y="12" width="26" height="30" rx="13" fill="url(#s5)"/><path d="M22 84C24 62 34 52 50 52C66 52 76 62 78 84" fill="url(#s5)"/><ellipse cx="44" cy="21" rx="3.8" ry="5" fill="#fff" opacity="0.68"/></svg>'
  };

  const BODY_SVGS = {
    '纤瘦': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 8C46.5 8 44.5 11.5 44.5 15C44.5 17.5 45.8 19.5 47.2 20.5L40 25L37 42L41.5 42L43.5 31L45 48L43.5 78H47.5L50 56L52.5 78H56.5L55 48L56.5 31L58.5 42L63 42L60 25L52.8 20.5C54.2 19.5 55.5 17.5 55.5 15C55.5 11.5 53.5 8 50 8Z" fill="var(--art-ink)"/></svg>',
    '苗条': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 8C46 8 44 11.5 44 15C44 17.5 45.5 19.5 47 20.5L38 25L35 43L40.5 43L42.5 32L43.5 48L41.5 78H46.5L50 56L53.5 78H58.5L56.5 48L57.5 32L59.5 43L65 43L62 25L53 20.5C54.5 19.5 56 17.5 56 15C56 11.5 54 8 50 8Z" fill="var(--art-ink)"/></svg>',
    '普通': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 8C45.5 8 43 11.5 43 15C43 17.5 44.8 19.5 46.5 20.5L36 26L33 45L39 45L41.5 33L42 49L40.5 78H46.5L50 55L53.5 78H59.5L58 49L58.5 33L61 45L67 45L64 26L53.5 20.5C55.2 19.5 57 17.5 57 15C57 11.5 54.5 8 50 8Z" fill="var(--art-ink)"/></svg>',
    '丰满': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 8C46 8 44 11.5 44 15C44 17.5 45.5 19.5 47 20.5L37 25C34 29 33 36 33 43H38L40 33C38.5 35.5 39 39 42 41.5C43 43 43 45 41.5 47.5C37.5 51 37 56.5 39 60.5L40 78H46.5L50 57L53.5 78H60L61 60.5C63 56.5 62.5 51 58.5 47.5C57 45 57 43 58 41.5C61 39 61.5 35.5 60 33L62 43H67C67 36 66 29 63 25L53 20.5C54.5 19.5 56 17.5 56 15C56 11.5 54 8 50 8Z" fill="var(--art-ink)"/></svg>',
    '肌肉': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 8C45.5 8 43 11.5 43 15C43 17.5 44.5 19.5 46 20.5L30 26L27 45L35 45L39.5 34L41.5 48L38 78H46.5L50 53L53.5 78H62L58.5 48L60.5 34L65 45L73 45L70 26L54 20.5C55.5 19.5 57 17.5 57 15C57 11.5 54.5 8 50 8Z" fill="var(--art-ink)"/></svg>',
    '微胖': '<svg viewBox="0 0 100 84" fill="none"><path d="M50 8C44.5 8 42 11.5 42 15C42 18.5 44.5 20.5 46.5 21.5L34 27C30 33 30 41 32 46.5H38L39 36.5C37 44 37 51 39 54.5L39 78H47.5L50 57L52.5 78H61L61 54.5C63 51 63 44 61 36.5L62 46.5H68C70 41 70 33 66 27L53.5 21.5C55.5 20.5 58 18.5 58 15C58 11.5 55.5 8 50 8Z" fill="var(--art-ink)"/></svg>'
  };

  function skinToneSvg(id, light, mid, dark) {
    return `<svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" fill="none"><defs><radialGradient id="${id}" cx="35%" cy="32%" r="72%"><stop offset="0%" stop-color="${light}"/><stop offset="60%" stop-color="${mid}"/><stop offset="100%" stop-color="${dark}"/></radialGradient></defs><rect width="120" height="68" fill="url(#${id})"/><ellipse cx="44" cy="24" rx="22" ry="10" fill="#fff" opacity="0.18"/></svg>`;
  }
  const SKIN_TONE_SVGS = {
    '白皙': skinToneSvg('st1', '#fcf0e8', '#f5decb', '#e2c1ab'),
    '浅色': skinToneSvg('st2', '#f7e1d0', '#eac6ab', '#d3a688'),
    '自然': skinToneSvg('st3', '#ebd0b8', '#d8ae8c', '#be8e6a'),
    '小麦色': skinToneSvg('st4', '#d8ae86', '#bd8a60', '#9b6b46'),
    '深色': skinToneSvg('st5', '#9e7054', '#7a5038', '#563522')
  };

  const SKIN_STATE_SVGS = {
    '自然半哑光': '<svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" fill="none"><defs><radialGradient id="sk1" cx="35%" cy="32%" r="70%"><stop offset="0%" stop-color="#f2d6c1"/><stop offset="65%" stop-color="#dfb89b"/><stop offset="100%" stop-color="#c99d7e"/></radialGradient></defs><rect width="120" height="68" fill="url(#sk1)"/><ellipse cx="44" cy="24" rx="20" ry="9" fill="#fff" opacity="0.15"/></svg>',
    '运动后微汗': '<svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" fill="none"><defs><radialGradient id="sk2" cx="35%" cy="30%" r="72%"><stop offset="0%" stop-color="#f4d5be"/><stop offset="60%" stop-color="#dca988"/><stop offset="100%" stop-color="#c38e6d"/></radialGradient></defs><rect width="120" height="68" fill="url(#sk2)"/><ellipse cx="50" cy="26" rx="24" ry="11" fill="#fff" opacity="0.28"/><circle cx="34" cy="22" r="2.2" fill="#fff" opacity="0.88"/><circle cx="46" cy="16" r="1.6" fill="#fff" opacity="0.82"/><circle cx="68" cy="31" r="2.4" fill="#fff" opacity="0.82"/><circle cx="80" cy="20" r="1.7" fill="#fff" opacity="0.78"/></svg>',
    '雨后湿润': '<svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" fill="none"><defs><linearGradient id="sk3" x1="15" y1="6" x2="105" y2="62" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#f6e0cf"/><stop offset="45%" stop-color="#d7ae92"/><stop offset="100%" stop-color="#b88d71"/></linearGradient></defs><rect width="120" height="68" fill="url(#sk3)"/><path d="M24 20C44 14 68 18 92 31" stroke="#fff" stroke-width="5.5" stroke-linecap="round" opacity="0.34"/><circle cx="38" cy="35" r="3.4" fill="#fff" opacity="0.6"/><circle cx="78" cy="24" r="2.8" fill="#fff" opacity="0.56"/><path d="M62 38C62 38 66 44 66 47C66 49 64.2 51 62 51C59.8 51 58 49 58 47C58 44 62 38 62 38Z" fill="#fff" opacity="0.74"/></svg>',
    '轻薄底妆': '<svg viewBox="0 0 120 68" preserveAspectRatio="xMidYMid slice" fill="none"><defs><radialGradient id="sk4" cx="38%" cy="34%" r="68%"><stop offset="0%" stop-color="#f9e6d8"/><stop offset="65%" stop-color="#ecd0bc"/><stop offset="100%" stop-color="#dbb69d"/></radialGradient></defs><rect width="120" height="68" fill="url(#sk4)"/><ellipse cx="52" cy="27" rx="30" ry="14" fill="#fff" opacity="0.26"/></svg>'
  };

  const HAIR_SVGS = {
    '长直发': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><path d="M32 28C32 14 40 9 50 9C60 9 68 14 68 28L70 76H30L32 28Z" fill="var(--art-ink)"/><path d="M40 18L39 72M50 14V72M60 18L61 72" stroke="var(--art-mid)" stroke-width="1.1" opacity="0.45"/></svg>',
    '大波浪卷': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><path d="M33 28C33 14 40 9 50 9C60 9 67 14 67 28C73 38 65 46 71 56C75 64 67 73 64 78H36C33 73 25 64 29 56C35 46 27 38 33 28Z" fill="var(--art-ink)"/><path d="M39 33C44 40 37 50 42 59M61 33C56 40 63 50 58 59" stroke="var(--art-mid)" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/></svg>',
    '羊毛卷': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><path d="M31 26C27 18 35 11 43 11C47 7 53 7 57 11C65 11 73 18 69 26C75 32 73 40 69 45C75 51 73 60 67 65C71 71 65 77 57 76C53 80 47 80 43 76C35 77 29 71 33 65C27 60 25 51 31 45C27 40 25 32 31 26Z" fill="var(--art-ink)"/></svg>',
    '双马尾': '<svg viewBox="0 0 100 84" fill="none"><path d="M33 84C34 72 40 66 50 66C60 66 66 72 67 84" fill="var(--art-soft)"/><circle cx="50" cy="28" r="15" fill="var(--art-ink)"/><path d="M35 26C25 30 21 47 25 69L33 66C31 50 33 40 38 35Z" fill="var(--art-ink)"/><path d="M65 26C75 30 79 47 75 69L67 66C69 50 67 40 62 35Z" fill="var(--art-ink)"/></svg>',
    '齐肩短发': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><path d="M32 30C32 14 40 10 50 10C60 10 68 14 68 30L71 58C64 62 36 62 29 58L32 30Z" fill="var(--art-ink)"/></svg>',
    '波波头': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><rect x="44" y="48" width="12" height="22" fill="var(--art-soft)"/><path d="M31 30C31 14 39 10 50 10C61 10 69 14 69 30L70 50H30L31 30Z" fill="var(--art-ink)"/></svg>',
    '寸头': '<svg viewBox="0 0 100 84" fill="none"><path d="M29 84C31 71 39 65 50 65C61 65 69 71 71 84" fill="var(--art-soft)"/><rect x="43" y="46" width="14" height="21" fill="var(--art-soft)"/><ellipse cx="50" cy="31" rx="14.5" ry="17.5" fill="var(--art-soft)"/><path d="M35.5 29C35.5 17 41 12.5 50 12.5C59 12.5 64.5 17 64.5 29C61 36 56.5 39 50 39C43.5 39 39 36 35.5 29Z" fill="var(--art-ink)"/></svg>',
    '高马尾': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><rect x="44" y="47" width="12" height="22" fill="var(--art-soft)"/><circle cx="50" cy="32" r="14.5" fill="var(--art-ink)"/><path d="M50 16C61 14 68 30 64 62L55 60C57 44 55 29 48 22Z" fill="var(--art-ink)"/></svg>',
    '丸子头': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><rect x="44" y="48" width="12" height="22" fill="var(--art-soft)"/><circle cx="50" cy="34" r="14.5" fill="var(--art-ink)"/><circle cx="50" cy="14" r="8.5" fill="var(--art-ink)"/></svg>',
    '编发': '<svg viewBox="0 0 100 84" fill="none"><path d="M31 84C32 72 39 66 50 66C61 66 68 72 69 84" fill="var(--art-soft)"/><circle cx="50" cy="28" r="14.5" fill="var(--art-ink)"/><ellipse cx="50" cy="45" rx="6" ry="4.6" fill="var(--art-ink)" stroke="var(--art-mid)" stroke-width="1"/><ellipse cx="50" cy="53" rx="5.5" ry="4.4" fill="var(--art-ink)" stroke="var(--art-mid)" stroke-width="1"/><ellipse cx="50" cy="61" rx="4.6" ry="4" fill="var(--art-ink)" stroke="var(--art-mid)" stroke-width="1"/><path d="M46.5 66L50 77L53.5 66Z" fill="var(--art-ink)"/></svg>'
  };

  function hairColorSvg(id, base, hi, lo) {
    return `<svg viewBox="0 0 100 84" fill="none"><defs><linearGradient id="${id}" x1="15" y1="0" x2="85" y2="84" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${lo}"/><stop offset="35%" stop-color="${base}"/><stop offset="52%" stop-color="${hi}"/><stop offset="72%" stop-color="${base}"/><stop offset="100%" stop-color="${lo}"/></linearGradient></defs><path d="M24 6C34 18 31 42 24 78H76C69 42 66 18 76 6H24Z" fill="url(#${id})"/><path d="M36 8C41 31 38 56 33 76M50 8C52 33 51 56 50 76M64 8C59 31 62 56 67 76" stroke="#ffffff" stroke-opacity="0.22" stroke-width="1.2"/><path d="M28 38C41 34 59 34 72 38" stroke="#ffffff" stroke-opacity="0.34" stroke-width="4.5" stroke-linecap="round"/></svg>`;
  }
  const HAIR_COLOR_SVGS = {
    '黑色': hairColorSvg('hc1', '#1e2024', '#4d525c', '#111214'),
    '深棕': hairColorSvg('hc2', '#4f3524', '#865f44', '#2e1e13'),
    '金色': hairColorSvg('hc3', '#d7b165', '#f5dfa8', '#a6823b'),
    '红色': hairColorSvg('hc4', '#9e3828', '#d46652', '#681f15'),
    '银灰': hairColorSvg('hc5', '#a5aab4', '#dfe3ea', '#747a86'),
    '白色': hairColorSvg('hc6', '#e6e8ec', '#ffffff', '#c5c9d2')
  };

  const OUTFIT_SVGS = {
    'T 恤牛仔裤': '<svg viewBox="0 0 100 84" fill="none"><path d="M38 9C44 13.5 56 13.5 62 9L74 14.5L79 29L68 32L65 24V44H35V24L32 32L21 29L26 14.5L38 9Z" fill="#fafafa" stroke="#a8a69e" stroke-width="1.2"/><path d="M36 44H64L67 79H54L50 58L46 79H33L36 44Z" fill="#4f6d8c"/></svg>',
    '连帽卫衣': '<svg viewBox="0 0 100 84" fill="none"><path d="M40 7C45 4.5 55 4.5 60 7L63 14.5H37L40 7Z" fill="#6b7268"/><path d="M37 14.5L23 21L19 48H28L32 30V53H68V30L72 48H81L77 21L63 14.5H37Z" fill="#828a7e"/><rect x="38" y="37" width="24" height="10" rx="3.2" fill="#6f776c"/><path d="M36 53H64L66 79H54L50 61L46 79H34L36 53Z" fill="#3a3d39"/></svg>',
    '针织毛衣': '<svg viewBox="0 0 100 84" fill="none"><path d="M39 10C44 14.5 56 14.5 61 10L75 16.5L80 48H71L67 29V51H33V29L29 48H20L25 16.5L39 10Z" fill="#c9b79c"/><path d="M35 23H65M35 32H65M35 41H65" stroke="#b39f82" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M36 51H64L65 79H54L50 60L46 79H35L36 51Z" fill="#4a4640"/></svg>',
    '牛仔外套': '<svg viewBox="0 0 100 84" fill="none"><path d="M38 10L50 16L62 10L75 16L80 47H71L67 29V50H33V29L29 47H20L25 16L38 10Z" fill="#516c8d"/><path d="M50 16V50" stroke="#364b65" stroke-width="1.2"/><rect x="36.5" y="26" width="9.5" height="7.5" stroke="#7c96b5" stroke-width="1.1"/><rect x="54" y="26" width="9.5" height="7.5" stroke="#7c96b5" stroke-width="1.1"/><path d="M36 50H64L66 79H54L50 60L46 79H34L36 50Z" fill="#33363b"/></svg>',
    '衬衫长裤': '<svg viewBox="0 0 100 84" fill="none"><path d="M40 9L50 16L60 9L74 15L79 45H71L66 27V46H34V27L29 45H21L26 15L40 9Z" fill="#ffffff" stroke="#b9b8b0" stroke-width="1.2"/><path d="M50 16V46" stroke="#c8c7bf" stroke-width="1.2"/><path d="M35 46H65L67 79H54L50 58L46 79H33L35 46Z" fill="#35393e"/></svg>',
    '西装套装': '<svg viewBox="0 0 100 84" fill="none"><path d="M38 9L50 28L62 9L76 15L80 50H71L67 29V54H33V29L29 50H20L24 15L38 9Z" fill="#2b2e33"/><path d="M41 10L50 26L59 10H41Z" fill="#f5f5f2"/><path d="M36 54H64L66 79H54L50 60L46 79H34L36 54Z" fill="#2b2e33"/></svg>',
    '风衣': '<svg viewBox="0 0 100 84" fill="none"><path d="M39 9L50 20L61 9L75 15L81 49H72L67 29L72 76H28L33 29L28 49H19L25 15L39 9Z" fill="#c7b293"/><rect x="31" y="42" width="38" height="3.8" fill="#a8906e"/><path d="M50 20V76" stroke="#a8906e" stroke-width="1.2"/></svg>',
    '连衣裙': '<svg viewBox="0 0 100 84" fill="none"><path d="M40 10C44 16.5 56 16.5 60 10L67 16L62 38L76 76H24L38 38L33 16L40 10Z" fill="#7c5659"/><path d="M38 38H62" stroke="#5d3f41" stroke-width="1.2"/></svg>',
    '旗袍': '<svg viewBox="0 0 100 84" fill="none"><rect x="43" y="7" width="14" height="5" rx="2" fill="#4f6d63"/><path d="M37 12H63L69 19L64 27L60 40L64 76H36L40 40L36 27L31 19L37 12Z" fill="#4f6d63"/><path d="M44 13C52 15 57 19 57 26" stroke="#c8b88a" stroke-width="1.3" stroke-linecap="round"/><path d="M62 61V76" stroke="var(--stage)" stroke-width="2.2"/></svg>',
    '羽绒服': '<svg viewBox="0 0 100 84" fill="none"><path d="M38 9H62L77 18L81 49H70L67 33V55H33V33L30 49H19L23 18L38 9Z" fill="#4c5560"/><path d="M33 23H67M33 33H67M33 43H67" stroke="#373e47" stroke-width="1.4"/><path d="M36 55H64L65 79H54L50 61L46 79H35L36 55Z" fill="#2e3136"/></svg>'
  };

  function dualEyeColorSvg(id, outer, inner) {
    return `<svg viewBox="0 0 100 68" preserveAspectRatio="xMidYMid slice" fill="none"><defs><radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="30%" stop-color="${inner}"/><stop offset="82%" stop-color="${outer}"/><stop offset="100%" stop-color="#191a1d"/></radialGradient></defs><rect width="100" height="68" fill="var(--art-skin-bg)"/><path d="M12 21C19 17 33 17 42 21" stroke="var(--art-mid)" stroke-width="1.7" stroke-linecap="round"/><path d="M58 21C67 17 81 17 88 21" stroke="var(--art-mid)" stroke-width="1.7" stroke-linecap="round"/><path d="M11 36C18 26.5 36 26.5 44 36C36 45 18 45 11 36Z" fill="#fcfcfa" stroke="#6b584b" stroke-width="1.3"/><circle cx="27.5" cy="36" r="7" fill="url(#${id})"/><circle cx="27.5" cy="36" r="2.9" fill="#121316"/><circle cx="25.2" cy="33.8" r="1.4" fill="#ffffff" opacity="0.92"/><path d="M11 36C18 26 36 26 44 36" stroke="#322823" stroke-width="1.9" stroke-linecap="round"/><path d="M56 36C64 26.5 82 26.5 89 36C82 45 64 45 56 36Z" fill="#fcfcfa" stroke="#6b584b" stroke-width="1.3"/><circle cx="72.5" cy="36" r="7" fill="url(#${id})"/><circle cx="72.5" cy="36" r="2.9" fill="#121316"/><circle cx="70.2" cy="33.8" r="1.4" fill="#ffffff" opacity="0.92"/><path d="M56 36C64 26 82 26 89 36" stroke="#322823" stroke-width="1.9" stroke-linecap="round"/></svg>`;
  }
  const EYE_COLOR_SVGS = {
    '深棕色': dualEyeColorSvg('ec1', '#3b2416', '#744a2e'),
    '黑色': dualEyeColorSvg('ec2', '#17181b', '#363942'),
    '琥珀色': dualEyeColorSvg('ec3', '#9d6223', '#e2b458'),
    '灰蓝色': dualEyeColorSvg('ec4', '#496a82', '#92b8d2'),
    '翠绿色': dualEyeColorSvg('ec5', '#2e694d', '#6eb68b'),
    '浅灰色': dualEyeColorSvg('ec6', '#6b737e', '#b7bec9'),
    '紫罗兰': dualEyeColorSvg('ec7', '#5c4989', '#a28dd7')
  };

  const ANGLE_SVGS = {
    '四分之三（左）': '<svg viewBox="0 0 100 84" fill="none"><path d="M24 84C26 64 37 56 52 56C67 56 76 64 78 84" fill="var(--art-mid)"/><path d="M44 47H57L56 59H45L44 47Z" fill="var(--art-soft)"/><ellipse cx="49" cy="30" rx="13" ry="16" fill="var(--art-face)" stroke="var(--art-stroke)" stroke-width="1.2"/><path d="M41 16C36 24 36 37 41 44" stroke="var(--art-ink)" stroke-width="1.6" stroke-linecap="round"/><path d="M29 30L22 30M25 27L22 30L25 33" stroke="var(--art-ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '正面': '<svg viewBox="0 0 100 84" fill="none"><path d="M22 84C24 64 35 56 50 56C65 56 76 64 78 84" fill="var(--art-mid)"/><path d="M43 47H57L56 59H44L43 47Z" fill="var(--art-soft)"/><ellipse cx="50" cy="30" rx="14" ry="16" fill="var(--art-face)" stroke="var(--art-stroke)" stroke-width="1.2"/><path d="M50 15V45M37 30H63" stroke="var(--art-mid)" stroke-width="1.1" stroke-dasharray="2 2"/><circle cx="50" cy="30" r="2.2" fill="var(--art-ink)"/></svg>',
    '四分之三（右）': '<svg viewBox="0 0 100 84" fill="none"><path d="M22 84C24 64 33 56 48 56C63 56 74 64 76 84" fill="var(--art-mid)"/><path d="M43 47H56L55 59H44L43 47Z" fill="var(--art-soft)"/><ellipse cx="51" cy="30" rx="13" ry="16" fill="var(--art-face)" stroke="var(--art-stroke)" stroke-width="1.2"/><path d="M59 16C64 24 64 37 59 44" stroke="var(--art-ink)" stroke-width="1.6" stroke-linecap="round"/><path d="M71 30L78 30M75 27L78 30L75 33" stroke="var(--art-ink)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function emoSvg({ bl, br, el, er, mouth, blush = false, tear = false }) {
    return `<svg viewBox="0 0 100 84" fill="none"><ellipse cx="50" cy="43" rx="28" ry="32" fill="var(--art-face)" stroke="var(--art-stroke)" stroke-width="1.4"/>${blush ? '<ellipse cx="33" cy="49" rx="6" ry="3.4" fill="#e89a92" opacity="0.42"/><ellipse cx="67" cy="49" rx="6" ry="3.4" fill="#e89a92" opacity="0.42"/>' : ''}<path d="${bl}" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/><path d="${br}" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/>${el}${er}${tear ? '<path d="M36 44C36 44 39 48.5 39 50.5C39 52 37.7 53 36 53C34.3 53 33 52 33 50.5C33 48.5 36 44 36 44Z" fill="#78b4e8"/>' : ''}<path d="${mouth}" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
  }
  const E_NORM_L = '<circle cx="39" cy="40" r="2.5" fill="var(--art-ink)"/>';
  const E_NORM_R = '<circle cx="61" cy="40" r="2.5" fill="var(--art-ink)"/>';
  const E_SMILE_L = '<path d="M34 41C36.5 37.8 41.5 37.8 44 41" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/>';
  const E_SMILE_R = '<path d="M56 41C58.5 37.8 63.5 37.8 66 41" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/>';
  const E_WIDE_L = '<circle cx="39" cy="40" r="4" stroke="var(--art-ink)" stroke-width="1.6" fill="var(--surface)"/><circle cx="39" cy="40" r="1.8" fill="var(--art-ink)"/>';
  const E_WIDE_R = '<circle cx="61" cy="40" r="4" stroke="var(--art-ink)" stroke-width="1.6" fill="var(--surface)"/><circle cx="61" cy="40" r="1.8" fill="var(--art-ink)"/>';
  const E_NARROW_L = '<path d="M34 40H44" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/><circle cx="39" cy="41.4" r="1.8" fill="var(--art-ink)"/>';
  const E_NARROW_R = '<path d="M56 40H66" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/><circle cx="61" cy="41.4" r="1.8" fill="var(--art-ink)"/>';

  const EMO_SVGS = {
    '平静': emoSvg({ bl: 'M33 31H44', br: 'M56 31H67', el: E_NORM_L, er: E_NORM_R, mouth: 'M43 57H57' }),
    '淡淡微笑': emoSvg({ bl: 'M33 30C37 28 41 28 44 30', br: 'M56 30C59 28 63 28 67 30', el: E_NORM_L, er: E_NORM_R, mouth: 'M41 55C46 60 54 60 59 55', blush: true }),
    '大笑': emoSvg({ bl: 'M32 28C36 25 41 25 44 28', br: 'M56 28C59 25 64 25 68 28', el: E_SMILE_L, er: E_SMILE_R, mouth: 'M38 53C43 65 57 65 62 53Z', blush: true }),
    '自信': emoSvg({ bl: 'M33 30L44 31', br: 'M56 31L67 30', el: E_NARROW_L, er: E_NARROW_R, mouth: 'M42 56C47 59 54 59 59 54' }),
    '温柔': emoSvg({ bl: 'M33 31C37 28 41 28 44 30', br: 'M56 30C59 28 63 28 67 31', el: E_SMILE_L, er: E_SMILE_R, mouth: 'M43 56C47 59 53 59 57 56', blush: true }),
    '俏皮': emoSvg({ bl: 'M33 31H44', br: 'M56 28C60 25 64 25 68 28', el: E_NORM_L, er: E_SMILE_R, mouth: 'M42 55C47 60 54 60 60 54', blush: true }),
    '坏笑': emoSvg({ bl: 'M33 32L44 30', br: 'M56 29C60 26 64 27 67 30', el: E_NARROW_L, er: E_NARROW_R, mouth: 'M42 57C49 58 56 56 61 52' }),
    '冰冷': emoSvg({ bl: 'M33 32H44', br: 'M56 32H67', el: E_NARROW_L, er: E_NARROW_R, mouth: 'M43 58H57' }),
    '严肃': emoSvg({ bl: 'M33 31L44 33', br: 'M56 33L67 31', el: E_NORM_L, er: E_NORM_R, mouth: 'M42 58H58' }),
    '专注': emoSvg({ bl: 'M33 32L44 33.5', br: 'M56 33.5L67 32', el: E_NARROW_L, er: E_NARROW_R, mouth: 'M43 57H57' }),
    '好奇': emoSvg({ bl: 'M33 28C37 25 41 25 44 28', br: 'M56 28C59 25 63 25 67 28', el: E_WIDE_L, er: E_WIDE_R, mouth: 'M44 57C48 56 52 56 56 57' }),
    '惊讶': emoSvg({ bl: 'M32 26C36 22 41 22 44 26', br: 'M56 26C59 22 64 22 68 26', el: E_WIDE_L, er: E_WIDE_R, mouth: 'M46 56C46 52.5 54 52.5 54 56C54 60.5 46 60.5 46 56Z' }),
    '悲伤': emoSvg({ bl: 'M33 34L44 29', br: 'M56 29L67 34', el: E_NORM_L, er: E_NORM_R, mouth: 'M42 60C46 55 54 55 58 60' }),
    '含泪': emoSvg({ bl: 'M33 34L44 28', br: 'M56 28L67 34', el: E_WIDE_L, er: E_WIDE_R, mouth: 'M43 59C47 56 53 56 57 59', tear: true }),
    '愤怒': emoSvg({ bl: 'M33 28L45 35', br: 'M67 28L55 35', el: E_NARROW_L, er: E_NARROW_R, mouth: 'M41 59C46 56 54 56 59 59' }),
    '紧张': emoSvg({ bl: 'M33 32L44 30', br: 'M56 30L67 32', el: E_WIDE_L, er: E_WIDE_R, mouth: 'M42 57C45 55 47.5 59 50 57C52.5 55 55 59 58 57' })
  };

  function gazeSvg(mode) {
    if (mode === '闭眼') {
      return '<svg viewBox="0 0 100 68" fill="none"><path d="M15 34C21 42 38 42 44 34" stroke="var(--art-ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M56 34C62 42 79 42 85 34" stroke="var(--art-ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M21 40L19 43M29.5 42V45M38 40L40 43M62 40L60 43M70.5 42V45M79 40L81 43" stroke="var(--art-mid)" stroke-width="1.2" stroke-linecap="round"/></svg>';
    }
    if (mode === '随表情') {
      return '<svg viewBox="0 0 100 68" fill="none"><path d="M14 34C20 25 38 25 44 34C38 43 20 43 14 34Z" fill="var(--art-face)" stroke="var(--art-mid)" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M56 34C62 25 80 25 86 34C80 43 62 43 56 34Z" fill="var(--art-face)" stroke="var(--art-mid)" stroke-width="1.6" stroke-dasharray="3 2"/><circle cx="29" cy="34" r="4.6" fill="var(--art-mid)"/><circle cx="71" cy="34" r="4.6" fill="var(--art-mid)"/></svg>';
    }
    const pos = {
      '看向镜头': [29, 34, 71, 34],
      '看向画面左侧': [23, 34, 65, 34],
      '看向画面右侧': [35, 34, 77, 34],
      '微微垂眸': [29, 38, 71, 38]
    }[mode] || [29, 34, 71, 34];
    const lid = mode === '微微垂眸'
      ? '<path d="M14 32C20 27 38 27 44 32" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/><path d="M56 32C62 27 80 27 86 32" stroke="var(--art-ink)" stroke-width="2" stroke-linecap="round"/>'
      : '';
    return `<svg viewBox="0 0 100 68" fill="none"><path d="M14 34C20 24 38 24 44 34C38 44 20 44 14 34Z" fill="var(--art-face)" stroke="var(--art-ink)" stroke-width="1.6"/><path d="M56 34C62 24 80 24 86 34C80 44 62 44 56 34Z" fill="var(--art-face)" stroke="var(--art-ink)" stroke-width="1.6"/><circle cx="${pos[0]}" cy="${pos[1]}" r="5.2" fill="var(--art-ink)"/><circle cx="${pos[0] - 1.6}" cy="${pos[1] - 1.6}" r="1.4" fill="var(--art-face)"/><circle cx="${pos[2]}" cy="${pos[3]}" r="5.2" fill="var(--art-ink)"/><circle cx="${pos[2] - 1.6}" cy="${pos[3] - 1.6}" r="1.4" fill="var(--art-face)"/>${lid}</svg>`;
  }

  const FIELD_MAP = Object.create(null);
  const fields = sections.flatMap((s) => s.fields);
  for (const f of fields) FIELD_MAP[f.key] = f;

  const LABELS = {
    photoStyle: '风格', height: '身高', bodyType: '体型', skinTone: '肤色',
    skinState: '皮肤状态', skinDetail: '肤质细节', hairStyle: '发型', hairColor: '发色',
    outfit: '外衣', portraitAngle: '胸像角度', eyeColor: '眼色', etc: '补充',
    emotion: '情绪', emotionIntensity: '强度', gaze: '视线', emoNote: '自定义情绪'
  };

  let state = { ...defaults };
  let customOpen = {};
  let activeTab = 'basics';
  let themeMode = 'auto';
  let manualEdit = false;
  let manualPrompt = '';
  let restoreBeforeReset = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isPhoto = () => ['逼真真人', '超写实'].includes(state.photoStyle);
  const darkMQ = window.matchMedia('(prefers-color-scheme: dark)');

  function loadDraft() {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === 'auto' || savedTheme === 'atelier' || savedTheme === 'darkroom') themeMode = savedTheme;
      const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        for (const field of fields) {
          if (typeof saved.values?.[field.key] === 'string') {
            state[field.key] = saved.values[field.key].slice(0, 10000);
          }
          if (field.allowCustom) {
            const val = state[field.key];
            if (val && val !== defaults[field.key] && !(field.options || []).includes(val)) {
              customOpen[field.key] = true;
            }
          }
        }
        if (sections.some((s) => s.id === saved.active)) activeTab = saved.active;
        if (saved.edited && typeof saved.prompt === 'string' && saved.prompt.trim()) {
          manualEdit = true;
          manualPrompt = saved.prompt.slice(0, 100000);
        }
      }
    } catch {
      /* Storage unavailable (private mode / restricted origin); run in-memory cleanly */
    }
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        values: state,
        active: activeTab,
        prompt: $('promptOut').value,
        edited: manualEdit
      }));
    } catch {
      /* Ignore storage quota/permission errors */
    }
  }

  function applyTheme() {
    const resolved = themeMode === 'auto' ? (darkMQ.matches ? 'darkroom' : 'atelier') : themeMode;
    document.documentElement.setAttribute('data-theme', resolved);
    document.querySelectorAll('[data-theme-mode]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.themeMode === themeMode));
    });
    try { localStorage.setItem(THEME_KEY, themeMode); } catch {}
  }
  darkMQ.addEventListener('change', () => { if (themeMode === 'auto') applyTheme(); });

  function showToast(msg) {
    clearTimeout(toastTimer);
    $('toast').textContent = msg;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2000);
  }

  function refButton(key, isDefault) {
    return `<button type="button" class="ref-btn" data-ref-default="${key}" aria-pressed="${isDefault}">${REF_CHECK}沿用参考图</button>`;
  }

  function carouselHtml(id, label, innerHtml) {
    return `<div class="carousel" data-carousel="${id}"><button type="button" class="carousel-arrow prev" data-scroll-dir="-1" aria-label="向左查看更多${esc(label)}">${PREV_SVG}</button><div class="card-strip" id="${id}" role="group" aria-label="${esc(label)}">${innerHtml}</div><button type="button" class="carousel-arrow next" data-scroll-dir="1" aria-label="向右查看更多${esc(label)}">${NEXT_SVG}</button></div>`;
  }

  function customCardHtml(key, hasVal) {
    const active = Boolean(customOpen[key] || hasVal);
    return `<button type="button" class="vcard-custom" data-open-custom="${key}" aria-pressed="${active}">${PLUS_SVG}<span>${hasVal ? '已自定义' : '自定义'}</span></button>`;
  }

  function customDrawerHtml(key, label, placeholder, val) {
    return `<div class="custom-drawer"><input type="text" class="text-input" data-custom-input="${key}" aria-label="自定义${esc(label)}" placeholder="${esc(placeholder)}" maxlength="3000" value="${esc(val)}"><button type="button" class="clear-input-btn" data-clear-custom="${key}" aria-label="清空自定义${esc(label)}" ${val ? '' : 'hidden'}>×</button></div>`;
  }

  function updateCarouselEdges(carousel) {
    const strip = carousel.querySelector('.card-strip');
    if (!strip) return;
    const max = strip.scrollWidth - strip.clientWidth;
    carousel.classList.toggle('can-left', strip.scrollLeft > 4);
    carousel.classList.toggle('can-right', max > 4 && strip.scrollLeft < max - 4);
  }

  function syncAllCarousels() {
    document.querySelectorAll('.carousel').forEach((carousel) => {
      const strip = carousel.querySelector('.card-strip');
      if (!strip) return;
      updateCarouselEdges(carousel);
      strip.addEventListener('scroll', () => updateCarouselEdges(carousel), { passive: true });
    });
  }

  function renderTabDots() {
    const changed = {
      basics: ['photoStyle', 'height', 'bodyType', 'skinTone', ...(isPhoto() ? ['skinState', 'skinDetail'] : [])].some((k) => state[k] !== defaults[k]),
      outfit: ['hairStyle', 'hairColor', 'outfit', 'portraitAngle', 'eyeColor', 'etc'].some((k) => state[k] !== defaults[k]),
      emotion: ['emotion', 'emotionIntensity', 'gaze', 'emoNote'].some((k) => state[k] !== defaults[k])
    };
    for (const [k, on] of Object.entries(changed)) $('dot-' + k).classList.toggle('is-active', on);
  }

  function renderSummary() {
    const keys = Object.keys(LABELS).filter((k) => {
      if ((k === 'skinState' || k === 'skinDetail') && !isPhoto()) return false;
      return state[k] !== defaults[k] && String(state[k]).trim() !== '';
    });
    if (!keys.length) {
      $('summaryBar').innerHTML = '<span class="summary-idle">默认基准 · 逼真真人 / 平静 / 自然</span>';
      return;
    }
    $('summaryBar').innerHTML = keys.map((k) => {
      const val = String(state[k]).slice(0, 14) + (String(state[k]).length > 14 ? '…' : '');
      return `<span class="summary-chip">${LABELS[k]} <b>${esc(val)}</b><button type="button" data-clear="${k}" aria-label="清除${LABELS[k]}">×</button></span>`;
    }).join('');
  }

  function updatePrompt() {
    const built = window.PromptEngine.build('character-card', state);
    if (!manualEdit) {
      $('promptOut').value = built;
      $('resyncBtn').hidden = true;
    } else {
      if (manualPrompt) {
        $('promptOut').value = manualPrompt;
        manualPrompt = '';
      }
      $('resyncBtn').hidden = false;
    }
    $('charCount').textContent = $('promptOut').value.length.toLocaleString('zh-CN') + ' 字符';
    renderSummary();
    renderTabDots();
    saveDraft();
  }

  function renderBasics() {
    const styles = FIELD_MAP.photoStyle.options;
    const bodies = FIELD_MAP.bodyType.options;
    const heights = FIELD_MAP.height.options;
    const skinTones = FIELD_MAP.skinTone.options;
    const skinStates = FIELD_MAP.skinState.options;
    const skinDetails = FIELD_MAP.skinDetail.options;
    const customStyleVal = styles.includes(state.photoStyle) ? '' : state.photoStyle;

    const styleCards = styles.map((s) => `<button type="button" class="vcard" data-key="photoStyle" data-val="${esc(s)}" aria-pressed="${!customOpen.photoStyle && state.photoStyle === s}"><span class="vcard-media">${STYLE_SVGS[s] || ''}</span><span class="vcard-footer">${esc(s)}</span></button>`).join('') + customCardHtml('photoStyle', Boolean(customStyleVal));
    const bodyCards = bodies.map((b) => `<button type="button" class="vcard" data-toggle-key="bodyType" data-val="${esc(b)}" aria-pressed="${state.bodyType === b}"><span class="vcard-media">${BODY_SVGS[b] || ''}</span><span class="vcard-footer">${esc(b)}</span></button>`).join('');
    const toneCards = skinTones.map((t) => `<button type="button" class="vcard" data-toggle-key="skinTone" data-val="${esc(t)}" aria-pressed="${state.skinTone === t}"><span class="vcard-media compact">${SKIN_TONE_SVGS[t] || ''}</span><span class="vcard-footer">${esc(t)}</span></button>`).join('');

    let html = `
      <div class="section">
        <div class="section-head"><span class="section-title">视觉风格</span></div>
        ${carouselHtml('c-style', '视觉风格', styleCards)}
        ${customOpen.photoStyle ? customDrawerHtml('photoStyle', '视觉风格', FIELD_MAP.photoStyle.customPlaceholder, customStyleVal) : ''}
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">体型</span>
          ${refButton('bodyType', state.bodyType === defaults.bodyType)}
        </div>
        ${carouselHtml('c-body', '体型', bodyCards)}
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">身高</span>
          ${refButton('height', state.height === defaults.height)}
        </div>
        <div class="segmented" role="group" aria-label="身高">
          ${heights.map((h) => `<button type="button" class="seg-btn" data-toggle-key="height" data-val="${esc(h)}" aria-pressed="${state.height === h}">${esc(h)}</button>`).join('')}
        </div>
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">肤色</span>
          ${refButton('skinTone', state.skinTone === defaults.skinTone)}
        </div>
        ${carouselHtml('c-tone', '肤色', toneCards)}
      </div>
    `;

    if (isPhoto()) {
      const stateCards = skinStates.map((st) => `<button type="button" class="vcard" data-key="skinState" data-val="${esc(st)}" aria-pressed="${state.skinState === st}"><span class="vcard-media compact">${SKIN_STATE_SVGS[st] || ''}</span><span class="vcard-footer">${esc(st)}</span></button>`).join('');
      html += `
        <div class="section">
          <div class="section-head"><span class="section-title">皮肤状态</span></div>
          ${carouselHtml('c-skinstate', '皮肤状态', stateCards)}
        </div>

        <div class="section">
          <div class="section-head"><span class="section-title">肤质细节</span></div>
          <div class="segmented" role="group" aria-label="肤质细节">
            ${skinDetails.map((d) => `<button type="button" class="seg-btn" data-key="skinDetail" data-val="${esc(d)}" aria-pressed="${state.skinDetail === d}">${esc(d)}</button>`).join('')}
          </div>
        </div>
      `;
    }
    return html;
  }

  function renderOutfit() {
    const hairs = FIELD_MAP.hairStyle.options;
    const hairColors = FIELD_MAP.hairColor.options;
    const outfits = FIELD_MAP.outfit.options;
    const eyeColors = FIELD_MAP.eyeColor.options;
    const angles = FIELD_MAP.portraitAngle.options;

    const customHairVal = hairs.includes(state.hairStyle) || state.hairStyle === defaults.hairStyle ? '' : state.hairStyle;
    const customOutfitVal = outfits.includes(state.outfit) || state.outfit === defaults.outfit ? '' : state.outfit;
    const customEyeVal = eyeColors.includes(state.eyeColor) ? '' : state.eyeColor;

    const hairCards = hairs.map((h) => `<button type="button" class="vcard" data-toggle-key="hairStyle" data-val="${esc(h)}" aria-pressed="${!customOpen.hairStyle && state.hairStyle === h}"><span class="vcard-media">${HAIR_SVGS[h] || ''}</span><span class="vcard-footer">${esc(h)}</span></button>`).join('') + customCardHtml('hairStyle', Boolean(customHairVal));
    const hairColorCards = hairColors.map((c) => `<button type="button" class="vcard" data-toggle-key="hairColor" data-val="${esc(c)}" aria-pressed="${state.hairColor === c}"><span class="vcard-media">${HAIR_COLOR_SVGS[c] || ''}</span><span class="vcard-footer">${esc(c)}</span></button>`).join('');
    const outfitCards = outfits.map((o) => `<button type="button" class="vcard" data-toggle-key="outfit" data-val="${esc(o)}" aria-pressed="${!customOpen.outfit && state.outfit === o}"><span class="vcard-media">${OUTFIT_SVGS[o] || ''}</span><span class="vcard-footer">${esc(o)}</span></button>`).join('') + customCardHtml('outfit', Boolean(customOutfitVal));
    const eyeCards = eyeColors.map((ec) => `<button type="button" class="vcard" data-toggle-key="eyeColor" data-val="${esc(ec)}" aria-pressed="${!customOpen.eyeColor && state.eyeColor === ec}"><span class="vcard-media compact">${EYE_COLOR_SVGS[ec] || ''}</span><span class="vcard-footer">${esc(ec)}</span></button>`).join('') + customCardHtml('eyeColor', Boolean(customEyeVal));
    const angleCards = angles.map((a) => `<button type="button" class="vcard" data-key="portraitAngle" data-val="${esc(a)}" aria-pressed="${state.portraitAngle === a}"><span class="vcard-media">${ANGLE_SVGS[a] || ''}</span><span class="vcard-footer">${esc(a)}</span></button>`).join('');

    return `
      <div class="section">
        <div class="section-head">
          <span class="section-title">发型</span>
          ${refButton('hairStyle', state.hairStyle === defaults.hairStyle)}
        </div>
        ${carouselHtml('c-hair', '发型', hairCards)}
        ${customOpen.hairStyle ? customDrawerHtml('hairStyle', '发型', FIELD_MAP.hairStyle.customPlaceholder, customHairVal) : ''}
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">头发颜色</span>
          ${refButton('hairColor', state.hairColor === defaults.hairColor)}
        </div>
        ${carouselHtml('c-haircolor', '头发颜色', hairColorCards)}
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">外衣</span>
          ${refButton('outfit', state.outfit === defaults.outfit)}
        </div>
        ${carouselHtml('c-outfit', '外衣', outfitCards)}
        ${customOpen.outfit ? customDrawerHtml('outfit', '外衣', FIELD_MAP.outfit.customPlaceholder, customOutfitVal) : ''}
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">眼睛颜色</span>
          ${refButton('eyeColor', state.eyeColor.trim() === '')}
        </div>
        ${carouselHtml('c-eye', '眼睛颜色', eyeCards)}
        ${customOpen.eyeColor ? customDrawerHtml('eyeColor', '眼睛颜色', FIELD_MAP.eyeColor.customPlaceholder, customEyeVal) : ''}
      </div>

      <div class="section two-col">
        <div>
          <div class="section-head"><span class="section-title">胸像角度</span></div>
          ${carouselHtml('c-angle', '胸像角度', angleCards)}
        </div>
        <div>
          <div class="section-head"><label class="section-title" for="in-etc">补充外形</label></div>
          <textarea id="in-etc" class="text-area" data-text="etc" maxlength="3000" placeholder="${esc(FIELD_MAP.etc.placeholder)}">${esc(state.etc)}</textarea>
        </div>
      </div>
    `;
  }

  function renderEmotion() {
    const emotions = FIELD_MAP.emotion.options;
    const gazes = FIELD_MAP.gaze.options;
    const intensities = FIELD_MAP.emotionIntensity.options;
    const hasCustomEmo = state.emoNote.trim().length > 0;

    const emoCards = emotions.map((name) => `<button type="button" class="vcard" data-key="emotion" data-val="${esc(name)}" aria-pressed="${!hasCustomEmo && state.emotion === name}"><span class="vcard-media">${EMO_SVGS[name] || ''}</span><span class="vcard-footer">${esc(name)}</span></button>`).join('');
    const gazeCards = gazes.map((g) => `<button type="button" class="vcard" data-key="gaze" data-val="${esc(g)}" aria-pressed="${state.gaze === g}"><span class="vcard-media compact">${gazeSvg(g)}</span><span class="vcard-footer">${esc(g)}</span></button>`).join('');

    return `
      <div class="section ${hasCustomEmo ? 'dimmed' : ''}">
        <div class="section-head"><span class="section-title">面部情绪</span></div>
        ${carouselHtml('c-emo', '面部情绪', emoCards)}
      </div>

      <div class="section ${hasCustomEmo ? 'dimmed' : ''}">
        <div class="section-head"><span class="section-title">视线</span></div>
        ${carouselHtml('c-gaze', '视线', gazeCards)}
      </div>

      <div class="section ${hasCustomEmo ? 'dimmed' : ''}">
        <div class="section-head"><span class="section-title">表情强度</span></div>
        <div class="segmented" role="group" aria-label="表情强度">
          ${intensities.map((v) => `<button type="button" class="seg-btn" data-key="emotionIntensity" data-val="${esc(v)}" aria-pressed="${state.emotionIntensity === v}">${esc(v)}</button>`).join('')}
        </div>
      </div>

      <div class="section">
        <div class="section-head"><label class="section-title" for="in-emoNote">自定义情绪</label></div>
        <textarea id="in-emoNote" class="text-area" data-text="emoNote" maxlength="3000" placeholder="${esc(FIELD_MAP.emoNote.placeholder)}">${esc(state.emoNote)}</textarea>
      </div>
    `;
  }

  function render(animate = false) {
    const savedScroll = {};
    $('paneBody').querySelectorAll('.card-strip[id]').forEach((el) => {
      if (el.scrollLeft > 0) savedScroll[el.id] = el.scrollLeft;
    });
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.tab === activeTab));
    });
    const content =
      activeTab === 'basics' ? renderBasics() :
      activeTab === 'outfit' ? renderOutfit() :
      renderEmotion();
    $('paneBody').innerHTML = animate ? `<div class="pane-anim">${content}</div>` : content;
    for (const [id, left] of Object.entries(savedScroll)) {
      const el = $(id);
      if (el) {
        el.style.scrollBehavior = 'auto';
        el.scrollLeft = left;
        el.style.scrollBehavior = '';
      }
    }
    syncAllCarousels();
    updatePrompt();
  }

  /* ── Event Bindings ── */
  document.querySelector('.theme-seg').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-mode]');
    if (!btn) return;
    themeMode = btn.dataset.themeMode;
    applyTheme();
  });

  document.querySelector('.tabs-bar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tab]');
    if (!btn || btn.dataset.tab === activeTab) return;
    activeTab = btn.dataset.tab;
    render(true);
  });

  $('paneBody').addEventListener('click', (e) => {
    const arrow = e.target.closest('.carousel-arrow');
    if (arrow) {
      const strip = arrow.closest('.carousel')?.querySelector('.card-strip');
      if (strip) strip.scrollBy({ left: Number(arrow.dataset.scrollDir) * Math.max(240, strip.clientWidth * 0.65), behavior: 'smooth' });
      return;
    }
    const clearCustom = e.target.closest('[data-clear-custom]');
    if (clearCustom) {
      const k = clearCustom.dataset.clearCustom;
      state[k] = defaults[k];
      render();
      $('paneBody').querySelector(`[data-custom-input="${k}"]`)?.focus();
      return;
    }
    const openCustom = e.target.closest('[data-open-custom]');
    if (openCustom) {
      const k = openCustom.dataset.openCustom;
      customOpen[k] = !customOpen[k];
      if (!customOpen[k]) state[k] = defaults[k];
      render();
      if (customOpen[k]) $('paneBody').querySelector(`[data-custom-input="${k}"]`)?.focus();
      return;
    }
    const refBtn = e.target.closest('[data-ref-default]');
    if (refBtn) {
      const k = refBtn.dataset.refDefault;
      state[k] = defaults[k];
      delete customOpen[k];
      render();
      return;
    }
    const toggle = e.target.closest('[data-toggle-key]');
    if (toggle) {
      const k = toggle.dataset.toggleKey;
      const v = toggle.dataset.val;
      delete customOpen[k];
      state[k] = state[k] === v ? defaults[k] : v;
      render();
      return;
    }
    const pick = e.target.closest('[data-key]');
    if (pick) {
      const k = pick.dataset.key;
      delete customOpen[k];
      state[k] = pick.dataset.val;
      if (k === 'emotion' && state.emoNote.trim()) state.emoNote = '';
      render();
    }
  });

  /* Mouse drag-to-scroll on horizontal carousels */
  let dragState = null;
  $('paneBody').addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const strip = e.target.closest('.card-strip');
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    dragState = { strip, startX: e.clientX, startScroll: strip.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    if (!dragState.moved && Math.abs(dx) > 6) {
      dragState.moved = true;
      dragState.strip.classList.add('is-dragging');
    }
    if (dragState.moved) dragState.strip.scrollLeft = dragState.startScroll - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!dragState) return;
    const wasMoved = dragState.moved;
    dragState.strip.classList.remove('is-dragging');
    dragState = null;
    if (wasMoved) {
      const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      $('paneBody').addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => $('paneBody').removeEventListener('click', swallow, { capture: true }), 0);
    }
  });

  $('paneBody').addEventListener('input', (e) => {
    const ck = e.target.dataset.customInput;
    if (ck) {
      const val = e.target.value.trim();
      state[ck] = val ? e.target.value : defaults[ck];
      const sec = e.target.closest('.section');
      const refBtn = sec?.querySelector('[data-ref-default]');
      if (refBtn) refBtn.setAttribute('aria-pressed', String(state[ck] === defaults[ck]));
      const clr = sec?.querySelector(`[data-clear-custom="${ck}"]`);
      if (clr) clr.hidden = !e.target.value;
      const customBtn = sec?.querySelector(`[data-open-custom="${ck}"] span`);
      if (customBtn) customBtn.textContent = val ? '已自定义' : '自定义';
      updatePrompt();
      return;
    }
    const tk = e.target.dataset.text;
    if (tk) {
      const prevEmpty = tk === 'emoNote' ? state.emoNote.trim() === '' : false;
      state[tk] = e.target.value;
      if (tk === 'emoNote' && prevEmpty !== (state.emoNote.trim() === '')) {
        const pos = e.target.selectionStart;
        render();
        const el = $('in-emoNote');
        el.focus();
        el.setSelectionRange(pos, pos);
        return;
      }
      updatePrompt();
    }
  });

  $('summaryBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-clear]');
    if (!btn) return;
    const k = btn.dataset.clear;
    state[k] = defaults[k];
    delete customOpen[k];
    render();
  });

  $('promptOut').addEventListener('input', () => {
    manualEdit = true;
    $('resyncBtn').hidden = false;
    $('charCount').textContent = $('promptOut').value.length.toLocaleString('zh-CN') + ' 字符';
    saveDraft();
  });

  $('resyncBtn').addEventListener('click', () => {
    manualEdit = false;
    updatePrompt();
    showToast('已恢复实时同步');
  });

  $('copyBtn').addEventListener('click', async () => {
    const val = $('promptOut').value;
    if (!val.trim()) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(val);
      copied = true;
    } catch {
      $('promptOut').focus();
      $('promptOut').select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
    }
    if (!copied) {
      showToast('已选中提示词，请按 ⌘C 或 Ctrl+C 复制');
      return;
    }
    $('copyLabel').textContent = '已复制';
    $('copyIcon').innerHTML = '<path d="M4.5 12.5L9.5 17.5L19.5 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    showToast('已复制 · 记得在生图网站附上人物参考照片');
    setTimeout(() => {
      $('copyLabel').textContent = '复制提示词';
      $('copyIcon').innerHTML = '<rect x="8" y="8" width="12" height="13" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M16 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1" stroke="currentColor" stroke-width="1.9"/>';
    }, 1800);
  });

  $('resetAll').addEventListener('click', () => {
    if (restoreBeforeReset) {
      ({ state, customOpen, activeTab, manualEdit, manualPrompt } = restoreBeforeReset);
      restoreBeforeReset = null;
      $('resetAll').textContent = '恢复默认';
      render();
      showToast('已恢复刚才的设定');
      return;
    }
    restoreBeforeReset = {
      state: { ...state },
      customOpen: { ...customOpen },
      activeTab,
      manualEdit,
      manualPrompt: manualEdit ? $('promptOut').value : ''
    };
    state = { ...defaults };
    customOpen = {};
    manualEdit = false;
    manualPrompt = '';
    $('resetAll').textContent = '撤销重置';
    render();
    showToast('已恢复默认，可点击「撤销重置」返回');
  });

  $('openExample').addEventListener('click', () => $('exampleDlg').showModal());
  $('closeExample').addEventListener('click', () => $('exampleDlg').close());
  $('exampleDlg').addEventListener('click', (e) => {
    if (e.target === $('exampleDlg')) $('exampleDlg').close();
  });

  window.addEventListener('resize', () => document.querySelectorAll('.carousel').forEach(updateCarouselEdges));

  loadDraft();
  applyTheme();
  render(false);
})();
