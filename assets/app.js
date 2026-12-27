(function () {
  'use strict';

  const { sections, defaults } = window.CharacterSchema;
  const DRAFT_KEY = 'character-studio.draft.v1';
  const THEME_KEY = 'character-studio.theme.v1';
  const THUMB_VER = 'v=9';

  const PREV_SVG = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const NEXT_SVG = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const PLUS_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.5V12.5M3.5 8H12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const REF_CHECK = '<span class="ref-check" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  /* ── Complete 78 Photographic WebP Thumbnails ── */
  const PHOTO_THUMBS = {
    'photoStyle|逼真真人': 'assets/thumbs/style-photo.webp',
    'photoStyle|超写实': 'assets/thumbs/style-hyper.webp',
    'photoStyle|游戏角色': 'assets/thumbs/style-game.webp',
    'photoStyle|动画电影': 'assets/thumbs/style-anime.webp',
    'photoStyle|3D 渲染': 'assets/thumbs/style-3d.webp',
    'bodyType|纤瘦': 'assets/thumbs/body-skinny.webp',
    'bodyType|苗条': 'assets/thumbs/body-slim.webp',
    'bodyType|普通': 'assets/thumbs/body-average.webp',
    'bodyType|曲线': 'assets/thumbs/body-curvy.webp',
    'bodyType|肌肉': 'assets/thumbs/body-muscular.webp',
    'bodyType|微胖': 'assets/thumbs/body-chubby.webp',
    'skinTone|白皙': 'assets/thumbs/tone-fair.webp',
    'skinTone|浅色': 'assets/thumbs/tone-light.webp',
    'skinTone|自然': 'assets/thumbs/tone-medium.webp',
    'skinTone|小麦色': 'assets/thumbs/tone-tan.webp',
    'skinTone|深色': 'assets/thumbs/tone-dark.webp',
    'skinState|自然半哑光': 'assets/thumbs/skin-matte.webp',
    'skinState|运动后微汗': 'assets/thumbs/skin-sweat.webp',
    'skinState|雨后湿润': 'assets/thumbs/skin-rain.webp',
    'skinState|轻薄底妆': 'assets/thumbs/skin-makeup.webp',
    'hairStyle|长直发': 'assets/thumbs/hair-long-straight.webp',
    'hairStyle|大波浪卷': 'assets/thumbs/hair-wavy.webp',
    'hairStyle|羊毛卷': 'assets/thumbs/hair-wool.webp',
    'hairStyle|双马尾': 'assets/thumbs/hair-twintails.webp',
    'hairStyle|齐肩短发': 'assets/thumbs/hair-shoulder.webp',
    'hairStyle|波波头': 'assets/thumbs/hair-bob.webp',
    'hairStyle|寸头': 'assets/thumbs/hair-buzz.webp',
    'hairStyle|高马尾': 'assets/thumbs/hair-ponytail.webp',
    'hairStyle|丸子头': 'assets/thumbs/hair-bun.webp',
    'hairStyle|编发': 'assets/thumbs/hair-braid.webp',
    'hairColor|黑色': 'assets/thumbs/hc-black.webp',
    'hairColor|深棕': 'assets/thumbs/hc-brown.webp',
    'hairColor|金色': 'assets/thumbs/hc-blonde.webp',
    'hairColor|红色': 'assets/thumbs/hc-red.webp',
    'hairColor|银灰': 'assets/thumbs/hc-silver.webp',
    'hairColor|白色': 'assets/thumbs/hc-white.webp',
    'outfit|T 恤牛仔裤': 'assets/thumbs/outfit-tee-jeans.webp',
    'outfit|连帽卫衣': 'assets/thumbs/outfit-hoodie.webp',
    'outfit|针织毛衣': 'assets/thumbs/outfit-sweater.webp',
    'outfit|牛仔外套': 'assets/thumbs/outfit-denim.webp',
    'outfit|衬衫长裤': 'assets/thumbs/outfit-shirt.webp',
    'outfit|西装套装': 'assets/thumbs/outfit-suit.webp',
    'outfit|风衣': 'assets/thumbs/outfit-trench.webp',
    'outfit|连衣裙': 'assets/thumbs/outfit-dress.webp',
    'outfit|旗袍': 'assets/thumbs/outfit-qipao.webp',
    'outfit|羽绒服': 'assets/thumbs/outfit-down.webp',
    'eyeColor|深棕色': 'assets/thumbs/eye-brown.webp',
    'eyeColor|黑色': 'assets/thumbs/eye-black.webp',
    'eyeColor|琥珀色': 'assets/thumbs/eye-amber.webp',
    'eyeColor|灰蓝色': 'assets/thumbs/eye-bluegrey.webp',
    'eyeColor|翠绿色': 'assets/thumbs/eye-green.webp',
    'eyeColor|浅灰色': 'assets/thumbs/eye-lightgrey.webp',
    'eyeColor|紫罗兰': 'assets/thumbs/eye-violet.webp',
    'portraitAngle|左侧 3/4': 'assets/thumbs/angle-left.webp',
    'portraitAngle|正面': 'assets/thumbs/angle-front.webp',
    'portraitAngle|右侧 3/4': 'assets/thumbs/angle-right.webp',
    'emotion|平静': 'assets/thumbs/emo-calm.webp',
    'emotion|淡淡微笑': 'assets/thumbs/emo-soft-smile.webp',
    'emotion|大笑': 'assets/thumbs/emo-laugh.webp',
    'emotion|自信': 'assets/thumbs/emo-confident.webp',
    'emotion|温柔': 'assets/thumbs/emo-gentle.webp',
    'emotion|俏皮': 'assets/thumbs/emo-playful.webp',
    'emotion|坏笑': 'assets/thumbs/emo-smirk.webp',
    'emotion|冰冷': 'assets/thumbs/emo-cold.webp',
    'emotion|严肃': 'assets/thumbs/emo-serious.webp',
    'emotion|专注': 'assets/thumbs/emo-focused.webp',
    'emotion|好奇': 'assets/thumbs/emo-curious.webp',
    'emotion|惊讶': 'assets/thumbs/emo-surprised.webp',
    'emotion|悲伤': 'assets/thumbs/emo-sad.webp',
    'emotion|含泪': 'assets/thumbs/emo-teary.webp',
    'emotion|愤怒': 'assets/thumbs/emo-angry.webp',
    'emotion|紧张': 'assets/thumbs/emo-nervous.webp',
    'gaze|随表情': 'assets/thumbs/gaze-auto.webp',
    'gaze|看向镜头': 'assets/thumbs/gaze-camera.webp',
    'gaze|看向画面左侧': 'assets/thumbs/gaze-left.webp',
    'gaze|看向画面右侧': 'assets/thumbs/gaze-right.webp',
    'gaze|微微垂眸': 'assets/thumbs/gaze-down.webp',
    'gaze|闭眼': 'assets/thumbs/gaze-closed.webp'
  };

  function thumbHtml(key, val, eager = false) {
    const src = PHOTO_THUMBS[key + '|' + val];
    return src ? `<img src="${src}?${THUMB_VER}" alt="" draggable="false" ${eager ? '' : 'loading="lazy" '}decoding="async">` : '';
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

  function customDrawerHtml(key, label, placeholder, val, open) {
    return `<div class="custom-drawer" data-custom-drawer="${key}" ${open ? '' : 'hidden'}><input type="text" class="text-input" data-custom-input="${key}" aria-label="自定义${esc(label)}" placeholder="${esc(placeholder)}" maxlength="3000" value="${esc(val)}"><button type="button" class="clear-input-btn" data-clear-custom="${key}" aria-label="清空自定义${esc(label)}" ${val ? '' : 'hidden'}>×</button></div>`;
  }

  function getCustomVal(key) {
    const opts = FIELD_MAP[key]?.options || [];
    const val = state[key];
    if (!val || opts.includes(val) || val === defaults[key]) return '';
    return val;
  }

  function updateCarouselEdges(carousel) {
    const strip = carousel.querySelector('.card-strip');
    if (!strip) return;
    const max = strip.scrollWidth - strip.clientWidth;
    carousel.classList.toggle('can-left', strip.scrollLeft > 4);
    carousel.classList.toggle('can-right', max > 4 && strip.scrollLeft < max - 4);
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
    const dockMeta = $('dockMeta');
    if (dockMeta) {
      dockMeta.textContent = manualEdit
        ? '提示词已手动微调'
        : keys.length ? `已调整 ${keys.length} 项设定` : '默认基准 · 逼真真人';
    }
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
    const customStyleVal = getCustomVal('photoStyle');

    const styleCards = styles.map((s) => `<button type="button" class="vcard" data-key="photoStyle" data-val="${esc(s)}" aria-pressed="${!customOpen.photoStyle && state.photoStyle === s}"><span class="vcard-media">${thumbHtml('photoStyle', s, true)}</span><span class="vcard-footer">${esc(s)}</span></button>`).join('') + customCardHtml('photoStyle', Boolean(customStyleVal));
    const bodyCards = bodies.map((b) => `<button type="button" class="vcard" data-toggle-key="bodyType" data-val="${esc(b)}" aria-pressed="${state.bodyType === b}"><span class="vcard-media">${thumbHtml('bodyType', b, true)}</span><span class="vcard-footer">${esc(b)}</span></button>`).join('');
    const toneCards = skinTones.map((t) => `<button type="button" class="vcard" data-toggle-key="skinTone" data-val="${esc(t)}" aria-pressed="${state.skinTone === t}"><span class="vcard-media compact">${thumbHtml('skinTone', t)}</span><span class="vcard-footer">${esc(t)}</span></button>`).join('');
    const stateCards = skinStates.map((st) => `<button type="button" class="vcard" data-key="skinState" data-val="${esc(st)}" aria-pressed="${state.skinState === st}"><span class="vcard-media compact">${thumbHtml('skinState', st)}</span><span class="vcard-footer">${esc(st)}</span></button>`).join('');
    const photoHidden = isPhoto() ? '' : 'hidden';

    return `
      <div class="section">
        <div class="section-head"><span class="section-title">视觉风格</span></div>
        ${carouselHtml('c-style', '视觉风格', styleCards)}
        ${customDrawerHtml('photoStyle', '视觉风格', FIELD_MAP.photoStyle.customPlaceholder, customStyleVal, Boolean(customOpen.photoStyle))}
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

      <div class="section" data-photo-only ${photoHidden}>
        <div class="section-head"><span class="section-title">皮肤状态</span></div>
        ${carouselHtml('c-skinstate', '皮肤状态', stateCards)}
      </div>

      <div class="section" data-photo-only ${photoHidden}>
        <div class="section-head"><span class="section-title">肤质细节</span></div>
        <div class="segmented" role="group" aria-label="肤质细节">
          ${skinDetails.map((d) => `<button type="button" class="seg-btn" data-key="skinDetail" data-val="${esc(d)}" aria-pressed="${state.skinDetail === d}">${esc(d)}</button>`).join('')}
        </div>
      </div>
    `;
  }

  function renderOutfit() {
    const hairs = FIELD_MAP.hairStyle.options;
    const hairColors = FIELD_MAP.hairColor.options;
    const outfits = FIELD_MAP.outfit.options;
    const eyeColors = FIELD_MAP.eyeColor.options;
    const angles = FIELD_MAP.portraitAngle.options;

    const customHairVal = getCustomVal('hairStyle');
    const customOutfitVal = getCustomVal('outfit');
    const customEyeVal = getCustomVal('eyeColor');

    const hairCards = hairs.map((h) => `<button type="button" class="vcard" data-toggle-key="hairStyle" data-val="${esc(h)}" aria-pressed="${!customOpen.hairStyle && state.hairStyle === h}"><span class="vcard-media">${thumbHtml('hairStyle', h)}</span><span class="vcard-footer">${esc(h)}</span></button>`).join('') + customCardHtml('hairStyle', Boolean(customHairVal));
    const hairColorCards = hairColors.map((c) => `<button type="button" class="vcard" data-toggle-key="hairColor" data-val="${esc(c)}" aria-pressed="${state.hairColor === c}"><span class="vcard-media">${thumbHtml('hairColor', c)}</span><span class="vcard-footer">${esc(c)}</span></button>`).join('');
    const outfitCards = outfits.map((o) => `<button type="button" class="vcard" data-toggle-key="outfit" data-val="${esc(o)}" aria-pressed="${!customOpen.outfit && state.outfit === o}"><span class="vcard-media">${thumbHtml('outfit', o)}</span><span class="vcard-footer">${esc(o)}</span></button>`).join('') + customCardHtml('outfit', Boolean(customOutfitVal));
    const eyeCards = eyeColors.map((ec) => `<button type="button" class="vcard" data-toggle-key="eyeColor" data-val="${esc(ec)}" aria-pressed="${!customOpen.eyeColor && state.eyeColor === ec}"><span class="vcard-media compact">${thumbHtml('eyeColor', ec)}</span><span class="vcard-footer">${esc(ec)}</span></button>`).join('') + customCardHtml('eyeColor', Boolean(customEyeVal));
    const angleCards = angles.map((a) => `<button type="button" class="vcard" data-key="portraitAngle" data-val="${esc(a)}" aria-pressed="${state.portraitAngle === a}"><span class="vcard-media">${thumbHtml('portraitAngle', a)}</span><span class="vcard-footer">${esc(a)}</span></button>`).join('');

    return `
      <div class="section">
        <div class="section-head">
          <span class="section-title">发型</span>
          ${refButton('hairStyle', state.hairStyle === defaults.hairStyle)}
        </div>
        ${carouselHtml('c-hair', '发型', hairCards)}
        ${customDrawerHtml('hairStyle', '发型', FIELD_MAP.hairStyle.customPlaceholder, customHairVal, Boolean(customOpen.hairStyle))}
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
        ${customDrawerHtml('outfit', '外衣', FIELD_MAP.outfit.customPlaceholder, customOutfitVal, Boolean(customOpen.outfit))}
      </div>

      <div class="section">
        <div class="section-head">
          <span class="section-title">眼睛颜色</span>
          ${refButton('eyeColor', state.eyeColor.trim() === '')}
        </div>
        ${carouselHtml('c-eye', '眼睛颜色', eyeCards)}
        ${customDrawerHtml('eyeColor', '眼睛颜色', FIELD_MAP.eyeColor.customPlaceholder, customEyeVal, Boolean(customOpen.eyeColor))}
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

    const emoCards = emotions.map((name) => `<button type="button" class="vcard" data-key="emotion" data-val="${esc(name)}" aria-pressed="${!hasCustomEmo && state.emotion === name}"><span class="vcard-media">${thumbHtml('emotion', name)}</span><span class="vcard-footer">${esc(name)}</span></button>`).join('');
    const gazeCards = gazes.map((g) => `<button type="button" class="vcard" data-key="gaze" data-val="${esc(g)}" aria-pressed="${state.gaze === g}"><span class="vcard-media compact">${thumbHtml('gaze', g)}</span><span class="vcard-footer">${esc(g)}</span></button>`).join('');

    return `
      <div class="section ${hasCustomEmo ? 'dimmed' : ''}" data-emo-preset>
        <div class="section-head"><span class="section-title">面部情绪</span></div>
        ${carouselHtml('c-emo', '面部情绪', emoCards)}
      </div>

      <div class="section ${hasCustomEmo ? 'dimmed' : ''}" data-emo-preset>
        <div class="section-head"><span class="section-title">视线</span></div>
        ${carouselHtml('c-gaze', '视线', gazeCards)}
      </div>

      <div class="section ${hasCustomEmo ? 'dimmed' : ''}" data-emo-preset>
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

  /* Mount each tab panel once and update states in place so option thumbnails never tear down or flash on mobile */
  const mountedPanels = Object.create(null);

  function ensurePanel(tab) {
    if (mountedPanels[tab]) return mountedPanels[tab];
    const panel = document.createElement('div');
    panel.className = 'tab-panel';
    panel.dataset.panel = tab;
    panel.innerHTML =
      tab === 'basics' ? renderBasics() :
      tab === 'outfit' ? renderOutfit() :
      renderEmotion();
    $('paneBody').appendChild(panel);
    panel.querySelectorAll('.carousel').forEach((carousel) => {
      const strip = carousel.querySelector('.card-strip');
      if (!strip) return;
      strip.addEventListener('scroll', () => updateCarouselEdges(carousel), { passive: true });
    });
    mountedPanels[tab] = panel;
    return panel;
  }

  function syncPanelsInPlace() {
    const pane = $('paneBody');
    const photo = isPhoto();
    const hasCustomEmo = state.emoNote.trim().length > 0;

    pane.querySelectorAll('[data-key], [data-toggle-key]').forEach((btn) => {
      const k = btn.dataset.key || btn.dataset.toggleKey;
      const val = btn.dataset.val;
      const pressed = k === 'emotion'
        ? !hasCustomEmo && state.emotion === val
        : !customOpen[k] && state[k] === val;
      btn.setAttribute('aria-pressed', String(pressed));
    });

    pane.querySelectorAll('[data-ref-default]').forEach((btn) => {
      const k = btn.dataset.refDefault;
      const isDef = k === 'eyeColor' ? state.eyeColor.trim() === '' : state[k] === defaults[k];
      btn.setAttribute('aria-pressed', String(isDef));
    });

    pane.querySelectorAll('[data-open-custom]').forEach((btn) => {
      const k = btn.dataset.openCustom;
      const customVal = getCustomVal(k);
      btn.setAttribute('aria-pressed', String(Boolean(customOpen[k] || customVal)));
      const label = btn.querySelector('span');
      if (label) label.textContent = customVal ? '已自定义' : '自定义';
    });

    pane.querySelectorAll('[data-custom-drawer]').forEach((drawer) => {
      const k = drawer.dataset.customDrawer;
      drawer.hidden = !customOpen[k];
      const input = drawer.querySelector('[data-custom-input]');
      const customVal = getCustomVal(k);
      if (input && document.activeElement !== input && input.value !== customVal) {
        input.value = customVal;
      }
      const clr = drawer.querySelector('[data-clear-custom]');
      if (clr && input) clr.hidden = !input.value;
    });

    pane.querySelectorAll('[data-photo-only]').forEach((sec) => {
      const wasHidden = sec.hidden;
      sec.hidden = !photo;
      if (wasHidden && photo) {
        sec.querySelectorAll('.carousel').forEach(updateCarouselEdges);
      }
    });

    pane.querySelectorAll('[data-emo-preset]').forEach((sec) => {
      sec.classList.toggle('dimmed', hasCustomEmo);
    });

    pane.querySelectorAll('[data-text]').forEach((el) => {
      const k = el.dataset.text;
      if (document.activeElement !== el && el.value !== state[k]) {
        el.value = state[k];
      }
    });
  }

  function render(animate = false) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.setAttribute('aria-selected', String(btn.dataset.tab === activeTab));
    });
    const activePanel = ensurePanel(activeTab);
    for (const [tab, panel] of Object.entries(mountedPanels)) {
      const show = tab === activeTab;
      panel.hidden = !show;
      panel.classList.remove('pane-anim');
      if (show && animate) {
        void panel.offsetWidth;
        panel.classList.add('pane-anim');
      }
    }
    syncPanelsInPlace();
    activePanel.querySelectorAll('.carousel').forEach(updateCarouselEdges);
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
    if (window.innerWidth <= 1100 && window.scrollY > 10) window.scrollTo({ top: 0, behavior: 'instant' });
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
  let suppressClick = false;
  $('paneBody').addEventListener('dragstart', (e) => {
    if (e.target.closest('.card-strip')) e.preventDefault();
  });
  $('paneBody').addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest('.carousel-arrow')) return;
    const strip = e.target.closest('.card-strip');
    if (!strip || strip.scrollWidth <= strip.clientWidth + 1) return;
    dragState = { strip, startX: e.clientX, startScroll: strip.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const dx = e.clientX - dragState.startX;
    if (!dragState.moved && Math.abs(dx) > 5) {
      dragState.moved = true;
      dragState.strip.classList.add('is-dragging');
    }
    if (dragState.moved) {
      e.preventDefault();
      dragState.strip.scrollLeft = dragState.startScroll - dx;
    }
  });
  function endDrag() {
    if (!dragState) return;
    const wasMoved = dragState.moved;
    dragState.strip.classList.remove('is-dragging');
    dragState = null;
    if (wasMoved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
    }
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('blur', endDrag);
  $('paneBody').addEventListener('click', (e) => {
    if (!suppressClick) return;
    suppressClick = false;
    e.stopPropagation();
    e.preventDefault();
  }, { capture: true });

  $('paneBody').addEventListener('input', (e) => {
    const ck = e.target.dataset.customInput;
    if (ck) {
      const val = e.target.value.trim();
      state[ck] = val ? e.target.value : defaults[ck];
      syncPanelsInPlace();
      updatePrompt();
      return;
    }
    const tk = e.target.dataset.text;
    if (tk) {
      state[tk] = e.target.value;
      syncPanelsInPlace();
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
    renderSummary();
    saveDraft();
  });

  $('resyncBtn').addEventListener('click', () => {
    manualEdit = false;
    updatePrompt();
    showToast('已恢复实时同步');
  });

  const COPY_ICON_IDLE = '<rect x="8" y="8" width="12" height="13" rx="2" stroke="currentColor" stroke-width="1.9"/><path d="M16 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1" stroke="currentColor" stroke-width="1.9"/>';
  const COPY_ICON_DONE = '<path d="M4.5 12.5L9.5 17.5L19.5 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
  let copyResetTimer = null;

  async function copyPrompt() {
    const val = $('promptOut').value;
    if (!val.trim()) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(val);
      copied = true;
    } catch {
      const pane = $('outputPane');
      const wasHidden = window.innerWidth <= 1100 && !pane.classList.contains('is-open');
      if (wasHidden) setSheetOpen(true);
      $('promptOut').focus();
      $('promptOut').select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
    }
    if (!copied) {
      showToast('已选中提示词，请手动复制');
      return;
    }
    for (const [labelId, iconId] of [['copyLabel', 'copyIcon'], ['mobileCopyLabel', 'mobileCopyIcon']]) {
      if ($(labelId)) $(labelId).textContent = '已复制';
      if ($(iconId)) $(iconId).innerHTML = COPY_ICON_DONE;
    }
    showToast('已复制 · 记得附上人物参考照片');
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(() => {
      for (const [labelId, iconId] of [['copyLabel', 'copyIcon'], ['mobileCopyLabel', 'mobileCopyIcon']]) {
        if ($(labelId)) $(labelId).textContent = '复制提示词';
        if ($(iconId)) $(iconId).innerHTML = COPY_ICON_IDLE;
      }
    }, 1800);
  }

  $('copyBtn').addEventListener('click', copyPrompt);
  $('mobileCopyBtn').addEventListener('click', copyPrompt);

  function setSheetOpen(open) {
    const pane = $('outputPane');
    const backdrop = $('sheetBackdrop');
    const trigger = $('mobilePreviewBtn');
    if (!pane || !backdrop || !trigger) return;
    pane.classList.toggle('is-open', open);
    backdrop.hidden = !open;
    document.body.classList.toggle('sheet-lock', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  $('mobilePreviewBtn').addEventListener('click', () => {
    setSheetOpen(!$('outputPane').classList.contains('is-open'));
  });
  $('closeSheetBtn').addEventListener('click', () => setSheetOpen(false));
  $('sheetBackdrop').addEventListener('click', () => setSheetOpen(false));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('outputPane').classList.contains('is-open')) setSheetOpen(false);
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

  window.addEventListener('resize', () => {
    document.querySelectorAll('.carousel').forEach(updateCarouselEdges);
    if (window.innerWidth > 1100 && $('outputPane').classList.contains('is-open')) setSheetOpen(false);
  });

  loadDraft();
  applyTheme();
  render(false);
})();
