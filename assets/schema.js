// 独立角色设定；不包含供应商、API 或图像生成配置。
(function (g) {
  g.CharacterSchema = {
    sections: [
      {
        id: 'basics',
        title: '基础外形',
        fields: [
          {
            type: 'choice',
            key: 'photoStyle',
            label: '视觉风格',
            options: ['逼真真人', '超写实', '游戏角色', '动画电影', '3D 渲染'],
            allowCustom: true,
            customPlaceholder: '例如：胶片纪实、水彩插画'
          },
          {
            type: 'choice',
            key: 'bodyType',
            label: '体型',
            options: ['纤瘦', '苗条', '普通', '丰满', '肌肉', '微胖'],
            allowRefDefault: true
          },
          {
            type: 'segmented',
            key: 'height',
            label: '身高',
            options: ['矮', '平均', '高'],
            allowRefDefault: true
          },
          {
            type: 'choice',
            key: 'skinTone',
            label: '肤色',
            options: ['白皙', '浅色', '自然', '小麦色', '深色'],
            allowRefDefault: true
          },
          {
            type: 'choice',
            key: 'skinState',
            label: '皮肤状态',
            options: ['自然半哑光', '运动后微汗', '雨后湿润', '轻薄底妆'],
            photoStyles: ['逼真真人', '超写实']
          },
          {
            type: 'segmented',
            key: 'skinDetail',
            label: '肤质细节',
            options: ['柔和', '自然', '精细'],
            photoStyles: ['逼真真人', '超写实']
          }
        ]
      },
      {
        id: 'outfit',
        title: '发型与服装',
        fields: [
          {
            type: 'choice',
            key: 'hairStyle',
            label: '发型',
            options: ['长直发', '大波浪卷', '羊毛卷', '双马尾', '齐肩短发', '波波头', '寸头', '高马尾', '丸子头', '编发'],
            allowRefDefault: true,
            allowCustom: true,
            customPlaceholder: '例如：法式刘海锁骨发'
          },
          {
            type: 'choice',
            key: 'hairColor',
            label: '头发颜色',
            options: ['黑色', '深棕', '金色', '红色', '银灰', '白色'],
            allowRefDefault: true
          },
          {
            type: 'choice',
            key: 'outfit',
            label: '外衣',
            options: ['T 恤牛仔裤', '连帽卫衣', '针织毛衣', '牛仔外套', '衬衫长裤', '西装套装', '风衣', '连衣裙', '旗袍', '羽绒服'],
            allowRefDefault: true,
            allowCustom: true,
            customPlaceholder: '例如：米白色长风衣配黑色高领打底'
          },
          {
            type: 'choice',
            key: 'eyeColor',
            label: '眼睛颜色',
            options: ['深棕色', '黑色', '琥珀色', '灰蓝色', '翠绿色', '浅灰色', '紫罗兰'],
            allowRefDefault: true,
            allowCustom: true,
            customPlaceholder: '例如：amber / 异瞳左蓝右棕'
          },
          {
            type: 'choice',
            key: 'portraitAngle',
            label: '胸像角度',
            options: ['四分之三（左）', '正面', '四分之三（右）']
          },
          {
            type: 'textarea',
            key: 'etc',
            label: '补充外形',
            placeholder: '例如：精致小耳钉，保留右脸颊小痣'
          }
        ]
      },
      {
        id: 'emotion',
        title: '表情与细节',
        fields: [
          {
            type: 'choice',
            key: 'emotion',
            label: '面部情绪',
            options: [
              '平静', '淡淡微笑', '大笑', '自信',
              '温柔', '俏皮', '坏笑', '冰冷',
              '严肃', '专注', '好奇', '惊讶',
              '悲伤', '含泪', '愤怒', '紧张'
            ]
          },
          {
            type: 'choice',
            key: 'gaze',
            label: '视线',
            options: ['随表情', '看向镜头', '看向画面左侧', '看向画面右侧', '微微垂眸', '闭眼']
          },
          {
            type: 'segmented',
            key: 'emotionIntensity',
            label: '表情强度',
            options: ['克制', '自然', '明显']
          },
          {
            type: 'textarea',
            key: 'emoNote',
            label: '自定义情绪',
            placeholder: '填写后直接替代上方预设情绪、强度与视线'
          }
        ]
      }
    ],
    defaults: {
      photoStyle: '逼真真人',
      height: '与图片相同',
      bodyType: '与图片相同',
      skinTone: '与图片相同',
      skinState: '自然半哑光',
      skinDetail: '自然',
      hairStyle: '与图片相同',
      outfit: '与图片相同',
      hairColor: '与图片相同',
      eyeColor: '',
      portraitAngle: '正面',
      etc: '',
      emotion: '平静',
      emotionIntensity: '自然',
      gaze: '随表情',
      emoNote: ''
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
