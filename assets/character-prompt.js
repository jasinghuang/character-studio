// 角色卡三视图提示词骨架，从 Poo AI V2 独立提取。
(function () {
  const g = window;
  const E = g.PromptEngine;
  const phrase = {
    '身高|矮': 'short stature', '身高|平均': 'average height', '身高|高': 'tall',
    '体型|纤瘦': 'skinny', '体型|苗条': 'slim build', '体型|普通': 'average build', '体型|曲线': 'curvy hourglass figure with a full bust, defined narrow waist and softly rounded hips', '体型|丰满': 'curvy hourglass figure with a full bust, defined narrow waist and softly rounded hips', '体型|结实': 'athletic toned build', '体型|肌肉': 'muscular build', '体型|微胖': 'chubby build',
    '肤色|白皙': 'fair skin', '肤色|浅色': 'light skin', '肤色|自然': 'medium skin tone', '肤色|小麦色': 'tan skin', '肤色|深色': 'dark skin',
    '头发颜色|黑色': 'black hair', '头发颜色|深棕': 'brown hair', '头发颜色|金色': 'blonde hair', '头发颜色|红色': 'red hair', '头发颜色|银灰': 'silver-gray hair', '头发颜色|白色': 'white hair',
    // CC4:发型预设(cascade 子项)→ 英文;自定义输入走 get() 兜底原样透传
    '发型|长直发': 'long straight hair', '发型|大波浪卷': 'big loose wavy curls', '发型|羊毛卷': 'tight wool curls', '发型|双马尾': 'twin tails',
    '发型|齐肩短发': 'shoulder-length bob', '发型|波波头': 'blunt bob cut', '发型|寸头': 'buzz cut', '发型|高马尾': 'high ponytail', '发型|丸子头': 'top-knot bun', '发型|编发': 'braided hair',
    // CC4:外衣预设(cascade 子项)→ 英文
    '外衣|T 恤牛仔裤': 'a T-shirt and jeans', '外衣|连帽卫衣': 'a hooded sweatshirt', '外衣|针织毛衣': 'a knitted sweater', '外衣|牛仔外套': 'a denim jacket',
    '外衣|衬衫长裤': 'a dress shirt and trousers', '外衣|西装套装': 'a tailored suit', '外衣|风衣': 'a trench coat', '外衣|连衣裙': 'a dress', '外衣|旗袍': 'a qipao', '外衣|羽绒服': 'a down jacket',
    '照片风格|逼真真人': 'This is a real photograph shot on a professional camera — natural photographic color, believable anatomy and material response, with detail appropriate to each view. Not a 3D render, not CGI, not a video game character model, not digital art, not an illustration.',
    '照片风格|超写实': 'High-resolution hyperrealistic photography — precise tonal transitions and material separation, with detail limited by each view\'s scale. Not a 3D render, not CGI, not digital art.',
    '照片风格|游戏角色': 'High-end AAA video game character render in Unreal Engine 5 — finely sculpted stylized-realistic 3D game-engine face and anatomy, game-ready PBR fabric, hair cards and subtle rim-lit studio shading. Translate the attached reference person, hair and outfit fully into a AAA video game character model across all three views. Pure game-engine 3D CG render — avoid photographic realism or live-action camera aesthetics.',
    '照片风格|动画电影': '2D Japanese animated feature-film character design sheet — clean hand-drawn dark ink line art, flat color fills with crisp cel-shaded shadows, stylized 2D anime facial proportions and graphic hair shapes. Translate the attached reference person, hair and outfit fully into 2D anime illustration across all three views. Pure 2D cel-shaded anime art — avoid photographic realism, 3D CGI, or live-action camera aesthetics.',
    '照片风格|3D 渲染': 'Stylized 3D animated feature-film character render (modern Pixar / Disney / high-end Blender CG aesthetic) — smooth sculpted 3D facial geometry, slightly enlarged glossy expressive 3D eyes, smooth stylized subsurface-scattering skin, sculpted stylized hair strands, and soft global illumination over 3D-modeled garments. Translate the attached reference person, hair and outfit fully into a stylized 3D CG character across all three views. Pure 3D CG render — avoid photographic realism or live-action camera aesthetics.',
    '上半身角度|正面': 'front view facing straight toward the camera', '上半身角度|右侧 3/4': 'three-quarter view with the head turned slightly to the right', '上半身角度|左侧 3/4': 'three-quarter view with the head turned slightly to the left', '上半身角度|四分之三（右）': 'three-quarter view with the head turned slightly to the right', '上半身角度|四分之三（左）': 'three-quarter view with the head turned slightly to the left',
  };
  const fixed = {
    opening: 'Professional character reference sheet, three views arranged side by side, each occupying one third of the frame width, 16:9 aspect ratio. Very light neutral-grey seamless backdrop, approximately #EDEDED — bright, near-white pale grey, not medium grey or dark grey. Keep the backdrop evenly lit and consistent in tone, with only faint soft contact shadows at the feet. All three views share this one single continuous backdrop — no divider lines, no borders, no gaps, no frames, no separators between the views; the backdrop flows seamlessly across the entire image as one unbroken space.',
    subjectsPhoto: 'SUBJECT MAP: The three sections depict different objects: LEFT is a clothing-only front display on an invisible support; CENTER is the reference person seen full-length from behind, including the back of the head and both human hands; RIGHT is a chest-up portrait of the reference person, preserving the facial features. The reference face belongs ONLY in RIGHT. Reference hair belongs ONLY in CENTER and RIGHT. Skin, gaze and expression instructions never add a visible person to LEFT. These section-specific subjects take precedence over appearance consistency.',
    subjectsStylized: 'SUBJECT MAP: The three sections depict different objects rendered in the selected visual style: LEFT is a clothing-only front display on an invisible support; CENTER is the reference person translated into the chosen visual medium, seen full-length from behind, including the back of the head and both human hands; RIGHT is a chest-up portrait of the reference person translated into the chosen visual medium with recognizable likeness. The reference face belongs ONLY in RIGHT. Reference hair belongs ONLY in CENTER and RIGHT. Gaze and expression instructions never add a visible person to LEFT. These section-specific subjects take precedence over appearance consistency.',
    leftBase: 'LEFT VIEW: clothing-only, front-facing, complete outfit display with natural worn volume and drape, supported invisibly. Display the garments from neckline to hems, including footwear if part of the outfit. Sleeves hang naturally at the sides and end in empty, hollow cuffs, with no hands or fingers emerging. Show only clothing: no human head, face, hair, neck, hands, fingers, exposed skin, visible body or visible mannequin parts anywhere in this section. The neckline, cuffs and uncovered gaps reveal the same backdrop; no flesh, stumps or cut surfaces.',
    center: 'CENTER VIEW: the reference person, full body, back view, standing upright naturally in the selected outfit. Keep the entire back of the head and the hairstyle visible from behind; no face visible. Both arms hang naturally at the sides, with both human hands visible below the sleeve cuffs, relaxed with fingers gently curled inward. Keep both hands within the frame, outside pockets and clear of the torso; do not remove the hands or apply the invisible-support effect here.',
    noText: 'Absolutely no text, no labels, no captions, no watermarks, no letters, no numbers, no logos anywhere in the image. Visual panels only.',
  };
  const get = (label, value) => phrase[label + '|' + value] || E.text(value);
  const same = (value) => E.omitted(value) || value === '与图片相同';

  // 状态只负责物理响应；区域纹理由景别和细节强度决定，避免全局堆叠毛孔。
  const skinStates = {
    '自然半哑光': {
      surface: 'Natural semi-matte skin, with restrained surface moisture and no added sweat or rain droplets.',
      reflection: 'Small, broken highlights may appear on the upper nose bridge, upper cheekbones and lower-lip center only where reached by the key light. The broad cheeks and jaw remain low-reflectance; avoid an all-over oily sheen.',
    },
    '运动后微汗': {
      surface: 'Light post-exercise perspiration on exposed skin, with localized moisture rather than a rain-wet surface.',
      reflection: 'A few fine sweat beads near the hairline and temples catch the key light. Moisture creates small localized highlights; the rest of the face retains its natural base reflectance without a uniform glossy coating.',
    },
    '雨后湿润': {
      surface: 'Residual rain moisture on exposed skin, with a thin uneven water film and a few small droplets; this is a wet skin state, not active rainfall in the studio.',
      reflection: 'Water creates localized specular reflections and a few small droplets on the face. Keep their brightness and position consistent with the key light and facial curvature, without turning the entire face into a mirror.',
    },
    '轻薄底妆': {
      surface: 'A thin, sheer makeup base with a softly satin finish, preserving the reference complexion and recognizable facial features.',
      reflection: 'Sheer makeup gently moderates surface contrast while preserving fine skin relief. Restrained highlights follow the key light on raised facial planes; no thick mask-like coverage or added sweat or rain droplets.',
    },
  };
  const skinDetails = {
    '柔和': 'Use subtle facial tonal variation and delicate lip texture at chest-up portrait scale. Keep microcontrast soft while retaining natural surface relief and the reference subject\'s age; avoid airbrushed, waxy or plastic skin.',
    '自然': 'At chest-up portrait scale, use fine forehead texture, slightly more noticeable pores around the nose, naturally varied cheek texture, delicate thin under-eye texture rather than coarse pores, and subtle vertical lip lines. Keep the amount of texture faithful to the reference subject and readable without exaggeration.',
    '精细': 'At chest-up portrait scale, resolve fine forehead texture, modest pores around the nose, varied cheek texture, delicate under-eye texture and vertical lip lines with a slightly moist lip center. Sparse translucent vellus hairs at the temples and outer cheeks appear only where the light grazes them. Preserve natural eyebrow and eyelash roots where visible, without enlarging pores, sharpening every hair or making the face look older.',
  };
  const gazeDirections = {
    '看向镜头': 'Direct the visible open eyes naturally toward the camera, with a clear point of attention.',
    '看向画面左侧': 'Direct the visible open eyes toward the left edge of the image as seen by the viewer.',
    '看向画面右侧': 'Direct the visible open eyes toward the right edge of the image as seen by the viewer.',
    '微微垂眸': 'Let the visible open eyes look slightly downward, with a gentle lowering of the eyelids.',
    '闭眼': 'Both eyes are gently closed, with natural eyelid contours; do not show irises or eye catchlights.',
  };
  // Keep all open-eye and gaze wording isolated from base/brows/cheeks/mouth so closed-eye and gaze overrides drop slots cleanly without patch tables.
  const emotionIntensities = {
    '克制': {
      prefix: 'restrained ',
      guide: 'Keep the expression restrained and micro-scale, with minimal facial distortion and no theatrical exaggeration.',
    },
    '自然': {
      prefix: '',
      guide: 'Keep facial muscle engagement natural and believable for this portrait.',
    },
    '明显': {
      prefix: 'pronounced ',
      guide: 'Let the facial tension and muscle engagement read clearly while keeping anatomy believable.',
    },
  };
  const emotionProfiles = {
    // 平静与喜
    '平静': {
      base: 'calm neutral expression',
      brows: 'relaxed brows at their natural resting height',
      eyes: 'calm relaxed eyelids with an unstrained, neutral expression',
      cheeks: 'relaxed cheeks and jaw with no tension',
      mouth: 'mouth fully closed with soft, resting lips',
    },
    '淡淡微笑': {
      base: 'soft gentle smile',
      brows: 'relaxed brows with a smooth forehead',
      eyes: 'gently softened lower eyelids with faint warmth at the outer corners',
      cheeks: 'slight upward lift in the cheeks without deep creases',
      mouth: 'lips closed with both corners gently upturned',
    },
    '灿烂笑容': {
      base: 'bright open smile',
      brows: 'slightly lifted, relaxed brows',
      eyes: 'warmly lifted lower eyelids with soft laughter lines at the outer corners',
      cheeks: 'rounded, lifted cheeks with natural smile folds',
      mouth: 'broad smile with upper teeth clearly visible and relaxed jaw',
    },
    '咧嘴笑': {
      base: 'cheerful wide grin',
      brows: 'lightly raised brows',
      eyes: 'upbeat, slightly narrowed lower eyelids with warm outer-corner crinkles',
      cheeks: 'full lifted cheeks',
      mouth: 'wide grin pulling the corners back with teeth showing',
    },
    '大笑': {
      base: 'laughing openly',
      brows: 'lifted, relaxed brows',
      eyes: 'joyfully crinkled outer eye corners with softly squeezed lower eyelids',
      cheeks: 'high, rounded cheeks with clear smile creases',
      mouth: 'open laughing mouth with teeth visible and dropped jaw',
    },
    '腼腆微笑': {
      base: 'bashful timid smile',
      brows: 'softly relaxed brows with slight inner-brow gentleness',
      eyes: 'soft, slightly shy eyelid tension',
      cheeks: 'subtle lift in the cheeks with a faint warm flush',
      mouth: 'small closed-lip smile with softly tucked corners',
      gazeMode: 'expression',
    },
    '坏笑': {
      base: 'confident smirk',
      brows: 'subtle asymmetric brow lift on one side',
      eyes: 'slightly narrowed lower eyelids with a knowing glint',
      cheeks: 'asymmetric cheek lift on the smiling side',
      mouth: 'lips closed with one corner of the mouth raised',
    },
    '俏皮': {
      base: 'playful mischievous expression',
      brows: 'one eyebrow lightly raised in a teasing arch',
      eyes: 'lively, lightly crinkled lower eyelids',
      cheeks: 'light upward lift in the cheeks',
      mouth: 'playful closed smile with a subtle upward curl at the corners',
    },
    '眨眼': {
      base: 'playful teasing expression',
      brows: 'lightly raised brow on the open side',
      eyes: 'playful wink, one eye closed with the other eye bright and amused',
      cheeks: 'gentle cheek lift on the winking side',
      mouth: 'light, playful closed smile',
    },
    // 开心与兴奋
    '开心': {
      base: 'happy cheerful expression',
      brows: 'relaxed, lightly lifted brows',
      eyes: 'bright, warm eyes with softly lifted lower eyelids',
      cheeks: 'naturally lifted cheeks',
      mouth: 'warm, relaxed smile with upturned corners',
    },
    '喜悦': {
      base: 'joyful beaming expression',
      brows: 'gently lifted, open brows',
      eyes: 'warm, smiling eye corners with uplifted lower eyelids',
      cheeks: 'visibly lifted, glowing cheeks',
      mouth: 'radiant open smile with softly parted lips',
    },
    '兴奋': {
      base: 'excited thrilled expression',
      brows: 'clearly raised, energized brows',
      eyes: 'wide, alert eyes with lifted upper eyelids',
      cheeks: 'high, energized cheek lift',
      mouth: 'enthusiastic open smile with slightly parted teeth',
    },
    '得意': {
      base: 'triumphant smug expression',
      brows: 'slightly arched, self-assured brows',
      eyes: 'lightly narrowed lower eyelids with composed amusement',
      cheeks: 'subtle cheek lift accompanying the grin',
      mouth: 'self-satisfied asymmetric grin with lips closed',
    },
    '自信': {
      base: 'confident self-assured expression',
      brows: 'steady, level brows with a calm forehead',
      eyes: 'steady, composed eyelids with calm poise',
      cheeks: 'relaxed cheeks and settled jaw',
      mouth: 'composed, subtle closed smile with balanced lip tension',
    },
    '傲娇': {
      base: 'haughty proud expression',
      brows: 'subtly elevated brows with cool composure',
      eyes: 'lightly hooded upper eyelids with a poised look',
      cheeks: 'firm cheeks with a slightly raised chin posture',
      mouth: 'slight pout with lightly pursed lips',
    },
    // 爱与感动
    '温柔': {
      base: 'gentle affectionate expression',
      brows: 'completely relaxed, softly arched brows',
      eyes: 'soft, relaxed eyelids with warm gentle attention',
      cheeks: 'delicate, relaxed cheek softness',
      mouth: 'tender closed smile with relaxed lips',
    },
    '深情': {
      base: 'deeply affectionate expression',
      brows: 'softly relaxed brows with a faint inner warmth',
      eyes: 'tender, steady eyelids with quiet emotional warmth',
      cheeks: 'softly relaxed cheeks without strain',
      mouth: 'gentle, barely upturned closed lips',
    },
    '感动': {
      base: 'deeply moved touched expression',
      brows: 'inner eyebrows subtly drawn upward in tender emotion',
      eyes: 'soft, slightly moist lower eyelid rims with quiet warmth',
      cheeks: 'gentle cheek lift with a soft emotional flush',
      mouth: 'soft, grateful closed smile with slightly quivering delicacy',
    },
    '渴望': {
      base: 'longing yearning expression',
      brows: 'inner brows subtly lifted with faint forehead softness',
      eyes: 'wistful, gently opened eyelids',
      cheeks: 'relaxed cheeks and slightly softened jaw',
      mouth: 'lips barely parted in quiet anticipation',
    },
    '害羞微笑': {
      base: 'shy bashful smile',
      brows: 'softly relaxed brows',
      eyes: 'gentle, slightly lowered upper eyelids',
      cheeks: 'softly lifted cheeks with a natural light blush',
      mouth: 'sweet, restrained closed smile with tucked corners',
      gazeMode: 'expression',
    },
    // 哀伤
    '悲伤': {
      base: 'sad sorrowful expression',
      brows: 'inner eyebrows drawn gently inward and upward',
      eyes: 'heavy, slightly softened eyelids with quiet sorrow',
      cheeks: 'slack, unlifted cheeks',
      mouth: 'relaxed lips with corners softly downturned',
      gazeMode: 'expression',
    },
    '含泪': {
      base: 'tearful sorrowful expression',
      brows: 'inner eyebrows lifted with tender tension between them',
      eyes: 'glistening moisture welling along the lower eyelid rims',
      cheeks: 'slight tension in the cheeks with a faint tear sheen near the lower rim',
      mouth: 'softly pressed, slightly downturned lips',
    },
    '哭泣': {
      base: 'crying expression',
      brows: 'inner eyebrows drawn tightly inward and upward',
      eyes: 'moist, reddened eyelid rims with slight squinting tension',
      cheeks: 'natural tear tracks glistening down the cheeks with slight flushing',
      mouth: 'trembling, downturned lips slightly parted',
    },
    '忧郁': {
      base: 'melancholy gloomy expression',
      brows: 'lightly heavy, flattened brows',
      eyes: 'slightly relaxed, heavy upper eyelids',
      cheeks: 'still, relaxed cheeks with low muscle tone',
      mouth: 'closed lips resting flat with a faint downward turn',
      gazeMode: 'expression',
    },
    '痛苦': {
      base: 'pained anguished expression',
      brows: 'brows knitted tightly inward and upward with a clear crease between them',
      eyes: 'tightly squeezed eyelids with strained outer corners',
      cheeks: 'raised upper cheeks and tensed nose bridge',
      mouth: 'grimacing, tense lips drawn back and slightly open',
    },
    '迷茫': {
      base: 'lost dazed expression',
      brows: 'slightly slack, faintly lifted inner brows',
      eyes: 'relaxed, slightly distant eyelids',
      cheeks: 'neutral, slack cheeks and relaxed jaw',
      mouth: 'lips resting neutrally or barely parted without tension',
      gazeMode: 'expression',
    },
    // 恐与忧
    '害怕': {
      base: 'scared fearful expression',
      brows: 'eyebrows raised and drawn slightly together',
      eyes: 'widened eyes with lifted upper eyelids and tense lower lids',
      cheeks: 'drawn, slightly tense cheeks',
      mouth: 'lips pulled slightly back and barely parted with jaw tension',
    },
    '惊恐': {
      base: 'terrified panicked expression',
      brows: 'eyebrows pulled high and tightly inward with horizontal forehead tension',
      eyes: 'wide, starkly opened eyelids showing clear sclera above the iris',
      cheeks: 'pulled, tight cheeks and flared nostrils',
      mouth: 'open, tense mouth with pulled-back corners',
    },
    '紧张': {
      base: 'nervous tense expression',
      brows: 'brows slightly drawn together with subtle forehead tension',
      eyes: 'alert, slightly tight eyelids',
      cheeks: 'tight jaw and restrained cheek tension',
      mouth: 'lips pressed lightly together or gently holding the lower lip',
    },
    '焦虑': {
      base: 'anxious uneasy expression',
      brows: 'inner brows drawn inward with a light crease between them',
      eyes: 'slightly widened, restless eyelid tension',
      cheeks: 'subtle tightness along the jawline',
      mouth: 'closed, slightly tense lips with faint downward pull',
    },
    '担忧': {
      base: 'worried concerned expression',
      brows: 'inner eyebrows angled softly upward and inward',
      eyes: 'concerned, gently focused eyelids',
      cheeks: 'softly restrained cheeks',
      mouth: 'closed lips with subtly downturned corners',
    },
    '疲惫': {
      base: 'tired exhausted expression',
      brows: 'heavy, unlifted brows',
      eyes: 'heavy, slightly drooping upper eyelids with tired under-eye relaxation',
      cheeks: 'slack cheeks with low facial tension',
      mouth: 'relaxed, flat closed lips',
    },
    '困倦': {
      base: 'sleepy drowsy expression',
      brows: 'softly relaxed, low brows',
      eyes: 'softly half-closed upper eyelids',
      cheeks: 'completely slack cheeks and heavy jaw',
      mouth: 'softly resting lips, closed or barely parted',
    },
    '无聊': {
      base: 'bored listless expression',
      brows: 'flat, unengaged brows',
      eyes: 'lightly lowered upper eyelids with flat, unenergetic tension',
      cheeks: 'completely neutral, unlifted cheeks',
      mouth: 'closed, flat lips with zero smile',
    },
    '叹气': {
      base: 'sighing exasperated expression',
      brows: 'inner brows slightly heavy with mild resignation',
      eyes: 'softly lowered upper eyelids',
      cheeks: 'relaxed, slightly deflated cheeks',
      mouth: 'lips slightly parted in a quiet exhale',
    },
    // 怒与蔑
    '愤怒': {
      base: 'angry expression',
      brows: 'eyebrows drawn downward and inward with a distinct vertical crease between them',
      eyes: 'narrowed, intense eyelids with taut lower lids',
      cheeks: 'clenched jaw and slight tension along the nostrils',
      mouth: 'lips pressed firmly together with slight downward tension at the corners',
    },
    '暴怒': {
      base: 'furious enraged expression',
      brows: 'eyebrows forced steeply downward and inward with deep glabella creases',
      eyes: 'hard, fiercely taut eyelids',
      cheeks: 'flushed cheeks, flared nostrils and tightly clenched jaw',
      mouth: 'tense, snarling or tightly compressed lips',
    },
    '恼火': {
      base: 'annoyed irritated expression',
      brows: 'brows slightly lowered and pulled inward',
      eyes: 'lightly narrowed, impatient eyelids',
      cheeks: 'mild jaw tightness',
      mouth: 'slight scowl with pressed lips and subtly downturned corners',
    },
    '皱眉': {
      base: 'frowning expression',
      brows: 'deeply furrowed brows drawn close together',
      eyes: 'slightly compressed upper eyelids beneath the lowered brow',
      cheeks: 'restrained cheek tension',
      mouth: 'firmly closed, neutral-to-downturned lips',
    },
    '轻蔑': {
      base: 'contemptuous disdainful expression',
      brows: 'one brow subtly flattened while the other stays cool and level',
      eyes: 'cool, slightly narrowed eyelids',
      cheeks: 'slight asymmetric tightness on one side of the mouth',
      mouth: 'subtle unilateral lip curl with closed mouth',
    },
    '嘲讽': {
      base: 'sneering mocking expression',
      brows: 'asymmetric, slightly arched brow',
      eyes: 'narrowed, sardonic lower eyelids',
      cheeks: 'asymmetric lift along one side of the nose and cheek',
      mouth: 'asymmetric smirk with one upper lip edge slightly raised',
    },
    '厌恶': {
      base: 'disgusted repulsed expression',
      brows: 'brows lowered over a scrunched bridge of the nose',
      eyes: 'narrowed eyelids with raised lower lids',
      cheeks: 'wrinkled nose bridge and lifted upper cheeks',
      mouth: 'upper lip drawn slightly upward with tense corners',
    },
    '冰冷': {
      base: 'cold emotionless expression',
      brows: 'completely flat, immobile brows',
      eyes: 'still, unblinking eyelid poise with zero warmth',
      cheeks: 'smooth, unmoved cheeks and firm jaw',
      mouth: 'flat, firmly closed lips with neutral corners',
    },
    // 惊与思
    '惊讶': {
      base: 'surprised expression',
      brows: 'eyebrows smoothly raised with light forehead lift',
      eyes: 'opened, alert eyelids with clear eye whites',
      cheeks: 'relaxed, slightly lengthened cheeks',
      mouth: 'lips slightly parted with a relaxed jaw',
    },
    '震惊': {
      base: 'shocked stunned expression',
      brows: 'eyebrows lifted high with clear forehead creases',
      eyes: 'widely opened eyelids in sudden astonishment',
      cheeks: 'drawn-down cheeks from the open jaw',
      mouth: 'jaw dropped with mouth clearly open',
    },
    '怀疑': {
      base: 'suspicious doubting expression',
      brows: 'one eyebrow subtly lowered while the other lifts slightly',
      eyes: 'slightly narrowed eyelids in quiet scrutiny',
      cheeks: 'minimal cheek movement with quiet composure',
      mouth: 'closed lips with a faint asymmetric press',
    },
    '困惑': {
      base: 'confused puzzled expression',
      brows: 'brows drawn lightly together with subtle asymmetry',
      eyes: 'mildly squinting, questioning eyelids',
      cheeks: 'relaxed cheeks',
      mouth: 'closed, slightly pursed or uncertain lips',
    },
    '好奇': {
      base: 'curious inquisitive expression',
      brows: 'eyebrows subtly raised with an open forehead',
      eyes: 'bright, alert eyelids with engaged attention',
      cheeks: 'lightly lifted, receptive cheeks',
      mouth: 'softly closed lips with a faint hint of engagement',
    },
    '专注': {
      base: 'focused attentive expression',
      brows: 'brows settled slightly lower in calm concentration',
      eyes: 'steady, slightly narrowed eyelids with composed focus',
      cheeks: 'still, composed cheeks and settled jaw',
      mouth: 'relaxed, firmly closed lips',
    },
    '坚定': {
      base: 'determined resolute expression',
      brows: 'level, slightly lowered brows with quiet resolve',
      eyes: 'steady, composed eyelids with clear determination',
      cheeks: 'firm jawline and composed cheeks',
      mouth: 'lips closed with steady, balanced firmness',
    },
    '严肃': {
      base: 'serious composed expression',
      brows: 'level, slightly lowered brows without anger',
      eyes: 'calm, steady eyelids',
      cheeks: 'composed cheeks and firm jaw',
      mouth: 'neutral, firmly closed lips',
    },
    '羞愧': {
      base: 'ashamed embarrassed expression',
      brows: 'inner brows subtly lifted in self-consciousness',
      eyes: 'softly lowered, self-conscious eyelids',
      cheeks: 'noticeable warm blush across the cheeks',
      mouth: 'tightly closed, slightly downturned lips',
      gazeMode: 'expression',
    },
    '慌乱': {
      base: 'flustered panicked expression',
      brows: 'tense, slightly lifted and knitted brows',
      eyes: 'widened, unsettled eyelids',
      cheeks: 'light warm flush and tense jaw',
      mouth: 'slightly parted, tense lips',
    },
    '漫不经心': {
      base: 'casual nonchalant expression',
      brows: 'relaxed, slightly indifferent brows',
      eyes: 'lightly relaxed upper eyelids with an unhurried look',
      cheeks: 'completely relaxed cheeks',
      mouth: 'softly closed, effortless neutral lips',
      gazeMode: 'expression',
    },
  };
  const has = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

  function resolvePerformance(v) {
    // 自定义可以同时表达情绪、强度、视线和闭眼状态，直接采用，不猜测或改写自由文本。
    if (!E.omitted(v.emoNote)) return { expression: E.text(v.emoNote), gaze: '', eyeDetail: '' };
    const emotion = same(v.emotion) ? '平静' : E.text(v.emotion);
    const intensity = emotionIntensities[has(emotionIntensities, v.emotionIntensity) ? v.emotionIntensity : '自然'];
    const gaze = has(gazeDirections, v.gaze) ? v.gaze : '随表情';
    const closed = gaze === '闭眼';
    const profile = has(emotionProfiles, emotion) ? emotionProfiles[emotion] : null;
    let expression;
    if (profile) {
      const cues = [profile.brows, closed ? '' : profile.eyes, profile.cheeks, profile.mouth].filter(Boolean);
      expression = intensity.prefix + profile.base + ' — ' + cues.join('; ') + '. ' + intensity.guide;
    } else {
      expression = intensity.prefix + emotion + '. ' + intensity.guide;
    }
    let direction = gazeDirections[gaze];
    if (!direction) {
      direction = profile && profile.gazeMode === 'expression'
        ? 'Let the gaze follow the chosen expression naturally.'
        : 'When an eye is open, let its gaze rest naturally toward the camera, with attention consistent with the chosen expression.';
    }
    return {
      expression,
      gaze: 'Gaze: ' + direction + ' Keep the selected head angle; eye direction does not turn the head.' + (emotion === '眨眼' && !closed ? ' Keep the wink; gaze direction applies only to the open eye.' : ''),
      eyeDetail: closed ? '' : 'For visibly open eyes only, retain natural iris variation and a delicate moist eye rim, with restrained catchlights matching the single studio key light. Let eyelid tension follow the expression.',
    };
  }

  function resolveStyle(photoStyle, isPhotoStyle) {
    if (has(phrase, '照片风格|' + photoStyle)) return phrase['照片风格|' + photoStyle];
    const custom = E.text(photoStyle).replace(/[.。]+$/, '');
    if (isPhotoStyle) return custom;
    return custom + '. Translate the attached reference person, hair and outfit fully into this visual style across all three views rather than keeping photographic realism.';
  }

  function resolveSkin(v, isPhotoStyle) {
    if (!isPhotoStyle) return null;
    const state = skinStates[has(skinStates, v.skinState) ? v.skinState : '自然半哑光'];
    const detail = skinDetails[has(skinDetails, v.skinDetail) ? v.skinDetail : '自然'];
    return {
      state: 'SKIN STATE: Applies only to visible skin in CENTER and RIGHT. ' + state.surface,
      fullBody: 'For any exposed skin in this full-body view, describe overall tone and broad surface reflectance only, clearly distinct from clothing sheen. Keep detail appropriate to this view\'s scale.',
      portrait: [
        'PORTRAIT SKIN: ' + detail,
        'Retain the subtle color variation, marks and age-appropriate fine creases supported by the reference; do not add freckles, scars or wrinkles merely to imply realism. Temporary changes arise only from the selected expression or skin state.',
        state.reflection,
        'Let the selected expression naturally shape the eyelids, cheeks and lips; fine texture follows the current facial contours.',
      ].join(' '),
      continuity: 'SKIN CONSISTENCY: Only CENTER and RIGHT contain visible skin. Keep the requested skin tone, reference-visible marks and chosen skin state consistent between these two views, where observable. In RIGHT preserve the reference subject\'s age, facial proportions and natural asymmetry; shading and apparent detail respond to orientation and view scale. Avoid uniform stamped-on texture, excessive smoothing and waxy or plastic skin. LEFT remains clothing-only, without visible skin or hands.',
    };
  }

  E.register('character-card', { build(v) {
    const description = [];
    [['身高', v.height], ['体型', v.bodyType], ['肤色', v.skinTone]].forEach(([label, value]) => { if (!same(value)) description.push(get(label, value)); });
    if (!E.omitted(v.eyeColor)) description.push((/[^\x00-\x7F]/.test(E.text(v.eyeColor)) ? 'eye color: ' + E.text(v.eyeColor) : E.text(v.eyeColor) + ' eyes'));   // CC5:眼色槽(自由文本,英文),留空整槽省略
    const hairColor = same(v.hairColor) ? '' : get('头发颜色', v.hairColor);
    const hairStyle = same(v.hairStyle) ? '' : get('发型', v.hairStyle);          // CC4:预设走映射,自定义原样
    if (hairColor && hairStyle) description.push(hairColor.replace(/ hair$/, '') + ' hair in a ' + hairStyle + ' style');
    else if (hairColor) description.push(hairColor);
    else if (hairStyle) description.push(hairStyle);
    if (!same(v.outfit)) description.push('wearing ' + get('外衣', v.outfit));     // CC4:同上

    const angle = (!same(v.portraitAngle) && get('上半身角度', v.portraitAngle)) || phrase['上半身角度|正面'];
    const performance = resolvePerformance(v);
    // 身份与外形设定受 SUBJECT MAP 约束，不能把右侧人脸要求传播到左侧服装。
    const character = description.length
      ? 'CHARACTER: ' + description.join(', ') + '. Apply clothing choices to all sections, body proportions only to the person in CENTER and garment fit in LEFT, hair choices only to CENTER and RIGHT, and eye color only to RIGHT. Unspecified visible attributes follow the reference within each section\'s subject definition.'
      : 'REFERENCE SCOPE: Use the reference outfit for all sections, reference body proportions for the person in CENTER and garment fit in LEFT, and reference hairstyle for CENTER and RIGHT. Preserve the reference face only in RIGHT; do not turn LEFT into another image of the person.';
    const photoStyle = same(v.photoStyle) ? '逼真真人' : E.text(v.photoStyle);
    const isPhotoStyle = ['逼真真人', '超写实'].includes(photoStyle);
    // Non-photographic styles must translate the reference person into the target medium; locking raw facial structure forces image-to-image models back into photorealism.
    const portraitIdentity = isPhotoStyle
      ? 'PORTRAIT IDENTITY: In RIGHT, gender and facial features must exactly match the attached reference image — same gender, same face, same facial structure. Retain the reference subject\'s age and natural facial asymmetry.'
      : 'PORTRAIT IDENTITY: In RIGHT, translate the attached reference person into the selected visual style while preserving their gender, hairstyle and recognizable facial likeness — adapt facial proportions, eyes, skin and shading fully to the chosen visual medium instead of copying photographic realism.';
    const skin = resolveSkin(v, isPhotoStyle);
    const lighting = isPhotoStyle
      ? 'LIGHTING: One large soft studio key light from camera-left, with gentle fill preserving facial structure on the shadow side. Smooth tonal transitions follow the forehead, nose and cheekbones. Keep this lighting setup consistent across all views, with the pale-grey background evenly lit separately; skin highlights follow the chosen surface state.'
      : 'LIGHTING: Consistent soft studio illumination across LEFT, CENTER and RIGHT, using shading, highlights and material response native to the selected visual style.';
    const leftView = fixed.leftBase + (isPhotoStyle
      ? ' This is a garment product display, not a front-view photograph of the person.'
      : ' This is a stylized garment display rendered in the exact same visual medium as CENTER and RIGHT, not a front-view depiction of the person.');
    const consistency = 'CROSS-VIEW CONSISTENCY: Match garment design, color, fabric and fit across all sections. Match hairstyle between CENTER and RIGHT. Identity continuity applies only to the person in CENTER and RIGHT. Preserve the distinct subjects: clothing-only LEFT without head or hands, full person from behind in CENTER with head and hands, facial portrait in RIGHT.'
      + (isPhotoStyle ? '' : ' Keep the exact same rendering medium, stylization level and shading treatment consistent across LEFT, CENTER and RIGHT.');
    // Resolve skin state first, then compile per view so photographic skin texture only enters RIGHT.
    const parts = [fixed.opening, isPhotoStyle ? fixed.subjectsPhoto : fixed.subjectsStylized, 'STYLE: ' + resolveStyle(photoStyle, isPhotoStyle), character, lighting];
    if (!E.omitted(v.etc)) parts.push(E.text(v.etc));
    if (skin) parts.push(skin.state);
    parts.push(leftView, fixed.center + (skin ? ' ' + skin.fullBody : ''));
    parts.push([
      'RIGHT VIEW: one tight chest-up portrait, ' + angle + ', the bottom edge of the frame cuts at mid-chest level — only the head, shoulders and upper chest are visible, the face fills most of its section, face in sharp focus. Do not show the waist, stomach, or lower torso. Fitted inside its own one-third section at the same width and scale proportion as the two full-body views — it must not spread wider than the other views.',
      portraitIdentity,
      'Expression: ' + performance.expression.replace(/\.+$/, '') + '.', performance.gaze,
      skin ? skin.portrait : '', skin ? performance.eyeDetail : '',
      'This portrait is the only place the face appears on this sheet.',
    ].filter(Boolean).join(' '));
    parts.push(consistency);
    if (skin) parts.push(skin.continuity);
    parts.push(fixed.noText);
    return parts.join('\n\n');
  }});
})();
