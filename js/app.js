


    // Vue3 核心交互逻辑

    const app = Vue.createApp({

      data() {

        return {

          sourceLang: 'zh',

          targetLang: 'mn',

          inputText: '',

          outputText: '',

          ocrText: '',
          ocrLang: 'both',
          previewImage: null,
          selectedFile: null,

          activeModule: 'translation',

          apiBaseUrl: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? 'http://localhost:8080/api' : '/api', // 自动适配本地和生产环境的后端API地址

          sysLang: 'zh', // 'zh' or 'mn'

          showKeyboard: false,

          keyboardLayout: [

            ['ᠠ', 'ᠡ', 'ᠢ', 'ᠣ', 'ᠤ', 'ᠥ', 'ᠦ', 'ᠧ', 'ᠨ'],

            ['ᠩ', 'ᠪ', 'ᠫ', 'ᠬ', 'ᠭ', 'ᠮ', 'ᠯ', 'ᠰ', 'ᠱ'],

            ['ᠲ', 'ᠳ', 'ᠴ', 'ᠵ', 'ᠶ', 'ᠷ', 'ᠸ', 'ᠹ', 'ᠺ'],

            ['ᠻ', 'ᠼ', 'ᠽ', 'ᠾ', 'ᠿ', 'ᡀ', 'ᡁ', 'ᡂ', 'ᡃ']

          ],

          i18n: {

            zh: {

              title: '智蒙云平台',

              menu: { translation: '蒙汉互译', ocr: '图像识别翻译', culture: '蒙古文化资源库', learning: '蒙古语学习', editor: '蒙古文编辑器', flashcard: '单词卡', dashboard: '用户主页' },

              auth: { login: '登录', register: '注册', logout: '退出登录', loginTitle: '用户登录', registerTitle: '用户注册', username: '用户名或邮箱', regUsername: '用户名', email: '邮箱', password: '密码', nickname: '昵称', usernamePlaceholder: '请输入用户名或邮箱', emailPlaceholder: '请输入邮箱地址', passwordPlaceholder: '请输入密码', nicknamePlaceholder: '请输入昵称', loginBtn: '登录', logging: '登录中...', registerBtn: '注册', registering: '注册中...', noAccount: '还没有账号？', goRegister: '立即注册', hasAccount: '已有账号？', goLogin: '立即登录' },

              lang: { zh: '汉语', mn: '蒙古语', both: '混合语言' },

              trans: { title: '蒙汉智能互译', sourceLang: '源语言', targetLang: '目标语言', inputPlaceholder: '请输入或粘贴需要翻译的文本...', outputPlaceholder: '翻译结果将显示在这里...', translateBtn: '立即翻译', translating: '翻译中...', swapBtn: '交换语言', copyBtn: '复制结果' },

              ocr: { title: '图像文字识别翻译', uploadDesc: '点击或拖拽上传图像', supportFormat: '支持JPG、PNG、PDF格式，最大5MB', takePhoto: '拍照识别', recognizeLang: '识别语言', resultPlaceholder: '识别后的文字将显示在这里...', translateResult: '翻译识别结果', startRecognize: '开始识别', recognizing: '识别中...', resultTitle: '识别结果：', copyResult: '复制结果', noResult: '暂无识别结果可翻译' },

              culture: { title: '蒙古文化资源库', tab1: '文化词条', tab2: '传统文学', tab3: '特色图像', author: '作者', gallery1: '蒙古包图集', gallery2: '那达慕图集', gallery3: '传统服饰图集', gallery4: '草原风光图集' },

              learning: { title: '蒙古语日常学习', highScore: '最高分', backList: '返回关卡列表', selectTrans: '请选择正确的中文翻译：', confirm: '确认', continue: '继续', completed: '关卡完成！', yourScore: '你的得分', finishReturn: '完成并返回', noData: '暂无学习数据，请确保后端服务正常运行并初始化了数据。', easy: '简单 (1500词)', medium: '中等 (2000词)', hard: '困难 (1500词)', clickToFlip: '点击翻看释义', clickToReturn: '点击返回原文', prevCard: '← 上一张', nextCard: '下一张 →', loadingCards: '正在加载单词卡数据...', levelMode: '🎯 关卡', cardMode: '📇 单词卡' },

              editor: { title: '蒙古文文档编辑器', defaultFont: '默认字体', bold: '加粗', italic: '斜体', underline: '下划线', alignLeft: '左对齐', alignCenter: '居中', alignRight: '右对齐', insertImage: '插入图片', keyboard: '蒙古文键盘', importFile: '导入文件(txt, html, docx)', exportFile: '导出文件', exportTxt: '导出为 TXT', exportHtml: '导出为 HTML', exportDoc: '导出为 DOC (Word)', translateSelected: '翻译选中文字' },

              dashboard: { level: '初级学者', title: '用户主页仪表盘', transCount: '翻译次数', ocrCount: 'OCR识别', learnLevels: '学习关卡', recentActivities: '最近活动记录', view: '查看', noActivities: '暂无活动记录', learningProgress: '学习进度', score: '分', notStarted: '未开始', review: '复习', goLearn: '去学习' }

            },

            mn: {

              title: 'ᠣᠶᠤᠨᠲᠤ ᠮᠣᠩᠭᠣᠯ ᠡᠭᠦᠯᠡᠨ',

              menu: { translation: 'ᠣᠷᠴᠢᠭᠤᠯᠭ᠎ᠠ', ocr: 'ᠵᠢᠷᠤᠭ ᠲᠠᠨᠢᠬᠤ', culture: 'ᠰᠣᠶᠣᠯ ᠤᠨ ᠰᠠᠩ', learning: 'ᠬᠡᠯᠡ ᠰᠤᠷᠬᠤ', editor: 'ᠪᠢᠴᠢᠭ ᠵᠠᠰᠠᠪᠤᠷᠢᠯᠠᠭᠴᠢ', flashcard: 'ᠦᠭᠡ ᠶᠢᠨ ᠬᠠᠭᠤᠳᠠᠰᠤ', dashboard: 'ᠬᠡᠷᠡᠭᠯᠡᠭᠴᠢ ᠶᠢᠨ ᠨᠢᠭᠤᠷ' },

              auth: { login: 'ᠨᠡᠪᠲᠡᠷᠡᠬᠦ', register: 'ᠪᠦᠷᠢᠳᠬᠡᠭᠦᠯᠬᠦ', logout: 'ᠭᠠᠷᠬᠤ', loginTitle: 'ᠨᠡᠪᠲᠡᠷᠡᠬᠦ', registerTitle: 'ᠪᠦᠷᠢᠳᠬᠡᠭᠦᠯᠬᠦ', username: 'ᠬᠡᠷᠡᠭᠯᠡᠭᠴᠢ ᠶᠢᠨ ᠨᠡᠷ᠎ᠡ', regUsername: 'ᠬᠡᠷᠡᠭᠯᠡᠭᠴᠢ ᠶᠢᠨ ᠨᠡᠷ᠎ᠡ', email: 'ᠴᠠᠬᠢᠮ ᠱᠤᠤᠳᠠᠨ', password: 'ᠨᠢᠭᠤᠴᠠ ᠦᠭᠡ', nickname: 'ᠬᠣᠴᠢ ᠨᠡᠷ᠎ᠡ', usernamePlaceholder: 'ᠨᠡᠷ᠎ᠡ ᠪᠡᠨ ᠣᠷᠣᠭᠤᠯᠤᠨ᠎ᠠ ᠤᠤ', emailPlaceholder: 'ᠴᠠᠬᠢᠮ ᠱᠤᠤᠳᠠᠨ ᠢ ᠣᠷᠣᠭᠤᠯᠤᠨ᠎ᠠ ᠤᠤ', passwordPlaceholder: 'ᠨᠢᠭᠤᠴᠠ ᠦᠭᠡ ᠶᠢ ᠣᠷᠣᠭᠤᠯᠤᠨ᠎ᠠ ᠤᠤ', nicknamePlaceholder: 'ᠬᠣᠴᠢ ᠨᠡᠷ᠎ᠡ ᠶᠢ ᠣᠷᠣᠭᠤᠯᠤᠨ᠎ᠠ ᠤᠤ', loginBtn: 'ᠨᠡᠪᠲᠡᠷᠡᠬᠦ', logging: 'ᠨᠡᠪᠲᠡᠷᠡᠵᠦ ᠪᠠᠶᠢᠨ᠎ᠠ...', registerBtn: 'ᠪᠦᠷᠢᠳᠬᠡᠭᠦᠯᠬᠦ', registering: 'ᠪᠦᠷᠢᠳᠬᠡᠵᠦ ᠪᠠᠶᠢᠨ᠎ᠠ...', noAccount: 'ᠪᠦᠷᠢᠳᠬᠡᠯ ᠦᠭᠡᠢ ᠶᠤᠤ?', goRegister: 'ᠪᠦᠷᠢᠳᠬᠡᠭᠦᠯᠬᠦ', hasAccount: 'ᠪᠦᠷᠢᠳᠬᠡᠯ ᠲᠡᠢ ᠶᠤᠤ?', goLogin: 'ᠨᠡᠪᠲᠡᠷᠡᠬᠦ' },

              lang: { zh: 'ᠬᠢᠲᠠᠳ ᠬᠡᠯᠡ', mn: 'ᠮᠣᠩᠭᠣᠯ ᠬᠡᠯᠡ', both: 'ᠬᠣᠯᠢᠮᠠᠭ ᠬᠡᠯᠡ' },

              trans: { title: 'ᠣᠶᠤᠨ ᠲᠠᠢ ᠣᠷᠴᠢᠭᠤᠯᠭ᠎ᠠ', sourceLang: 'ᠡᠬᠢ ᠬᠡᠯᠡ', targetLang: 'ᠣᠷᠴᠢᠭᠤᠯᠬᠤ ᠬᠡᠯᠡ', inputPlaceholder: 'ᠣᠷᠴᠢᠭᠤᠯᠬᠤ ᠪᠢᠴᠢᠭ ᠢ ᠣᠷᠣᠭᠤᠯᠤᠨ᠎ᠠ ᠤᠤ...', outputPlaceholder: 'ᠣᠷᠴᠢᠭᠤᠯᠤᠭᠰᠠᠨ ᠳᠦᠩ ᠡᠨᠳᠡ ᠭᠠᠷᠤᠨ᠎ᠠ...', translateBtn: 'ᠣᠷᠴᠢᠭᠤᠯᠬᠤ', translating: 'ᠣᠷᠴᠢᠭᠤᠯᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ...', swapBtn: 'ᠰᠣᠯᠢᠬᠤ', copyBtn: 'ᠬᠠᠭᠤᠯᠪᠤᠷᠢᠯᠠᠬᠤ' },

              ocr: { title: 'ᠵᠢᠷᠤᠭ ᠲᠠᠨᠢᠬᠤ ᠣᠷᠴᠢᠭᠤᠯᠭ᠎ᠠ', uploadDesc: 'ᠵᠢᠷᠤᠭ ᠣᠷᠣᠭᠤᠯᠬᠤ', supportFormat: 'JPG, PNG, PDF ᠳᠡᠮᠵᠢᠨ᠎ᠡ', takePhoto: 'ᠵᠢᠷᠤᠭ ᠠᠪᠬᠤ', recognizeLang: 'ᠲᠠᠨᠢᠬᠤ ᠬᠡᠯᠡ', resultPlaceholder: 'ᠲᠠᠨᠢᠭᠰᠠᠨ ᠪᠢᠴᠢᠭ ᠡᠨᠳᠡ ᠭᠠᠷᠤᠨ᠎ᠠ...', translateResult: 'ᠣᠷᠴᠢᠭᠤᠯᠬᠤ', startRecognize: 'ᠲᠠᠨᠢᠵᠤ ᠡᠬᠢᠯᠡᠬᠦ', recognizing: 'ᠲᠠᠨᠢᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ...', resultTitle: 'ᠲᠠᠨᠢᠭᠰᠠᠨ ᠳᠦᠩ：', copyResult: 'ᠳᠦᠩ ᠢ ᠬᠠᠭᠤᠯᠪᠤᠷᠢᠯᠠᠬᠤ', noResult: 'ᠣᠷᠴᠢᠭᠤᠯᠬᠤ ᠳᠦᠩ ᠪᠠᠶᠢᠬᠤᠦᠭᠡᠢ' },

              culture: { title: 'ᠮᠣᠩᠭᠣᠯ ᠰᠣᠶᠣᠯ ᠤᠨ ᠰᠠᠩ', tab1: 'ᠰᠣᠶᠣᠯ ᠤᠨ ᠦᠭᠡ', tab2: 'ᠤᠯᠠᠮᠵᠢᠯᠠᠯᠲᠤ ᠤᠲᠬᠠ ᠵᠣᠬᠢᠶᠠᠯ', tab3: 'ᠣᠨᠴᠠᠭᠠᠢ ᠵᠢᠷᠤᠭ', author: 'ᠵᠣᠬᠢᠶᠠᠭᠴᠢ', gallery1: 'ᠮᠣᠩᠭᠣᠯ ᠭᠡᠷ ᠤᠨ ᠵᠢᠷᠤᠭ', gallery2: 'ᠨᠠᠭᠠᠳᠤᠮ ᠤᠨ ᠵᠢᠷᠤᠭ', gallery3: 'ᠤᠯᠠᠮᠵᠢᠯᠠᠯᠲᠤ ᠬᠤᠪᠴᠠᠰᠤᠨ ᠤ ᠵᠢᠷᠤᠭ', gallery4: 'ᠲᠠᠯ᠎ᠠ ᠨᠤᠲᠤᠭ ᠤᠨ ᠵᠢᠷᠤᠭ' },

              learning: { title: 'ᠮᠣᠩᠭᠣᠯ ᠬᠡᠯᠡ ᠰᠤᠷᠬᠤ', highScore: 'ᠥᠨᠳᠥᠷ ᠣᠨᠣᠣ', backList: 'ᠪᠤᠴᠠᠬᠤ', selectTrans: 'ᠵᠥᠪ ᠣᠷᠴᠢᠭᠤᠯᠭ᠎ᠠ ᠶᠢ ᠰᠣᠩᠭᠣᠨ᠎ᠠ ᠤᠤ：', confirm: 'ᠪᠠᠲᠤᠯᠠᠬᠤ', continue: 'ᠦᠷᠭᠦᠯᠵᠢᠯᠡᠬᠦ', completed: 'ᠳᠠᠪᠠᠭ᠎ᠠ ᠳᠠᠪᠠᠯ᠎ᠠ！', yourScore: 'ᠲᠠᠨ ᠤ ᠣᠨᠣᠣ', finishReturn: 'ᠳᠠᠭᠤᠰᠴᠤ ᠪᠤᠴᠠᠬᠤ', noData: 'ᠰᠤᠷᠬᠤ ᠮᠡᠳᠡᠭᠡᠯᠡᠯ ᠪᠠᠶᠢᠬᠤᠦᠭᠡᠢ ᠪᠠᠶᠢᠨ᠎ᠠ᠂ ᠠᠷᠤ ᠲᠠᠯ᠎ᠠ ᠶᠢᠨ ᠦᠢᠯᠡᠴᠢᠯᠡᠭᠡ ᠬᠡᠪ ᠶᠣᠰᠣᠭᠠᠷ ᠠᠵᠢᠯᠯᠠᠵᠤ ᠪᠠᠶᠢᠭ᠎ᠠ ᠡᠰᠡᠬᠦ ᠶᠢ ᠪᠠᠲᠤᠯᠠᠭᠠᠷᠠᠢ᠃', easy: 'ᠠᠮᠠᠷᠬᠠᠨ (1500 ᠦᠭᠡ)', medium: 'ᠳᠤᠮᠳᠠᠵᠢ (2000 ᠦᠭᠡ)', hard: 'ᠬᠦᠨᠳᠦ (1500 ᠦᠭᠡ)', clickToFlip: 'ᠳᠠᠷᠤᠵᠤ ᠣᠷᠴᠢᠭᠤᠯᠭ᠎ᠠ ᠶᠢ ᠦᠵᠡᠬᠦ', clickToReturn: 'ᠳᠠᠷᠤᠵᠤ ᠡᠬᠢ ᠪᠢᠴᠢᠭ ᠲᠦ ᠪᠤᠴᠠᠬᠤ', prevCard: '← ᠡᠮᠦᠨᠡᠬᠢ', nextCard: 'ᠳᠠᠷᠠᠭᠠᠬᠢ →', loadingCards: 'ᠦᠭᠡ ᠶᠢᠨ ᠬᠠᠭᠤᠳᠠᠰᠤ ᠶᠢ ᠠᠴᠢᠶᠠᠯᠠᠵᠤ ᠪᠠᠶᠢᠨ᠎ᠠ...', levelMode: '🎯 ᠳᠠᠪᠠᠭ᠎ᠠ', cardMode: '📇 ᠦᠭᠡ ᠶᠢᠨ ᠬᠠᠭᠤᠳᠠᠰᠤ' },

              editor: { title: 'ᠮᠣᠩᠭᠣᠯ ᠪᠢᠴᠢᠭ ᠵᠠᠰᠠᠪᠤᠷᠢᠯᠠᠭᠴᠢ', defaultFont: 'ᠠᠩᠬᠠᠨ ᠤ ᠦᠰᠦᠭ ᠤᠨ ᠲᠢᠲᠢᠮ', bold: 'ᠪᠦᠳᠦᠭᠦᠷᠡᠭᠦᠯᠬᠦ', italic: 'ᠨᠠᠯᠠᠭᠠᠢ', underline: 'ᠳᠣᠭᠣᠭᠤᠷ ᠵᠢᠷᠤᠭ', alignLeft: 'ᠵᠡᠭᠦᠨ ᠲᠢᠶᠢᠰᠢ ᠵᠢᠭᠰᠠᠭᠠᠬᠤ', alignCenter: 'ᠲᠥᠪ ᠲᠦ ᠵᠢᠭᠰᠠᠭᠠᠬᠤ', alignRight: 'ᠪᠠᠷᠠᠭᠤᠨ ᠲᠢᠶᠢᠰᠢ ᠵᠢᠭᠰᠠᠭᠠᠬᠤ', insertImage: 'ᠵᠢᠷᠤᠭ ᠣᠷᠣᠭᠤᠯᠬᠤ', keyboard: 'ᠮᠣᠩᠭᠣᠯ ᠭᠠᠷ', importFile: 'ᠹᠠᠶᠢᠯ ᠣᠷᠣᠭᠤᠯᠬᠤ(txt, html, docx)', exportFile: 'ᠹᠠᠶᠢᠯ ᠭᠠᠷᠭᠠᠬᠤ', exportTxt: 'TXT ᠪᠠᠷ ᠭᠠᠷᠭᠠᠬᠤ', exportHtml: 'HTML ᠢᠶᠠᠷ ᠭᠠᠷᠭᠠᠬᠤ', exportDoc: 'DOC (Word) ᠢᠶᠠᠷ ᠭᠠᠷᠭᠠᠬᠤ', translateSelected: 'ᠰᠣᠩᠭᠣᠭᠰᠠᠨ ᠪᠢᠴᠢᠭ ᠢ ᠣᠷᠴᠢᠭᠤᠯᠬᠤ' },

              dashboard: { level: 'ᠠᠩᠬᠠᠨ ᠱᠠᠲᠤᠨ ᠤ ᠰᠤᠷᠤᠭᠴᠢ', title: 'ᠬᠡᠷᠡᠭᠯᠡᠭᠴᠢ ᠶᠢᠨ ᠨᠢᠭᠤᠷ ᠤᠨ ᠰᠠᠮᠪᠠᠷ', transCount: 'ᠣᠷᠴᠢᠭᠤᠯᠤᠭᠰᠠᠨ ᠲᠣᠭ᠎ᠠ', ocrCount: 'ᠵᠢᠷᠤᠭ ᠲᠠᠨᠢᠭᠰᠠᠨ ᠲᠣᠭ᠎ᠠ', learnLevels: 'ᠰᠤᠷᠬᠤ ᠳᠠᠪᠠᠭ᠎ᠠ', recentActivities: 'ᠣᠶᠢᠷᠠ ᠶᠢᠨ ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠶᠢᠨ ᠲᠡᠮᠳᠡᠭᠯᠡᠯ', view: 'ᠦᠵᠡᠬᠦ', noActivities: 'ᠠᠵᠢᠯᠯᠠᠭ᠎ᠠ ᠶᠢᠨ ᠲᠡᠮᠳᠡᠭᠯᠡᠯ ᠪᠠᠶᠢᠬᠤᠦᠭᠡᠢ', learningProgress: 'ᠰᠤᠷᠬᠤ ᠶᠠᠪᠤᠴᠠ', score: 'ᠣᠨᠣᠣ', notStarted: 'ᠡᠬᠢᠯᠡᠭᠡᠦᠭᠡᠢ', review: 'ᠳᠠᠪᠲᠠᠬᠤ', goLearn: 'ᠰᠤᠷᠬᠤ ᠪᠠᠷ ᠣᠴᠢᠬᠤ' }

            }

          },

          isLoading: false,

          // 用户认证相关

          userInfo: null,

          token: null,

          showLoginModal: false,

          showRegisterModal: false,

          loginForm: {

            usernameOrEmail: '',

            password: ''

          },

          registerForm: {

            username: '',

            email: '',

            password: '',

            nickname: ''

          },

          loginError: '',

          registerError: '',

          isLogging: false,

          isRegistering: false,

          

          // 文化资源库状态

          cultureTerms: [],

          literatureBooks: [],

          activeCultureTab: 'tab1', // tab1: 词条, tab2: 文学, tab3: 图像

          showTermModal: false,

          currentTerm: null,

          showBookModal: false,

          currentBook: null,

          levels: [],

          userProgress: {},

          currentLevel: null,

          vocabularies: [],

          currentVocabIndex: 0,

          currentOptions: [],

          selectedOption: null,

          showResult: false,

          currentScore: 0,

          levelCompleted: false,

          flashcardMode: false,

          flashcards: [],

          flashcardIndex: 0,

          flashcardFlipped: false,

          currentFlashcardCategory: 'easy',

          allFlashcards: {
            'easy': [],
            'medium': [],
            'hard': []
          },

          

          userHistory: {
            translationCount: 0,
            ocrCount: 0,
            recentActivities: []
          },

          // 编辑器模块状态

          mongolianFonts: [
            { font: 'MAM8102', name: '传统蒙古文白体' },
            { font: 'MBD8102', name: '传统蒙古文报体' },
            { font: 'MBJ8102', name: '传统蒙古文黑体' },
            { font: 'MBN8102', name: '传统蒙古文哈旺体' },
            { font: 'MER8102', name: '传统蒙古文标题体' },
            { font: 'MGQ8102', name: '传统蒙古文竹体' },
            { font: 'MHL8102', name: '传统蒙古文细体' },
            { font: 'MHR8102', name: '传统蒙古文乌仁体' },
            { font: 'MHW8102', name: '传统蒙古文木刻体' },
            { font: 'MLD8102', name: '传统蒙古文粗体' },
            { font: 'MLU8102', name: '传统蒙古文其木德体' },
            { font: 'MMB8102', name: '传统蒙古文阿木古楞体' },
            { font: 'MMD8102', name: '传统蒙古文龙德布体' },
            { font: 'MNR8102', name: '传统蒙古文宽干体' },
            { font: 'MPB8102', name: '传统蒙古文其木格体' },
            { font: 'MQD8102', name: '传统蒙古文图如体' },
            { font: 'MQG8F02', name: '传统蒙古文硬笔体' },
            { font: 'MQI8102', name: '传统蒙古文棒体' },
            { font: 'MQM8102', name: '传统蒙古文编结体' },
            { font: 'MSH8102', name: '传统蒙古文云体' },
            { font: 'MSN8102', name: '传统蒙古文乌云嘎体' },
            { font: 'MSO8102', name: '传统蒙古文索那体' },
            { font: 'MTH8102', name: '传统蒙古文舒体' },
            { font: 'MTR8102', name: '传统蒙古文清明体' },
            { font: 'MVR8102', name: '传统蒙古文牌匾体' },
            { font: 'MVY8102', name: '传统蒙古文马镫体' },
            { font: 'MWJ8102', name: '传统蒙古文露体' },
            { font: 'MYN8102', name: '传统蒙古文额日和体' }
          ],

          selectedFont: 'Microsoft YaHei',

          showEditorKeyboard: false,

          showContextMenu: false,
          showExportMenu: false,

          contextMenuX: 0,

          contextMenuY: 0,

          selectedTextForTranslation: ''

        };

      },

      computed: {

        currentVocab() {

          if (this.vocabularies && this.vocabularies.length > 0 && this.currentVocabIndex < this.vocabularies.length) {

            return this.vocabularies[this.currentVocabIndex];

          }

          return null;

        },

        currentFlashcard() {

          if (this.flashcards && this.flashcards.length > 0 && this.flashcardIndex < this.flashcards.length) {

            return this.flashcards[this.flashcardIndex];

          }

          return null;

        },

        highlightedOutputText() {

          if (!this.outputText) return this.t('trans.outputPlaceholder');

          return this.highlightCultureTerms(this.outputText);

        },

        highlightedOcrText() {

          if (!this.ocrText) return this.t('ocr.resultPlaceholder');

          return this.highlightCultureTerms(this.ocrText);

        }

      },

      methods: {

        t(key) {

          const keys = key.split('.');

          let value = this.i18n[this.sysLang];

          for (const k of keys) {

            if (value) value = value[k];

          }

          return value || key;

        },

        // 虚拟键盘方法

        insertChar(char) {

          this.inputText += char;

          // 保持焦点在输入框，但不隐藏键盘

          this.$nextTick(() => {

            document.querySelector('.text-input').focus();

          });

        },

        handleFocus() {

          if (this.sourceLang === 'mn') {

            this.showKeyboard = true;

          }

        },

        handleBlur(e) {

          // 如果点击的不是虚拟键盘区域，则隐藏虚拟键盘

          if (e.relatedTarget && !e.relatedTarget.closest('.virtual-keyboard')) {

            this.showKeyboard = false;

          }

        },

        backspace() {

          if (this.inputText.length > 0) {

            this.inputText = this.inputText.slice(0, -1);

          }

          this.$nextTick(() => {

            document.querySelector('.text-input').focus();

          });

        },

        // 翻译功能 - 调用后端API

        async translateText() {

          if (!this.inputText || !this.inputText.trim()) {

            alert('请输入要翻译的文本');

            return;

          }

          

          this.isLoading = true;

          this.outputText = '正在翻译...';

          

          try {

            const result = await this.apiRequest('/translation/translate', {

              method: 'POST',

              body: JSON.stringify({

                text: this.inputText,

                sourceLang: this.sourceLang,

                targetLang: this.targetLang

              })

            });

            

            if (result.success) {

              this.outputText = result.translatedText;
              
              if (this.userInfo) {
                this.userHistory.translationCount++;
                this.addActivity('蒙汉互译', `翻译了: "${this.inputText.substring(0, 10)}${this.inputText.length > 10 ? '...' : ''}"`, '🔄', 'translation');
              }

            } else {

              this.outputText = '';

              alert('翻译失败：' + (result.message || '未知错误'));

            }

          } catch (error) {

            this.outputText = '';

            alert('翻译失败：' + error.message);

            console.error('翻译错误：', error);

          } finally {

            this.isLoading = false;

          }

        },

        // 交换源语言和目标语言
        swapLang() {
          [this.sourceLang, this.targetLang] = [this.targetLang, this.sourceLang];
          [this.inputText, this.outputText] = [this.outputText, this.inputText];
        },
        // 复制翻译结果到剪贴板
        async copyText(text) {
          if(text) {
            try {
              await navigator.clipboard.writeText(text);
              alert('复制成功！');
            } catch (error) {

              // 降级方案：使用传统方法

              const textArea = document.createElement('textarea');

              textArea.value = this.outputText;

              textArea.style.position = 'fixed';

              textArea.style.opacity = '0';

              document.body.appendChild(textArea);

              textArea.select();

              document.execCommand('copy');

              document.body.removeChild(textArea);

              alert('翻译结果复制成功！');

            }

          } else {

            alert('暂无翻译结果可复制');

          }

        },

        async copyOcrResult() {

          if(this.ocrText) {

            try {

              await navigator.clipboard.writeText(this.ocrText);

              alert('识别结果复制成功！');

            } catch (error) {

              const textArea = document.createElement('textarea');

              textArea.value = this.ocrText;

              textArea.style.position = 'fixed';

              textArea.style.opacity = '0';

              document.body.appendChild(textArea);

              textArea.select();

              document.execCommand('copy');

              document.body.removeChild(textArea);

              alert('识别结果复制成功！');

            }

          } else {

            alert('暂无识别结果可复制');

          }

        },

        triggerFileInput() {
          this.$refs.fileInput.click();
        },
        handleDrop(e) {
          const file = e.dataTransfer.files[0];
          this.processFile(file);
        },
        handleFileChange(e) {
          const file = e.target.files[0];
          this.processFile(file);
        },
        processFile(file) {
          if (!file) return;
          if (!file.type.startsWith('image/')) {
            alert('请上传图片文件');
            return;
          }
          if (file.size > 5 * 1024 * 1024) {
            alert('图片大小不能超过5MB');
            return;
          }
          this.selectedFile = file;
          this.previewImage = URL.createObjectURL(file);
        },
        clearImage() {
          this.selectedFile = null;
          this.previewImage = null;
          this.ocrText = '';
          if(this.$refs.fileInput) this.$refs.fileInput.value = '';
        },
        async recognizeImage() {
          if (!this.selectedFile) return;
          this.isLoading = true;
          this.ocrText = '正在识别图片中的文字，请稍候...';
          try {
            const formData = new FormData();
            formData.append('image', this.selectedFile);
            formData.append('language', this.ocrLang);
            const result = await this.apiRequest('/ocr/recognize', {
              method: 'POST',
              headers: this.getHeaders(false),
              body: formData
            });
            if (result.success) {
              this.ocrText = result.recognizedText;
              
              if (this.userInfo) {
                this.userHistory.ocrCount++;
                this.addActivity('图像识别', '完成了一次图片文字识别', '📷', 'ocr');
              }
            } else {
              this.ocrText = '';
              alert('识别失败：' + (result.message || '未知错误'));
            }
          } catch (error) {
            this.ocrText = '';
            alert('识别失败：' + error.message);
            console.error('OCR错误：', error);
          } finally {
            this.isLoading = false;
          }
        },

        // 拍照识别 - 调用摄像头并识别

        async takePhoto() {

          try {

            // 检查浏览器是否支持摄像头

            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {

              alert('您的浏览器不支持摄像头功能');

              return;

            }

            

            // 创建视频元素用于预览

            const video = document.createElement('video');

            video.style.width = '100%';

            video.style.maxWidth = '640px';

            video.style.margin = '20px auto';

            video.style.display = 'block';

            video.autoplay = true;

            

            // 创建画布用于拍照

            const canvas = document.createElement('canvas');

            const ctx = canvas.getContext('2d');

            

            // 创建对话框

            const modal = document.createElement('div');

            modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:10000;display:flex;flex-direction:column;align-items:center;justify-content:center;';

            

            const buttonContainer = document.createElement('div');

            buttonContainer.style.cssText = 'margin-top:20px;display:flex;gap:15px;';

            

            const captureBtn = document.createElement('button');

            captureBtn.textContent = '拍照';

            captureBtn.className = 'btn btn-primary';

            captureBtn.style.cssText = 'padding:12px 25px;border-radius:8px;font-size:15px;cursor:pointer;';

            

            const cancelBtn = document.createElement('button');

            cancelBtn.textContent = '取消';

            cancelBtn.className = 'btn btn-secondary';

            cancelBtn.style.cssText = 'padding:12px 25px;border-radius:8px;font-size:15px;cursor:pointer;';

            

            buttonContainer.appendChild(captureBtn);

            buttonContainer.appendChild(cancelBtn);

            modal.appendChild(video);

            modal.appendChild(buttonContainer);

            document.body.appendChild(modal);

            

            // 获取摄像头流

            const stream = await navigator.mediaDevices.getUserMedia({ 

              video: { facingMode: 'environment' } // 优先使用后置摄像头

            });

            video.srcObject = stream;

            

            // 拍照

            captureBtn.onclick = async () => {

              canvas.width = video.videoWidth;

              canvas.height = video.videoHeight;

              ctx.drawImage(video, 0, 0);

              

              // 停止摄像头

              stream.getTracks().forEach(track => track.stop());

              document.body.removeChild(modal);

              

              // 将画布转换为Blob并上传

              canvas.toBlob(async (blob) => {

                if (blob) {

                  const file = new File([blob], 'camera-photo.jpg', { type: 'image/jpeg' });

                  const formData = new FormData();

                  formData.append('image', file);

                  formData.append('language', document.getElementById('ocrLang').value || 'both');

                  

                  this.ocrText = '正在识别图片中的文字，请稍候...';

                  

                  try {

                    const result = await this.apiRequest('/ocr/camera', {

                      method: 'POST',

                      headers: this.getHeaders(false), // FormData不需要Content-Type

                      body: formData

                    });

                    

                    if (result.success) {

                      this.ocrText = result.recognizedText;

                    } else {

                      this.ocrText = '';

                      alert('识别失败：' + (result.message || '未知错误'));

                    }

                  } catch (error) {

                    this.ocrText = '';

                    alert('识别失败：' + error.message);

                    console.error('OCR错误：', error);

                  }

                }

              }, 'image/jpeg', 0.9);

            };

            

            // 取消

            cancelBtn.onclick = () => {

              stream.getTracks().forEach(track => track.stop());

              document.body.removeChild(modal);

            };

            

          } catch (error) {

            alert('无法访问摄像头：' + error.message);

            console.error('摄像头错误：', error);

          }

        },

        // 翻译OCR识别结果

        async translateOcrResult() {

          if(this.ocrText && this.ocrText.trim() && !this.ocrText.includes('正在识别')) {

            this.inputText = this.ocrText;

            // 自动切换到翻译模块

            this.switchModule('translation');

            // 等待DOM更新后执行翻译

            await this.$nextTick();

            this.translateText();

          } else {

            alert('暂无识别结果可翻译');

          }

        },

        // 核心：侧边栏点击切换模块

        switchModule(moduleId) {

          this.activeModule = moduleId;

          if (moduleId === 'learning') {

            this.loadLevels();

            if (this.userInfo) {

              this.loadProgress();

            }

          }
          
          if (moduleId === 'flashcard') {
            this.loadFlashcards();
          }
          
          if (moduleId === 'dashboard' && this.userInfo) {
            this.loadLevels();
            this.loadProgress();
          }

        },

        jumpToModule(moduleId) {
          this.switchModule(moduleId);
        },

        jumpToLearning(level) {
          this.switchModule('learning');
          this.flashcardMode = false;
          setTimeout(() => {
            this.startLevel(level);
          }, 100);
        },

        addActivity(title, desc, icon, module) {
          const now = new Date();
          const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
          this.userHistory.recentActivities.unshift({
            title,
            desc,
            icon,
            module,
            time: timeStr
          });
          if (this.userHistory.recentActivities.length > 5) {
            this.userHistory.recentActivities.pop();
          }
          // Save to local storage
          if (this.userInfo) {
            localStorage.setItem(`history_${this.userInfo.id}`, JSON.stringify(this.userHistory));
          }
        },

        // 用户登录

        async login() {

          this.loginError = '';

          this.isLogging = true;

          

          try {

            const result = await this.apiRequest('/auth/login', {

              method: 'POST',

              body: JSON.stringify(this.loginForm)

            });

            

            if (result.success) {

              // 保存token和用户信息

              this.token = result.token;

              this.userInfo = result.userInfo;

              localStorage.setItem('token', result.token);

              localStorage.setItem('userInfo', JSON.stringify(result.userInfo));

              
              const history = localStorage.getItem(`history_${this.userInfo.id}`);
              if (history) {
                this.userHistory = JSON.parse(history);
              } else {
                this.userHistory = { translationCount: 0, ocrCount: 0, recentActivities: [] };
              }

              // 关闭登录模态框

              this.showLoginModal = false;

              

              // 加载用户进度

              this.loadProgress();

              

              // 清空登录表单

              this.loginForm = {

                usernameOrEmail: '',

                password: ''

              };

              

              alert('登录成功！');

            } else {

              this.loginError = result.message || '登录失败';

            }

          } catch (error) {

            this.loginError = error.message || '登录请求失败';

            console.error('登录错误：', error);

          } finally {

            this.isLogging = false;

          }

        },

        // 用户注册

        async register() {

          this.registerError = '';

          this.isRegistering = true;

          

          try {

            const result = await this.apiRequest('/auth/register', {

              method: 'POST',

              body: JSON.stringify(this.registerForm)

            });

            

            if (result.success) {

              // 保存token和用户信息

              this.token = result.token;

              this.userInfo = result.userInfo;

              localStorage.setItem('token', result.token);

              localStorage.setItem('userInfo', JSON.stringify(result.userInfo));

              

              // 关闭注册模态框

              this.showRegisterModal = false;

              

              // 加载用户进度

              this.loadProgress();

              

              // 清空注册表单

              this.registerForm = {

                username: '',

                email: '',

                password: '',

                nickname: ''

              };

              

              alert('注册成功！');

            } else {

              this.registerError = result.message || '注册失败';

            }

          } catch (error) {

            this.registerError = error.message || '注册请求失败';

            console.error('注册错误：', error);

          } finally {

            this.isRegistering = false;

          }

        },

        // 退出登录

        logout() {

          if (confirm('确定要退出登录吗？')) {

            this.token = null;

            this.userInfo = null;

            localStorage.removeItem('token');

            localStorage.removeItem('userInfo');

            alert('已退出登录');

          }

        },

        // 从本地存储加载用户信息

        loadUserInfo() {

          const token = localStorage.getItem('token');

          const userInfoStr = localStorage.getItem('userInfo');

          

          if (token && userInfoStr) {

            this.token = token;

            try {

              this.userInfo = JSON.parse(userInfoStr);
              
              const history = localStorage.getItem(`history_${this.userInfo.id}`);
              if (history) {
                this.userHistory = JSON.parse(history);
              } else {
                this.userHistory = { translationCount: 0, ocrCount: 0, recentActivities: [] };
              }

            } catch (e) {

              console.error('解析用户信息失败：', e);

              localStorage.removeItem('token');

              localStorage.removeItem('userInfo');

            }

          }

        },

        // 获取请求头（包含token）

        getHeaders(includeJson = true) {

          const headers = {};

          if (includeJson) {

            headers['Content-Type'] = 'application/json';

          }

          if (this.token) {

            headers['Authorization'] = `Bearer ${this.token}`;

          }

          return headers;

        },

        

        // ========== 学习模块相关方法 ==========
        async loadFlashcards() {
          if (this.allFlashcards['easy'] && this.allFlashcards['easy'].length === 0) {
            try {
              const res = await fetch('flashcards.json');
              if (res.ok) {
                const data = await res.json();
                this.allFlashcards = {
                  'easy': data.easy || [],
                  'medium': data.medium || [],
                  'hard': data.hard || []
                };
              }
            } catch (e) {
              console.error('加载词库异常', e);
            }
          }
          this.setFlashcardCategory('easy');
        },

        async startFlashcardMode() {
          this.flashcardMode = true;
          this.flashcardIndex = 0;
          this.flashcardFlipped = false;
          await this.loadFlashcards();
        },

        setFlashcardCategory(category) {
          this.currentFlashcardCategory = category;
          this.flashcards = this.allFlashcards[category] || [];
          this.flashcardIndex = 0;
          this.flashcardFlipped = false;
        },

        generateLargeVocab() {

          // 基础独立词汇

          const baseWords = [

            { mongolian: 'ᠭᠠᠯ', chinese: '火', pronunciation: 'gal' },

            { mongolian: 'ᠤᠰᠤ', chinese: '水', pronunciation: 'us' },

            { mongolian: 'ᠰᠠᠯᠬᠢ', chinese: '风', pronunciation: 'salkhi' },

            { mongolian: 'ᠰᠢᠷᠣᠢ', chinese: '土', pronunciation: 'shiroi' },

            { mongolian: 'ᠮᠣᠳᠣ', chinese: '树', pronunciation: 'mod' },

            { mongolian: 'ᠨᠠᠷᠠ', chinese: '太阳', pronunciation: 'nar' },

            { mongolian: 'ᠰᠠᠷᠠ', chinese: '月亮', pronunciation: 'sar' },

            { mongolian: 'ᠣᠳᠣ', chinese: '星星', pronunciation: 'od' },

            { mongolian: 'ᠲᠩᠷᠢ', chinese: '天', pronunciation: 'tenger' },

            { mongolian: 'ᠭᠠᠵᠠᠷ', chinese: '地', pronunciation: 'gazar' },

            { mongolian: 'ᠠᠭᠤᠯᠠ', chinese: '山', pronunciation: 'uul' },

            { mongolian: 'ᠭᠣᠣᠯ', chinese: '河', pronunciation: 'gool' },

            { mongolian: 'ᠴᠡᠴᠡᠭ', chinese: '花', pronunciation: 'tsetseg' },

            { mongolian: 'ᠡᠪᠡᠰᠦ', chinese: '草', pronunciation: 'ebes' },

            { mongolian: 'ᠬᠦᠮᠦᠨ', chinese: '人', pronunciation: 'khun' },

            { mongolian: 'ᠮᠣᠷᠢ', chinese: '马', pronunciation: 'mori' },

            { mongolian: 'ᠦᠬᠡᠷ', chinese: '牛', pronunciation: 'ukher' },

            { mongolian: 'ᠬᠣᠨᠢ', chinese: '羊', pronunciation: 'khon' },

            { mongolian: 'ᠨᠣᠬᠠᠢ', chinese: '狗', pronunciation: 'nokhai' },

            { mongolian: 'ᠮᠢᠰᠢᠭ', chinese: '猫', pronunciation: 'muur' }

          ];

          

          this.allFlashcards['基础'] = [...baseWords];

          

          // 进阶词汇 (补充更多独立词)

          const advWords = [

            { mongolian: 'ᠢᠷᠡᠬᠦ', chinese: '来', pronunciation: 'irekh' },

            { mongolian: 'ᠶᠠᠪᠤᠬᠤ', chinese: '去', pronunciation: 'yavakh' },

            { mongolian: 'ᠢᠳᠡᠬᠦ', chinese: '吃', pronunciation: 'idekh' },

            { mongolian: 'ᠤᠤᠭᠤᠬᠤ', chinese: '喝', pronunciation: 'uukh' },

            { mongolian: 'ᠬᠠᠷᠠᠬᠤ', chinese: '看', pronunciation: 'kharakh' },

            { mongolian: 'ᠰᠣᠨᠣᠰᠬᠤ', chinese: '听', pronunciation: 'sonoskh' },

            { mongolian: 'ᠬᠡᠯᠡᠬᠦ', chinese: '说', pronunciation: 'khelekh' },

            { mongolian: 'ᠬᠢᠬᠦ', chinese: '做', pronunciation: 'khiikh' },

            { mongolian: 'ᠠᠪᠬᠤ', chinese: '拿', pronunciation: 'avakh' },

            { mongolian: 'ᠥᠭᠬᠦ', chinese: '给', pronunciation: 'ugkh' }

          ];

          this.allFlashcards['进阶'] = [...advWords];



          // 高级词汇 (补充更多独立词或著名搭配)

          const highWords = [

            { mongolian: 'ᠪᠠᠶᠠᠷ', chinese: '喜悦', pronunciation: 'bayar' },

            { mongolian: 'ᠭᠤᠨᠢᠭ', chinese: '悲伤', pronunciation: 'gunig' },

            { mongolian: 'ᠠᠶᠤᠯ', chinese: '危险', pronunciation: 'ayul' },

            { mongolian: 'ᠡᠷᠬᠡ', chinese: '权利', pronunciation: 'erkh' },

            { mongolian: 'ᠵᠣᠷᠢᠭ', chinese: '勇气', pronunciation: 'zorig' },

            { mongolian: 'ᠬᠠᠶᠢᠷᠠ', chinese: '爱', pronunciation: 'khair' },

            { mongolian: 'ᠢᠲᠡᠭᠡᠯ', chinese: '信任', pronunciation: 'itgel' },

            { mongolian: 'ᠦᠨᠡᠨ', chinese: '真理', pronunciation: 'unen' },

            { mongolian: 'ᠴᠢᠯᠦᠭᠡ', chinese: '自由', pronunciation: 'erkh chuluu' },

            { mongolian: 'ᠨᠠᠶᠢᠵᠠ', chinese: '朋友', pronunciation: 'naiz' }

          ];

          this.allFlashcards['高级'] = [...highWords];

        },

        flipFlashcard() {

          this.flashcardFlipped = !this.flashcardFlipped;

        },

        nextFlashcard() {

          if (this.flashcardIndex < this.flashcards.length - 1) {

            this.flashcardFlipped = false;

            setTimeout(() => {

              this.flashcardIndex++;

            }, 150);

          } else {

            alert('已经是最后一张了！');

          }

        },

        prevFlashcard() {

          if (this.flashcardIndex > 0) {

            this.flashcardFlipped = false;

            setTimeout(() => {

              this.flashcardIndex--;

            }, 150);

          }

        },

        async loadLevels() {

          try {

            const res = await fetch(`${this.apiBaseUrl}/learning/levels`);

            const data = await res.json();
            
            // 为关卡添加蒙古文翻译
            const levelTranslations = {
              '基础问候': { nameMn: 'ᠦᠨᠳᠦᠰᠦᠨ ᠮᠡᠨᠳᠦᠴᠢᠯᠡᠭᠡ', descriptionMn: 'ᠡᠳᠦᠷ ᠲᠤᠲᠤᠮ ᠤᠨ ᠬᠠᠷᠢᠯᠴᠠᠭᠠᠨ ᠤ ᠮᠡᠨᠳᠦᠴᠢᠯᠡᠭᠡ ᠶᠢ ᠰᠤᠷᠬᠤ' },
              '家庭称呼': { nameMn: 'ᠭᠡᠷ ᠪᠦᠯᠢ ᠶᠢᠨ ᠳᠠᠭᠤᠳᠠᠯᠭ᠎ᠠ', descriptionMn: 'ᠭᠡᠷ ᠪᠦᠯᠢ ᠶᠢᠨ ᠭᠢᠰᠢᠭᠦᠳ ᠢ ᠬᠡᠷᠬᠢᠨ ᠳᠠᠭᠤᠳᠠᠬᠤ ᠶᠢ ᠰᠤᠷᠬᠤ' },
              '常见数字': { nameMn: 'ᠲᠦᠭᠡᠮᠡᠯ ᠲᠣᠭ᠎ᠠ', descriptionMn: 'ᠨᠢᠭᠡ ᠡᠴᠠ ᠠᠷᠪᠠ ᠬᠦᠷᠲᠡᠯᠡᠬᠢ ᠲᠣᠭ᠎ᠠ ᠶᠢ ᠰᠤᠷᠬᠤ' },
              '餐饮点餐': { nameMn: 'ᠬᠣᠭᠣᠯᠠ ᠵᠠᠬᠢᠶᠠᠯᠠᠬᠤ', descriptionMn: 'ᠡᠳᠦᠷ ᠲᠤᠲᠤᠮ ᠤᠨ ᠬᠣᠭᠣᠯᠠᠨ ᠤ ᠦᠭᠡ ᠶᠢ ᠰᠤᠷᠬᠤ' },
              '交通出行': { nameMn: 'ᠵᠠᠮ ᠬᠠᠷᠢᠯᠴᠠᠭ᠎ᠠ', descriptionMn: 'ᠵᠠᠮ ᠠᠰᠠᠭᠤᠬᠤ ᠪᠠ ᠤᠨᠤᠭ᠎ᠠ ᠲᠡᠷᠭᠡᠨ ᠤ ᠦᠭᠡ ᠶᠢ ᠰᠤᠷᠬᠤ' },
              '时间天气': { nameMn: 'ᠴᠠᠭ ᠠᠭᠠᠷ', descriptionMn: 'ᠴᠠᠭ ᠬᠤᠭᠤᠴᠠᠭ᠎ᠠ ᠪᠠ ᠴᠠᠭ ᠠᠭᠠᠷ ᠤᠨ ᠦᠭᠡ ᠶᠢ ᠰᠤᠷᠬᠤ' }
            };
            
            this.levels = data.map(level => {
              if (levelTranslations[level.name]) {
                return { ...level, nameMn: levelTranslations[level.name].nameMn, descriptionMn: levelTranslations[level.name].descriptionMn };
              }
              return level;
            });

          } catch (e) {

            console.error('加载关卡失败', e);

          }

        },

        async loadProgress() {

          if (!this.userInfo) return;

          try {

            const res = await fetch(`${this.apiBaseUrl}/learning/progress?userId=${this.userInfo.id}`);

            this.userProgress = await res.json();

          } catch (e) {

            console.error('加载进度失败', e);

          }

        },

        async startLevel(level) {

          if (!this.userInfo) {

            alert('请先登录再进行学习！');

            this.showLoginModal = true;

            return;

          }

          try {

            const res = await fetch(`${this.apiBaseUrl}/learning/levels/${level.id}/vocabularies`);

            this.vocabularies = await res.json();

            if (this.vocabularies.length === 0) {

              alert('该关卡暂无题目');

              return;

            }

            this.currentLevel = level;

            this.currentVocabIndex = 0;

            this.currentScore = 0;

            this.levelCompleted = false;

            this.setupQuestion();

          } catch (e) {

            alert('加载题目失败');

          }

        },

        setupQuestion() {

          this.showResult = false;

          this.selectedOption = null;

          const vocab = this.vocabularies[this.currentVocabIndex];

          let options = [vocab.chinese];

          if (vocab.wrongOptions) {

            options = options.concat(vocab.wrongOptions.split(','));

          }

          // 打乱选项

          this.currentOptions = options.sort(() => Math.random() - 0.5);

        },

        selectOption(opt) {

          if (this.showResult) return;

          this.selectedOption = opt;

        },

        checkAnswer() {

          if (!this.selectedOption) return;

          this.showResult = true;

          if (this.selectedOption === this.currentVocab.chinese) {

            this.currentScore += Math.floor(100 / this.vocabularies.length);

          }

        },

        nextQuestion() {

          this.currentVocabIndex++;

          if (this.currentVocabIndex >= this.vocabularies.length) {

            this.levelCompleted = true;

          } else {

            this.setupQuestion();

          }

        },

        async finishLevel() {

          try {

            await this.apiRequest('/learning/progress', {

              method: 'POST',

              body: JSON.stringify({

                userId: this.userInfo.id,

                levelId: this.currentLevel.id,

                score: this.currentScore

              })

            });

            await this.loadProgress();
            
            if (this.userInfo) {
              this.addActivity('学习挑战', `完成了关卡: ${this.currentLevel.name}，得分: ${this.currentScore}`, '🎓', 'learning');
            }

          } catch (e) {

            console.error('保存进度失败', e);

          }

          this.currentLevel = null;

        },

        

        // ========== 编辑器模块相关方法 ==========

        // 编辑器功能方法

        toggleEditorKeyboard() {

          this.showEditorKeyboard = !this.showEditorKeyboard;

        },

        insertEditorChar(char) {

          const editor = document.getElementById('richEditor');

          editor.focus();

          document.execCommand('insertText', false, char);

        },

        exportDoc(format) {
          this.showExportMenu = false;
          const editor = document.getElementById('richEditor');
          const htmlContent = editor.innerHTML;
          const textContent = editor.innerText;
          
          let blob, url, a, filename;
          
          if (format === 'txt') {
            blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
            filename = 'mongolian_doc.txt';
          } else if (format === 'html') {
            blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
            filename = 'mongolian_doc.html';
          } else if (format === 'doc') {
            // 使用简易方法导出为 Word 可识别的 html 格式
            const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' "+
                           "xmlns:w='urn:schemas-microsoft-com:office:word' "+
                           "xmlns='http://www.w3.org/TR/REC-html40'>"+
                           "<head><meta charset='utf-8'><title>Export HTML to Word</title></head><body>";
            const footer = "</body></html>";
            const sourceHTML = header + htmlContent + footer;
            
            blob = new Blob(['\ufeff', sourceHTML], {
                type: 'application/msword'
            });
            filename = 'mongolian_doc.doc';
          } else {
            return;
          }

          url = URL.createObjectURL(blob);
          a = document.createElement('a');
          a.href = url;
          a.download = filename;
          a.click();
          URL.revokeObjectURL(url);
        },

        importDoc(e) {

          const file = e.target.files[0];

          if (!file) return;
          
          const fileName = file.name.toLowerCase();

          // 处理 docx 文件
          if (fileName.endsWith('.docx')) {
            const reader = new FileReader();
            reader.onload = function(event) {
              const arrayBuffer = event.target.result;
              if (window.mammoth) {
                window.mammoth.convertToHtml({arrayBuffer: arrayBuffer})
                  .then(function(result) {
                    document.getElementById('richEditor').innerHTML = result.value;
                  })
                  .catch(function(err) {
                    console.error('解析 docx 失败:', err);
                    alert('解析 Word 文档失败');
                  });
              } else {
                alert('缺少 docx 解析库');
              }
            };
            reader.readAsArrayBuffer(file);
            return;
          }

          const reader = new FileReader();

          reader.onload = (event) => {

            const content = event.target.result;

            // 简单的文本处理：将换行符替换为<br>

            let htmlContent = content;

            if (fileName.endsWith('.txt')) {

              htmlContent = content.replace(/\n/g, '<br>');

            }

            document.getElementById('richEditor').innerHTML = htmlContent;

          };

          reader.readAsText(file);

        },

        handleContextMenu(e) {

          const selection = window.getSelection();

          const selectedText = selection.toString().trim();

          

          if (selectedText.length > 0) {

            this.selectedTextForTranslation = selectedText;

            this.contextMenuX = e.clientX;

            this.contextMenuY = e.clientY;

            this.showContextMenu = true;

            

            // 点击其他地方关闭菜单

            const closeMenu = () => {

              this.showContextMenu = false;

              document.removeEventListener('click', closeMenu);

            };

            document.addEventListener('click', closeMenu);

          } else {

            this.showContextMenu = false;

          }

        },

        async translateSelectedText() {
          this.showContextMenu = false;
          if (!this.selectedTextForTranslation) return;
          
          // 切换到翻译模块，并填入内容
          this.activeModule = 'translation';
          this.inputText = this.selectedTextForTranslation;
          this.sourceLang = 'mn';
          this.targetLang = 'zh';
          
          // 稍微延迟一下，确保视图更新后再执行翻译
          setTimeout(() => {
            this.translateText();
          }, 100);
        },

        applyFormat(command, value = null) {

          const editor = document.getElementById('richEditor');

          editor.focus();

          

          if (command === 'fontName') {

            const selection = window.getSelection();

            if (selection.rangeCount > 0 && !selection.isCollapsed) {

              // 现代浏览器中更可靠的字体应用方式：直接修改当前选区的 HTML 结构

              const range = selection.getRangeAt(0);

              const selectedContent = range.extractContents();

              

              // 创建带有特定字体的 span

              const span = document.createElement('span');

              span.style.fontFamily = `"${value}", "Mongolian Baiti", serif`; // 添加备用字体

              span.className = 'custom-font-span'; // 方便调试和样式控制

              span.appendChild(selectedContent);

              

              range.insertNode(span);

              

              // 恢复选区，移到 span 之后

              selection.removeAllRanges();

              const newRange = document.createRange();

              newRange.setStartAfter(span);

              newRange.collapse(true);

              selection.addRange(newRange);

            } else {

              // 如果没有选中文本，全局改变编辑器默认字体，同时启用 styleWithCSS

              try {

                document.execCommand('styleWithCSS', false, true);

              } catch(e) {}

              document.execCommand('fontName', false, value);

              editor.style.fontFamily = `"${value}", "Mongolian Baiti", serif`;

            }

          } else {

            document.execCommand(command, false, value);

          }

        },

        insertImage(e) {

          const file = e.target.files[0];

          if (!file) return;

          const reader = new FileReader();

          reader.onload = (event) => {

            this.applyFormat('insertImage', event.target.result);

          };

          reader.readAsDataURL(file);

        },

        

        // ========== 文化资源库相关方法 ==========

        highlightCultureTerms(text) {

          let html = text;

          // 防止 XSS 并转换换行

          html = html.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');

          

          // 如果文化词条数据未加载，直接返回

          if (!this.cultureTerms || this.cultureTerms.length === 0) return html;

          

          // 遍历词条进行高亮替换

          this.cultureTerms.forEach(term => {

            if (term.name) {

              const regex = new RegExp(term.name, 'g');

              html = html.replace(regex, `<span class="culture-highlight" data-term-name="${term.name}" style="color: #8B0000; font-weight: bold; cursor: pointer; text-decoration: underline dashed;">$&</span>`);

            }

            if (term.mongolian) {

              const regexMn = new RegExp(term.mongolian, 'g');

              html = html.replace(regexMn, `<span class="culture-highlight" data-term-name="${term.name}" style="color: #8B0000; font-weight: bold; cursor: pointer; text-decoration: underline dashed;">$&</span>`);

            }

          });

          return html;

        },

        handleGlobalClick(e) {

          const target = e.target;

          if (target.classList.contains('culture-highlight')) {

            const termName = target.getAttribute('data-term-name');

            const term = this.cultureTerms.find(t => t.name === termName);

            if (term) {

              this.showTermDetail(term);

            }

          }

        },

        showTermDetail(term) {

          this.currentTerm = term;

          this.showTermModal = true;

        },

        readBook(book) {

          this.currentBook = book;

          this.showBookModal = true;

        },

        initCultureData() {

          // 生成50个真实的文化词条

          this.cultureTerms = [

            { name: '那达慕', mongolian: 'ᠨᠠᠭᠠᠳᠤᠮ', shortDesc: '蒙古族传统体育竞技节日。', detailDesc: '“那达慕”意为“娱乐、游戏”，是蒙古族历史悠久的传统节日。主要包含摔跤、赛马、射箭三项竞技（被称为“男儿三艺”），在每年七八月牲畜肥壮的季节举行，是蒙古族人民庆祝丰收、祈福吉祥的重要活动。' },

            { name: '蒙古包', mongolian: 'ᠭᠡᠷ', shortDesc: '蒙古族传统游牧民居。', detailDesc: '蒙古包是蒙古族牧民居住的一种房子。适于牧业生产和游牧生活。包内宽敞舒适，是用特制的木架做“哈那”（蒙古包的围栏支撑），用两至三层羊毛毡围裹而成，之后用马鬃或驼毛拧成的绳子捆绑而成，其顶部呈圆锥形。' },

            { name: '马头琴', mongolian: 'ᠮᠣᠷᠢᠨ ᠬᠤᠭᠤᠷ', shortDesc: '蒙古族代表性拉弦乐器。', detailDesc: '马头琴是一种两弦的弦乐器，有梯形的琴身和雕刻成马头形状的琴柄，为蒙古族人民喜爱的乐器。其音色悠扬、深沉，常用于独奏或为民歌、说唱伴奏。2003年，马头琴传统音乐被联合国教科文组织列为人类口头和非物质遗产代表作。' },

            { name: '呼麦', mongolian: 'ᠬᠥᠭᠡᠮᠡᠢ', shortDesc: '蒙古族特有的单人多声部唱法。', detailDesc: '呼麦是蒙古族一种古老的歌唱方式，演唱者运用特殊的发声技巧，能够同时唱出两个或多个声部，形成罕见的多声部形态。它传达着蒙古族人民对自然宇宙的敬畏，是世界非物质文化遗产。' },

            { name: '长调', mongolian: 'ᠤᠷᠲᠤ ᠶᠢᠨ ᠲᠠᠭᠤ', shortDesc: '蒙古族传统民歌体裁，旋律悠长。', detailDesc: '蒙古族长调民歌以其舒缓、自由、宽广的旋律著称。字少腔长，常伴有独特的装饰音（诺古拉），表达了游牧民族对草原、骏马、故乡的深厚感情。' },

            { name: '奶茶', mongolian: 'ᠰᠦᠨ ᠲᠡᠢ ᠴᠠᠢ', shortDesc: '蒙古族日常饮用的特色茶饮。', detailDesc: '蒙古族牧民日常生活中不可缺少的饮料。用砖茶熬制，加入鲜奶和少许盐。奶茶不仅能解渴，还能补充营养，是蒙古族待客的必备饮品。' },

            { name: '哈达', mongolian: 'ᠬᠠᠳᠠᠭ', shortDesc: '蒙古族用于敬献的丝织品。', detailDesc: '哈达是蒙古族、藏族等民族作为礼仪用的丝织品，表示敬意和祝贺。蒙古族最常用的哈达是蓝色的，象征着蓝天和永恒的纯洁，也有白色、黄色等。' },

            { name: '勒勒车', mongolian: 'ᠮᠣᠳᠣᠨ ᠲᠡᠷᠭᠡ', shortDesc: '蒙古族传统的交通运输工具。', detailDesc: '勒勒车是蒙古族使用的传统牛车，车轮高大，适应草原、沙漠等复杂地形。主要用于搬运蒙古包、运水、拉燃料等，是游牧生活的重要工具。' },

            { name: '手把肉', mongolian: 'ᠴᠢᠨᠠᠭᠰᠠᠨ ᠮᠢᠬ᠎ᠠ', shortDesc: '蒙古族传统肉食，用手拿着吃。', detailDesc: '手把肉是蒙古族传统的待客佳肴，将带骨羊肉切块，放入清水中清煮，不加或少加调料，保持羊肉原味。食用时一手抓肉，一手拿刀割食，故称手把肉。' },

            { name: '敖包', mongolian: 'ᠣᠪᠣᠭ᠎ᠠ', shortDesc: '蒙古族祭祀的神圣石堆。', detailDesc: '敖包是用石头、土块或柳条垒成的圆锥形祭祀载体，原本是道路或境界的标志，后演变为祭祀山神、路神、祈求丰收和风调雨顺的神圣场所。' },

            { name: '搏克', mongolian: 'ᠪᠥᠬᠡ', shortDesc: '蒙古族传统摔跤。', detailDesc: '搏克即蒙古式摔跤，是那达慕大会“男儿三艺”之首。参赛者穿特制的坎肩（卓得戈）、肥大的裤子和蒙古靴。比赛不分体重级别，一跤定胜负，膝盖以上任何部位着地即为失败。' },

            { name: '安代舞', mongolian: 'ᠠᠨᠳᠠᠢ', shortDesc: '蒙古族传统民间舞蹈。', detailDesc: '安代舞起源于科尔沁草原，最初是一种用于治病的萨满教仪式舞蹈。后来逐渐演变为群众性的娱乐舞蹈。舞者手持红绸，踏地为节，边歌边舞，节奏强烈，情绪奔放。' },

            { name: '烤全羊', mongolian: 'ᠰᠢᠷᠠᠭᠰᠠᠨ ᠮᠢᠬ᠎ᠠ', shortDesc: '蒙古族最高规格的宴客大菜。', detailDesc: '烤全羊是蒙古族招待贵客、举行盛大庆典时的传统名菜。选取膘肥体壮的绵羊，宰杀后去毛去内脏，填入调料，在特制的烤炉中烤制而成。色泽金黄，外酥里嫩，味道鲜美。' },

            { name: '马奶酒', mongolian: 'ᠴᠢᠭᠡ', shortDesc: '用马奶发酵酿成的传统饮料。', detailDesc: '马奶酒是蒙古族传统的酒精饮料，由鲜马奶发酵而成。酒精度数低，口感酸甜，具有驱寒、活血、舒筋、健胃等功效，被誉为“蒙古八珍”之一。' },

            { name: '顶碗舞', mongolian: 'ᠠᠶᠠᠭ᠎ᠠ ᠲᠠᠢ ᠪᠦᠵᠢᠭ', shortDesc: '头顶茶碗起舞的蒙古族舞蹈。', detailDesc: '顶碗舞是蒙古族独特的民间舞蹈。舞者头顶数个摞在一起的瓷碗，在优美的音乐伴奏下，做出各种高难度的舞蹈动作，要求极高的平衡能力和身体协调性。' },

            { name: '蒙古袍', mongolian: 'ᠮᠣᠩᠭᠣᠯ ᠳᠡᠪᠡᠯ', shortDesc: '蒙古族传统长袍服饰。', detailDesc: '蒙古袍是蒙古族的传统服饰，特点是宽大、长袖、高领、右衽。不仅能御寒保暖，还方便骑乘和游牧劳动。不同地区、不同部落的蒙古袍在款式、颜色、装饰上各有特色。' },

            { name: '查干萨日', mongolian: 'ᠴᠠᠭᠠᠨ ᠰᠠᠷᠠ', shortDesc: '蒙古族的春节。', detailDesc: '查干萨日意为“白月”，是蒙古族传统的历法新年。节前要打扫蒙古包、准备丰盛的食物，节日期间穿上节日盛装，长辈给晚辈发礼物，亲友互相拜年，互敬哈达和美酒。' },

            { name: '四胡', mongolian: 'ᠳᠥᠷᠪᠡᠨ ᠴᠢᠬᠢᠲᠦ ᠬᠤᠭᠤᠷ', shortDesc: '蒙古族传统弓弦乐器。', detailDesc: '四胡因有四根琴弦而得名，是蒙古族说唱艺术（如乌力格尔、好来宝）的主要伴奏乐器。音色清脆明亮，表现力丰富。' },

            { name: '乌力格尔', mongolian: 'ᠦᠯᠢᠭᠡᠷ', shortDesc: '蒙古族传统的说唱艺术。', detailDesc: '乌力格尔意为“故事、传说”，是一种由一人手持四胡等乐器自弹自唱的曲艺形式。内容多为英雄史诗、历史故事、民间传说等，深受蒙古族群众喜爱。' },

            { name: '好来宝', mongolian: 'ᠬᠣᠯᠪᠣᠭ᠎ᠠ', shortDesc: '蒙古族传统的即兴诗歌演唱。', detailDesc: '好来宝意为“连韵”，是蒙古族民间广泛流传的一种曲艺形式。演唱者通常由两人或多人组成，用四胡等乐器伴奏，采用问答或对唱的形式，即兴编词，合辙押韵。' },

            { name: '祭火', mongolian: 'ᠭᠠᠯ ᠲᠠᠬᠢᠬᠤ', shortDesc: '蒙古族对火的崇拜和祭祀仪式。', detailDesc: '蒙古族视火为神圣、纯洁的象征。祭火仪式通常在农历腊月二十三或二十四举行，祈求火神赐福，保佑人畜兴旺、平安吉祥。' },

            { name: '苏鲁锭', mongolian: 'ᠰᠦᠯᠳᠡ', shortDesc: '蒙古族崇拜的战神标志。', detailDesc: '苏鲁锭是蒙古族一种形似长矛的旗帜，被视为战神和民族精神的象征。成吉思汗曾以此为战旗，率领蒙古铁骑征战四方。如今，祭祀苏鲁锭已成为一种重要的文化活动。' },

            { name: '奶皮子', mongolian: 'ᠥᠷᠦᠮ᠎ᠡ', shortDesc: '鲜奶熬煮后表面凝结的一层脂肪。', detailDesc: '奶皮子是蒙古族传统的奶制品，将鲜奶用微火熬煮，表面凝结出一层脂肪膜，挑起晾干即成。味道醇香，营养丰富，是招待客人的佳品。' },

            { name: '奶豆腐', mongolian: 'ᠪᠢᠰᠢᠯᠠᠭ', shortDesc: '用牛奶或羊奶制成的固态奶制品。', detailDesc: '奶豆腐是蒙古族日常食用的一种奶制品，将酸奶发酵、加热、凝固、压榨脱水后制成，形状似豆腐。可直接食用，也可泡在奶茶中。' },

            { name: '风干肉', mongolian: 'ᠪᠣᠷᠴᠠ', shortDesc: '将鲜肉风干保存的传统食品。', detailDesc: '风干肉是蒙古族为了长期保存肉类而制作的食品。通常在冬季，将牛羊肉切成条状，挂在阴凉通风处风干。风干后的肉体积缩小，易于携带，煮食时肉汤鲜美。' },

            { name: '射箭', mongolian: 'ᠨᠤᠮᠤ ᠰᠤᠮᠤ', shortDesc: '蒙古族传统体育项目。', detailDesc: '射箭是“男儿三艺”之一。蒙古族自古以骑射著称，传统射箭比赛分为静射和骑射两种，考验射手的眼力、臂力和稳定性。' },

            { name: '赛马', mongolian: 'ᠮᠣᠷᠢ ᠤᠷᠤᠯᠳᠤᠬᠤ', shortDesc: '蒙古族传统体育项目。', detailDesc: '赛马是“男儿三艺”之一。蒙古族被称为“马背上的民族”，赛马比赛通常在辽阔的草原上进行，参赛骑手多为少年儿童，不备马鞍，以展现高超的骑术。' },

            { name: '毡子', mongolian: 'ᠡᠰᠬᠡᠢ', shortDesc: '用羊毛压制而成的保暖材料。', detailDesc: '毡子是蒙古族生活中不可或缺的物品，主要用秋季剪下的羊毛，经过清洗、弹松、铺平、洒水、卷压等多道工序制作而成。用于覆盖蒙古包、做床垫、门帘等。' },

            { name: '蒙古靴', mongolian: 'ᠮᠣᠩᠭᠣᠯ ᠭᠤᠲᠤᠯ', shortDesc: '蒙古族传统皮靴。', detailDesc: '蒙古靴是蒙古族传统的鞋履，靴筒高大，靴尖微翘，靴底厚实。这种设计不仅能保暖防寒，还方便骑马时脚踩马镫，且不易被草木扎伤。' },

            { name: '萨满教', mongolian: 'ᠪᠥᠭᠡ ᠮᠥᠷᠭᠦᠯ', shortDesc: '蒙古族古代信仰的原始宗教。', detailDesc: '萨满教是蒙古族在信仰藏传佛教之前普遍信奉的原始宗教。以万物有灵和灵魂不灭为核心观念，通过萨满（巫师）进行祭祀、占卜、治病等活动。' },

            { name: '苍狼白鹿', mongolian: 'ᠪᠥᠷᠲᠡ ᠴᠢᠨᠤ᠎ᠠ ᠭᠣᠸ᠎ᠠ ᠮᠠᠷᠠᠯ', shortDesc: '蒙古族的图腾神话祖先。', detailDesc: '据《蒙古秘史》记载，蒙古族的祖先是奉上天之命降生的苍狼（孛儿帖赤那）和白鹿（豁埃马阑勒），他们渡过腾吉思海，在斡难河源头繁衍生息。' },

            { name: '套马杆', mongolian: 'ᠤᠷᠭ᠎ᠠ', shortDesc: '牧民捕捉马匹的长杆工具。', detailDesc: '套马杆是蒙古族牧民用于捕捉马匹的专用工具，由一根长长的木杆和顶端的绳套组成。套马是展现牧民勇敢和技巧的重要活动。' },

            { name: '蒙古刀', mongolian: 'ᠮᠣᠩᠭᠣᠯ ᠬᠢᠲᠤᠭ᠎ᠠ', shortDesc: '蒙古族男子随身携带的刀具。', detailDesc: '蒙古刀既是实用的工具（用于割肉、防身），也是精美的装饰品。刀柄和刀鞘通常用木头、牛角或骨头制成，并镶嵌银、铜等装饰。' },

            { name: '察干伊德', mongolian: 'ᠴᠠᠭᠠᠨ ᠢᠳᠡᠭᠡ', shortDesc: '蒙古语中对奶制品的总称。', detailDesc: '察干伊德意为“白食”，指各种奶制品，如奶茶、奶皮子、奶豆腐、马奶酒等。在蒙古族文化中，白色象征纯洁和吉祥，白食被视为尊贵的食品。' },

            { name: '乌兰伊德', mongolian: 'ᠤᠯᠠᠭᠠᠨ ᠢᠳᠡᠭᠡ', shortDesc: '蒙古语中对肉制品的总称。', detailDesc: '乌兰伊德意为“红食”，指各种肉类食品，如手把肉、烤全羊、风干肉等。红食是蒙古族获取能量和营养的重要来源。' },

            { name: '祭敖包', mongolian: 'ᠣᠪᠣᠭ᠎ᠠ ᠲᠠᠬᠢᠬᠤ', shortDesc: '蒙古族重要的祭祀活动。', detailDesc: '祭敖包通常在水草丰美的夏秋季节举行，牧民们身着盛装，带着祭品来到敖包前，请喇嘛诵经，绕敖包顺时针走三圈，祈求风调雨顺、人畜平安。' },

            { name: '短调', mongolian: 'ᠪᠣᠭᠣᠨᠢ ᠶᠢᠨ ᠲᠠᠭᠤ', shortDesc: '蒙古族传统民歌体裁，节奏轻快。', detailDesc: '与长调相对，短调民歌节奏明快、结构紧凑、字多腔少，内容多反映日常劳动、爱情、风俗等，表现了蒙古族人民乐观豁达的生活态度。' },

            { name: '鼻烟壶', mongolian: 'ᠬᠥᠭᠡᠷᠭᠡ', shortDesc: '盛装鼻烟的精美容器。', detailDesc: '鼻烟壶在蒙古族社会中不仅是实用器具，更是重要的社交礼仪用品。宾客相见时，常互换鼻烟壶以示敬意和友好。鼻烟壶材质多样，工艺精湛。' },

            { name: '摔跤服', mongolian: 'ᠵᠣᠳᠣᠭ', shortDesc: '搏克手比赛时穿的特制服装。', detailDesc: '蒙古族摔跤服主要由卓得戈（坎肩）、班泽勒（肥大裤子）、马海（靴子）和江嘎（彩色布条项圈）组成。卓得戈用牛皮或帆布制成，结实耐抓。' },

            { name: '羊拉车', mongolian: 'ᠬᠣᠨᠢᠨ ᠲᠡᠷᠭᠡ', shortDesc: '旧时草原儿童的游戏工具。', detailDesc: '旧时蒙古族儿童常将温顺的绵羊套在小木车上，作为玩具或帮忙运送轻便物品，反映了游牧民族从小与牲畜亲密接触的生活方式。' },

            { name: '马鞍', mongolian: 'ᠡᠮᠡᠭᠡᠯ', shortDesc: '骑马时放置在马背上的坐具。', detailDesc: '蒙古马鞍设计独特，前鞒高耸，后鞒平缓，适合长途骑乘。马鞍不仅是实用的骑具，也常被装饰得十分华丽，体现主人的身份和审美。' },

            { name: '游牧', mongolian: 'ᠨᠢᠭᠤᠳᠤᠯ', shortDesc: '蒙古族传统的生产生活方式。', detailDesc: '游牧是蒙古族适应草原生态环境而形成的生活方式。牧民逐水草而居，一年四季在不同的牧场之间迁徙，以保障牲畜获得充足的食物。' },

            { name: '毡房', mongolian: 'ᠡᠰᠬᠡᠢ ᠭᠡᠷ', shortDesc: '蒙古包的另一种称呼。', detailDesc: '因蒙古包外层覆盖着厚厚的羊毛毡子，故又称毡房。这种建筑结构不仅防风保暖，而且拆装方便，完美适应了游牧生活的需要。' },

            { name: '马鞭', mongolian: 'ᠲᠠᠰᠢᠭᠤᠷ', shortDesc: '驱赶马匹的工具。', detailDesc: '蒙古族牧民骑马必备的工具，通常用牛皮编织而成，手柄多用木头或骨角制作。马鞭也是权力和身份的象征，有时用于辟邪。' },

            { name: '银碗', mongolian: 'ᠮᠥᠩᠭᠥᠨ ᠠᠶᠠᠭ᠎ᠠ', shortDesc: '蒙古族贵重的饮食器具。', detailDesc: '银碗在蒙古族家庭中被视为珍贵的物品，常用于盛放美酒和奶茶招待尊贵的客人。银器不仅美观，还被认为有试毒和杀菌的作用。' },

            { name: '火撑子', mongolian: 'ᠲᠤᠯᠭ᠎ᠠ', shortDesc: '蒙古包内生火用的铁架。', detailDesc: '火撑子是放置在蒙古包中央火塘上的铁制支架，用于支撑锅具熬茶做饭。在蒙古族观念中，火撑子是家庭的象征，绝不允许用脚踩踏或跨越。' },

            { name: '奶桶', mongolian: 'ᠰᠠᠭᠠᠯᠢ ᠶᠢᠨ ᠰᠠᠪᠠ', shortDesc: '挤奶和盛奶的容器。', detailDesc: '传统的奶桶多用木头或皮革制成，形状上窄下宽，便于携带且不易打翻。是牧区妇女日常劳动的重要工具。' },

            { name: '套马索', mongolian: 'ᠴᠠᠯᠮ᠎ᠠ', shortDesc: '套马用的绳索。', detailDesc: '由坚韧的牛皮或马鬃编织而成，一端带有活扣。牧民骑在快马上，将套马索准确地抛在奔跑的马匹脖子上，是极具挑战性的技艺。' },

            { name: '蒙古马', mongolian: 'ᠮᠣᠩᠭᠣᠯ ᠮᠣᠷᠢ', shortDesc: '蒙古高原特有的马种。', detailDesc: '蒙古马体形相对较小，但耐力极强，能适应恶劣的气候和粗放的饲养条件。在蒙古族的历史、战争和生活中发挥了不可替代的作用。' },

            { name: '头饰', mongolian: 'ᠲᠣᠯᠣᠭᠠᠢ ᠶᠢᠨ ᠭᠣᠶᠣᠯ', shortDesc: '蒙古族妇女佩戴的华丽装饰。', detailDesc: '蒙古族妇女的头饰以玛瑙、珍珠、珊瑚、绿松石、白银等制成，造型繁复，极其华美。不同部落的头饰风格迥异，如鄂尔多斯头饰、巴尔虎头饰等，是民族艺术的瑰宝。' }

          ];



                    // 生成真实的蒙古族文学经典，并提供大段蒙古文原文展示

          this.literatureBooks = [
            { 
              title: '江格尔', mongolianTitle: 'ᠵᠠᠩᠭᠠᠷ', author: '蒙古族民间史诗', 
              contentMn: 'ᠡᠷᠲᠡ ᠤᠷᠢᠳᠤ ᠴᠠᠭ ᠲᠤ ᠂ ᠡᠯᠪᠡᠭ ᠪᠠᠶᠠᠨ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠳᠤ ᠂ ᠠᠷᠪᠠᠨ ᠬᠣᠶᠠᠷ ᠠᠷᠰᠯᠠᠩ ᠪᠠᠭᠠᠲᠤᠷ ᠂ ᠭᠤᠴᠢᠨ ᠬᠣᠶᠠᠷ ᠲᠣᠯᠣᠭᠠᠢ ᠪᠠᠭᠠᠲᠤᠷ ᠤᠨ ᠬᠠᠮᠲᠤ ᠂ ᠵᠠᠩᠭᠠᠷ ᠬᠠᠭᠠᠨ ᠰᠠᠭᠤᠵᠤ ᠪᠠᠶᠢᠵᠡᠢ ᠃\n\nᠲᠡᠷᠡ ᠣᠷᠣᠨ ᠳᠤ ᠂ ᠥᠪᠥᠯ ᠦᠭᠡᠢ ᠵᠤᠨ ᠢᠶᠠᠷ ᠢᠶᠠᠨ ᠂ ᠥᠪᠴᠢᠨ ᠦᠭᠡᠢ ᠮᠥᠩᠬᠡ ᠪᠡᠷ ᠢᠶᠡᠨ ᠂ ᠥᠭᠡᠷᠡᠴᠢᠯᠡᠭᠳᠡᠰᠢ ᠦᠭᠡᠢ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠵᠢᠷᠭᠠᠯ ᠲᠠᠢ ᠪᠠᠶᠢᠵᠡᠢ ᠃\n\nᠬᠠᠷ᠎ᠠ ᠰᠠᠨᠠᠭᠠᠲᠤ ᠮᠠᠩᠭᠤᠰ ᠬᠠᠭᠠᠨ ᠂ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠢ ᠡᠵᠡᠯᠡᠬᠦ ᠪᠡᠷ ᠢᠷᠡᠬᠦ ᠳᠤ ᠂ ᠵᠠᠩᠭᠠᠷ ᠪᠠᠭᠠᠲᠤᠷ ᠴᠡᠷᠢᠭ ᠢᠶᠡᠨ ᠳᠠᠭᠠᠭᠤᠯᠤᠨ ᠂ ᠪᠠᠭᠠᠲᠤᠷᠯᠠᠭ ᠢᠶᠠᠷ ᠲᠤᠯᠤᠯᠳᠤᠨ ᠂ ᠡᠬᠡ ᠣᠷᠣᠨ ᠢᠶᠠᠨ ᠬᠠᠮᠠᠭᠠᠯᠠᠪᠠ ᠃\n\nᠣᠯᠠᠨ ᠪᠠᠭᠠᠲᠤᠷᠤᠳ ᠨᠢ ᠠᠷᠰᠯᠠᠨ ᠮᠡᠲᠦ ᠠᠷᠢᠵᠠᠵᠤ ᠂ ᠪᠠᠷᠰ ᠮᠡᠲᠦ ᠪᠠᠷᠬᠢᠷᠠᠵᠤ ᠂ ᠳᠠᠶᠢᠰᠤᠨ ᠢ ᠳᠠᠷᠤᠵᠤ ᠂ ᠳᠠᠯᠠᠢ ᠶᠢᠨ ᠴᠢᠨᠠᠳᠤ ᠳᠤ ᠬᠥᠭᠡᠵᠦ ᠭᠠᠷᠭᠠᠪᠠ ᠃ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠳᠠᠬᠢᠨ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠲᠠᠶᠢᠪᠢᠩ ᠪᠣᠯᠵᠤ ᠂ ᠠᠷᠠᠳ ᠲᠦᠮᠡᠨ ᠨᠢ ᠵᠢᠷᠭᠠᠨ ᠰᠠᠭᠤᠪᠠ ᠃\n\nᠵᠠᠩᠭᠠᠷ ᠬᠠᠭᠠᠨ ᠤ ᠠᠯᠳᠠᠷ ᠨᠡᠷ᠎ᠡ ᠶᠢᠷᠲᠢᠨᠴᠦ ᠳᠠᠶᠠᠭᠠᠷ ᠲᠦᠭᠡᠵᠦ ᠂ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠤ ᠠᠷᠠᠳ ᠲᠦᠮᠡᠨ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠵᠢᠷᠭᠠᠯ ᠲᠠᠢ ᠠᠮᠢᠳᠤᠷᠠᠬᠤ ᠪᠣᠯᠪᠠ ᠃ ᠡᠨᠡ ᠪᠣᠯ ᠪᠠᠭᠠᠲᠤᠷᠴᠤᠳ ᠤᠨ ᠬᠦᠴᠦ ᠴᠢᠳᠠᠯ ᠂ ᠬᠠᠮᠲᠤ ᠶᠢᠨ ᠬᠦᠴᠦ ᠪᠡᠷ ᠣᠯᠵᠤ ᠠᠪᠤᠭᠰᠠᠨ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠵᠢᠷᠭᠠᠯ ᠶᠤᠮ ᠃\n\nᠡᠷᠲᠡ ᠤᠷᠢᠳᠤ ᠴᠠᠭ ᠲᠤ ᠂ ᠡᠯᠪᠡᠭ ᠪᠠᠶᠠᠨ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠳᠤ ᠂ ᠠᠷᠪᠠᠨ ᠬᠣᠶᠠᠷ ᠠᠷᠰᠯᠠᠩ ᠪᠠᠭᠠᠲᠤᠷ ᠂ ᠭᠤᠴᠢᠨ ᠬᠣᠶᠠᠷ ᠲᠣᠯᠣᠭᠠᠢ ᠪᠠᠭᠠᠲᠤᠷ ᠤᠨ ᠬᠠᠮᠲᠤ ᠂ ᠵᠠᠩᠭᠠᠷ ᠬᠠᠭᠠᠨ ᠰᠠᠭᠤᠵᠤ ᠪᠠᠶᠢᠵᠡᠢ ᠃\n\nᠲᠡᠷᠡ ᠣᠷᠣᠨ ᠳᠤ ᠂ ᠥᠪᠥᠯ ᠦᠭᠡᠢ ᠵᠤᠨ ᠢᠶᠠᠷ ᠢᠶᠠᠨ ᠂ ᠥᠪᠴᠢᠨ ᠦᠭᠡᠢ ᠮᠥᠩᠬᠡ ᠪᠡᠷ ᠢᠶᠡᠨ ᠂ ᠥᠭᠡᠷᠡᠴᠢᠯᠡᠭᠳᠡᠰᠢ ᠦᠭᠡᠢ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠵᠢᠷᠭᠠᠯ ᠲᠠᠢ ᠪᠠᠶᠢᠵᠡᠢ ᠃\n\nᠬᠠᠷ᠎ᠠ ᠰᠠᠨᠠᠭᠠᠲᠤ ᠮᠠᠩᠭᠤᠰ ᠬᠠᠭᠠᠨ ᠂ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠢ ᠡᠵᠡᠯᠡᠬᠦ ᠪᠡᠷ ᠢᠷᠡᠬᠦ ᠳᠤ ᠂ ᠵᠠᠩᠭᠠᠷ ᠪᠠᠭᠠᠲᠤᠷ ᠴᠡᠷᠢᠭ ᠢᠶᠡᠨ ᠳᠠᠭᠠᠭᠤᠯᠤᠨ ᠂ ᠪᠠᠭᠠᠲᠤᠷᠯᠠᠭ ᠢᠶᠠᠷ ᠲᠤᠯᠤᠯᠳᠤᠨ ᠂ ᠡᠬᠡ ᠣᠷᠣᠨ ᠢᠶᠠᠨ ᠬᠠᠮᠠᠭᠠᠯᠠᠪᠠ ᠃\n\nᠣᠯᠠᠨ ᠪᠠᠭᠠᠲᠤᠷᠤᠳ ᠨᠢ ᠠᠷᠰᠯᠠᠨ ᠮᠡᠲᠦ ᠠᠷᠢᠵᠠᠵᠤ ᠂ ᠪᠠᠷᠰ ᠮᠡᠲᠦ ᠪᠠᠷᠬᠢᠷᠠᠵᠤ ᠂ ᠳᠠᠶᠢᠰᠤᠨ ᠢ ᠳᠠᠷᠤᠵᠤ ᠂ ᠳᠠᠯᠠᠢ ᠶᠢᠨ ᠴᠢᠨᠠᠳᠤ ᠳᠤ ᠬᠥᠭᠡᠵᠦ ᠭᠠᠷᠭᠠᠪᠠ ᠃ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠳᠠᠬᠢᠨ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠲᠠᠶᠢᠪᠢᠩ ᠪᠣᠯᠵᠤ ᠂ ᠠᠷᠠᠳ ᠲᠦᠮᠡᠨ ᠨᠢ ᠵᠢᠷᠭᠠᠨ ᠰᠠᠭᠤᠪᠠ ᠃\n\nᠵᠠᠩᠭᠠᠷ ᠬᠠᠭᠠᠨ ᠤ ᠠᠯᠳᠠᠷ ᠨᠡᠷ᠎ᠡ ᠶᠢᠷᠲᠢᠨᠴᠦ ᠳᠠᠶᠠᠭᠠᠷ ᠲᠦᠭᠡᠵᠦ ᠂ ᠪᠣᠮᠪᠠ ᠶᠢᠨ ᠣᠷᠣᠨ ᠤ ᠠᠷᠠᠳ ᠲᠦᠮᠡᠨ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠵᠢᠷᠭᠠᠯ ᠲᠠᠢ ᠠᠮᠢᠳᠤᠷᠠᠬᠤ ᠪᠣᠯᠪᠠ ᠃ ᠡᠨᠡ ᠪᠣᠯ ᠪᠠᠭᠠᠲᠤᠷᠴᠤᠳ ᠤᠨ ᠬᠦᠴᠦ ᠴᠢᠳᠠᠯ ᠂ ᠬᠠᠮᠲᠤ ᠶᠢᠨ ᠬᠦᠴᠦ ᠪᠡᠷ ᠣᠯᠵᠤ ᠠᠪᠤᠭᠰᠠᠨ ᠠᠮᠤᠭᠤᠯᠠᠩ ᠵᠢᠷᠭᠠᠯ ᠶᠤᠮ ᠃',
              contentZh: '《江格尔》（第一卷全文节选）\n\n在很久很久以前，在富饶的宝木巴地方，十二位雄狮般的勇士、三十二位首领勇士，与江格尔大汗共同生活在那里。\n\n那个地方，没有冬天，四季如夏；没有疾病，永远年轻；有着永不改变的安宁与幸福。\n\n心黑的莽古斯可汗，为了占领宝木巴地方而入侵时，江格尔勇士带领着他的军队，英勇地战斗，保卫了自己的家园。\n\n众勇士如雄狮般怒吼，如猛虎般咆哮，打败了敌人，将其驱逐到大海的彼岸。宝木巴地方再次恢复了安宁太平，人民过上了幸福的生活。\n\n江格尔大汗的威名传遍了全世界，宝木巴地方的人民过上了安宁幸福的生活。这是勇士们的力量，是凭借团结的力量获得的安宁与幸福。\n\n（以下内容为长卷滚动演示）\n\n在很久很久以前，在富饶的宝木巴地方，十二位雄狮般的勇士、三十二位首领勇士，与江格尔大汗共同生活在那里。\n\n那个地方，没有冬天，四季如夏；没有疾病，永远年轻；有着永不改变的安宁与幸福。\n\n心黑的莽古斯可汗，为了占领宝木巴地方而入侵时，江格尔勇士带领着他的军队，英勇地战斗，保卫了自己的家园。\n\n众勇士如雄狮般怒吼，如猛虎般咆哮，打败了敌人，将其驱逐到大海的彼岸。宝木巴地方再次恢复了安宁太平，人民过上了幸福的生活。\n\n江格尔大汗的威名传遍了全世界，宝木巴地方的人民过上了安宁幸福的生活。这是勇士们的力量，是凭借团结的力量获得的安宁与幸福。'
            },
            { 
              title: '蒙古秘史', mongolianTitle: 'ᠮᠣᠩᠭᠣᠯ ᠤᠨ ᠨᠢᠭᠤᠴᠠ ᠲᠣᠪᠴᠢᠶᠠᠨ', author: '佚名', 
              contentMn: 'ᠴᠢᠩᠭᠢᠰ ᠬᠠᠭᠠᠨ ᠤ ᠢᠵᠠᠭᠤᠷ ᠂ ᠳᠡᠭᠡᠷᠡ ᠲᠩᠷᠢ ᠡᠴᠡ ᠵᠠᠶᠠᠭᠠᠲᠤ ᠲᠥᠷᠥᠭᠰᠡᠨ ᠪᠥᠷᠲᠡ ᠴᠢᠨᠤ᠎ᠠ ᠠᠵᠤᠭᠤ ᠃ ᠭᠡᠷᠭᠡᠢ ᠢᠨᠦ ᠭᠣᠸ᠎ᠠ ᠮᠠᠷᠠᠯ ᠠᠵᠤᠭᠤ ᠃ ᠲᠡᠩᠭᠢᠰ ᠳᠠᠯᠠᠢ ᠶᠢ ᠭᠡᠲᠦᠯᠵᠦ ᠢᠷᠡᠪᠡ ᠃\n\nᠣᠨᠣᠨ ᠮᠥᠷᠡᠨ ᠦ ᠲᠡᠷᠢᠭᠦᠨ ᠡ ᠪᠤᠷᠬᠠᠨ ᠬᠠᠯᠳᠤᠨ ᠳᠤ ᠨᠤᠲᠤᠭᠯᠠᠨ ᠲᠥᠷᠥᠭᠰᠡᠨ ᠪᠠᠲᠤᠴᠠᠭᠠᠨ ᠠᠵᠤᠭᠤ ᠃\n\nᠪᠠᠲᠤᠴᠠᠭᠠᠨ ᠤ ᠬᠥᠪᠡᠭᠦᠨ ᠲᠠᠮᠠᠴᠠ ᠂ ᠲᠠᠮᠠᠴᠠ ᠶᠢᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠬᠣᠷᠢᠴᠠᠷ ᠮᠡᠷᠭᠡᠨ ᠂ ᠬᠣᠷᠢᠴᠠᠷ ᠮᠡᠷᠭᠡᠨ ᠦ ᠬᠥᠪᠡᠭᠦᠨ ᠠᠭᠤᠵᠠᠮ ᠪᠣᠷᠣᠭᠤᠯ ᠃ ᠠᠭᠤᠵᠠᠮ ᠪᠣᠷᠣᠭᠤᠯ ᠤᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠰᠠᠯᠢ ᠬᠠᠴᠠᠭᠤ ᠃\n\nᠰᠠᠯᠢ ᠬᠠᠴᠠᠭᠤ ᠶᠢᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠶᠡᠬᠡ ᠨᠢᠳᠦᠨ ᠂ ᠶᠡᠬᠡ ᠨᠢᠳᠦᠨ ᠦ ᠬᠥᠪᠡᠭᠦᠨ ᠰᠡᠮ ᠰᠣᠴᠢ ᠂ ᠰᠡᠮ ᠰᠣᠴᠢ ᠶᠢᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠬᠠᠷᠴᠤ ᠃ ᠬᠠᠷᠴᠤ ᠶᠢᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠪᠣᠷᠵᠢᠭᠢᠳᠠᠢ ᠮᠡᠷᠭᠡᠨ ᠃ ᠪᠣᠷᠵᠢᠭᠢᠳᠠᠢ ᠮᠡᠷᠭᠡᠨ ᠦ ᠭᠡᠷᠭᠡᠢ ᠮᠣᠩᠭᠣᠯᠵᠢᠨ ᠭᠣᠸ᠎ᠠ ᠠᠵᠤᠭᠤ ᠃\n\nᠴᠢᠩᠭᠢᠰ ᠬᠠᠭᠠᠨ ᠤ ᠢᠵᠠᠭᠤᠷ ᠂ ᠳᠡᠭᠡᠷᠡ ᠲᠩᠷᠢ ᠡᠴᠡ ᠵᠠᠶᠠᠭᠠᠲᠤ ᠲᠥᠷᠥᠭᠰᠡᠨ ᠪᠥᠷᠲᠡ ᠴᠢᠨᠤ᠎ᠠ ᠠᠵᠤᠭᠤ ᠃ ᠭᠡᠷᠭᠡᠢ ᠢᠨᠦ ᠭᠣᠸ᠎ᠠ ᠮᠠᠷᠠᠯ ᠠᠵᠤᠭᠤ ᠃ ᠲᠡᠩᠭᠢᠰ ᠳᠠᠯᠠᠢ ᠶᠢ ᠭᠡᠲᠦᠯᠵᠦ ᠢᠷᠡᠪᠡ ᠃\n\nᠣᠨᠣᠨ ᠮᠥᠷᠡᠨ ᠦ ᠲᠡᠷᠢᠭᠦᠨ ᠡ ᠪᠤᠷᠬᠠᠨ ᠬᠠᠯᠳᠤᠨ ᠳᠤ ᠨᠤᠲᠤᠭᠯᠠᠨ ᠲᠥᠷᠥᠭᠰᠡᠨ ᠪᠠᠲᠤᠴᠠᠭᠠᠨ ᠠᠵᠤᠭᠤ ᠃\n\nᠪᠠᠲᠤᠴᠠᠭᠠᠨ ᠤ ᠬᠥᠪᠡᠭᠦᠨ ᠲᠠᠮᠠᠴᠠ ᠂ ᠲᠠᠮᠠᠴᠠ ᠶᠢᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠬᠣᠷᠢᠴᠠᠷ ᠮᠡᠷᠭᠡᠨ ᠂ ᠬᠣᠷᠢᠴᠠᠷ ᠮᠡᠷᠭᠡᠨ ᠦ ᠬᠥᠪᠡᠭᠦᠨ ᠠᠭᠤᠵᠠᠮ ᠪᠣᠷᠣᠭᠤᠯ ᠃ ᠠᠭᠤᠵᠠᠮ ᠪᠣᠷᠣᠭᠤᠯ ᠤᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠰᠠᠯᠢ ᠬᠠᠴᠠᠭᠤ ᠃',
              contentZh: '《蒙古秘史》（第一卷全文节选）\n\n成吉思汗的根源，是上天降生的苍狼。他的妻子是白鹿。他们渡过腾吉思海而来。\n\n在斡难河源头的布尔罕合勒敦山驻扎下来，生下了一个儿子名叫巴塔赤罕。\n\n巴塔赤罕的儿子是塔马察，塔马察的儿子是豁里察儿蔑儿干，豁里察儿蔑儿干的儿子是阿兀札木孛罗兀勒，阿兀札木孛罗兀勒的儿子是撒里合察兀。\n\n撒里合察兀的儿子是也客你敦，也客你敦的儿子是撛锁赤，撛锁赤的儿子是合儿出。合儿出的儿子是孛儿只吉歹蔑儿干，孛儿只吉歹蔑儿干的妻子是蒙古勒真豁阿。\n\n成吉思汗的根源，是上天降生的苍狼。他的妻子是白鹿。他们渡过腾吉思海而来。\n\n在斡难河源头的布尔罕合勒敦山驻扎下来，生下了一个儿子名叫巴塔赤罕。\n\n巴塔赤罕的儿子是塔马察，塔马察的儿子是豁里察儿蔑儿干，豁里察儿蔑儿干的儿子是阿兀札木孛罗兀勒，阿兀札木孛罗兀勒的儿子是撒里合察兀。'
            },

            { 

              title: '青史演义', mongolianTitle: 'ᠬᠥᠬᠡ ᠰᠤᠳᠤᠷ', author: '尹湛纳希', 

              contentMn: 'ᠡᠷᠲᠡᠨ ᠦ ᠪᠠᠭᠠᠲᠤᠷᠤᠳ ᠤᠨ ᠴᠢᠳᠠᠯ ᠂ ᠤᠬᠠᠭᠠᠨᠲᠠᠨ ᠤ ᠡᠷᠳᠡᠮ ᠂ ᠲᠥᠷᠥ ᠶᠢᠨ ᠬᠠᠤᠯᠢ ᠂ ᠴᠡᠷᠢᠭ ᠦᠨ ᠠᠷᠭ᠎ᠠ ᠪᠦᠬᠦᠨ ᠢ ᠡᠨᠡᠬᠦ ᠰᠤᠳᠤᠷ ᠲᠤ ᠲᠡᠮᠳᠡᠭᠯᠡᠪᠡ ᠃\n\nᠮᠣᠩᠭᠣᠯ ᠦᠨᠳᠦᠰᠦᠲᠡᠨ ᠦ ᠮᠠᠨᠳᠤᠯᠤᠭᠰᠠᠨ ᠲᠡᠦᠬᠡ ᠂ ᠴᠢᠩᠭᠢᠰ ᠬᠠᠭᠠᠨ ᠤ ᠪᠠᠶᠢᠭᠤᠯᠤᠭᠰᠠᠨ ᠭᠠᠪᠢᠶ᠎ᠠ ᠶᠢ ᠬᠣᠶᠢᠴᠢ ᠦᠶ᠎ᠡ ᠳᠡᠭᠡᠨ ᠤᠯᠠᠮᠵᠢᠯᠠᠬᠤ ᠶᠢᠨ ᠲᠤᠯᠠᠳᠠ ᠂ ᠪᠢᠴᠢᠭᠴᠢ ᠪᠢ ᠪᠡᠶ᠎ᠡ ᠰᠢᠮᠳᠠᠨ ᠵᠢᠳᠬᠦᠵᠦ ᠡᠨᠡ ᠨᠣᠮ ᠢ ᠪᠦᠲᠦᠭᠡᠪᠡ ᠃',

              contentZh: '《青史演义》（序言节选）\n\n古代英雄的能力、智者的才华、国家的法律、军事的策略，全都记录在这部史书之中。\n\n为了将蒙古民族崛起的历史、成吉思汗建立的功业传给后代，笔者我努力钻研，创作了这本书。'

            },

            { 

              title: '一层楼', mongolianTitle: 'ᠨᠢᠭᠡᠨ ᠳᠠᠪᠬᠤᠷ ᠠᠰᠠᠷ', author: '尹湛纳希', 

              contentMn: 'ᠬᠠᠪᠤᠷ ᠤᠨ ᠤᠯᠠᠷᠢᠯ ᠢᠷᠡᠵᠦ ᠂ ᠴᠡᠴᠡᠭ ᠨᠠᠪᠴᠢ ᠳᠡᠯᠭᠡᠷᠡᠬᠦ ᠴᠠᠭ ᠲᠤ ᠂ ᠨᠢᠭᠡᠨ ᠳᠠᠪᠬᠤᠷ ᠠᠰᠠᠷ ᠲᠤ ᠰᠠᠭᠤᠭᠴᠢ ᠵᠠᠯᠠᠭᠤ ᠬᠥᠪᠡᠭᠦᠨ ᠂ ᠬᠣᠯᠠ ᠶᠢᠨ ᠤᠭᠤᠯᠠ ᠤᠰᠤ ᠶᠢ ᠰᠢᠷᠲᠡᠨ ᠂ ᠰᠡᠳᠬᠢᠯ ᠳᠡᠭᠡᠨ ᠭᠤᠨᠢᠬᠷᠠᠯ ᠲᠥᠷᠥᠨ᠎ᠡ ᠃',

              contentZh: '《一层楼》（节选）\n\n春天的季节到来，花叶繁盛的时候，坐在在一层楼阁里的年轻公子，凝视着远处的山水，心中生出忧伤。'

            },

            {

              title: '格斯尔', mongolianTitle: 'ᠭᠡᠰᠡᠷ', author: '蒙古族民间史诗', 

              contentMn: 'ᠠᠷᠪᠠᠨ ᠵᠦᠭ ᠦᠨ ᠡᠵᠡᠨ ᠂ ᠠᠪᠤᠷᠠᠭᠴᠢ ᠭᠡᠰᠡᠷ ᠬᠠᠭᠠᠨ ᠂ ᠬᠠᠷ᠎ᠠ ᠮᠠᠩᠭᠤᠰ ᠢ ᠳᠠᠷᠤᠬᠤ ᠪᠠᠷ ᠮᠣᠷᠢᠯᠠᠪᠠ ᠃\n\nᠲᠡᠭᠦᠨ ᠦ ᠪᠠᠭᠠᠲᠤᠷ ᠰᠦᠷ ᠬᠦᠴᠦ ᠡᠴᠡ ᠂ ᠭᠠᠵᠠᠷ ᠳᠡᠯᠡᠬᠡᠢ ᠳᠣᠷᠭᠢᠵᠤ ᠂ ᠲᠩᠷᠢ ᠣᠭᠲᠣᠷᠭᠤᠢ ᠴᠠᠬᠢᠯᠭᠠᠨ ᠴᠠᠬᠢᠯᠠᠨ᠎ᠠ ᠃',

              contentZh: '《格斯尔》（节选）\n\n十方之主、救世主格斯尔大汗，为了降伏黑莽古斯而降临。\n\n由于他那英雄的威威神力，大地为之震动，天空雷电交加。'

            },

            {

              title: '成吉思汗的两匹骏马', mongolianTitle: 'ᠴᠢᠩᠭᠢᠰ ᠬᠠᠭᠠᠨ ᠤ ᠬᠣᠶᠠᠷ ᠵᠠᠭᠠᠯ ᠮᠣᠷᠢ', author: '民间叙事诗', 

              contentMn: 'ᠴᠢᠩᠭᠢᠰ ᠬᠠᠭᠠᠨ ᠤ ᠬᠣᠶᠠᠷ ᠵᠠᠭᠠᠯ ᠮᠣᠷᠢ ᠂ ᠬᠣᠯᠠ ᠶᠢᠨ ᠠᠶᠠᠨ ᠳᠤ ᠶᠠᠪᠤᠬᠤ ᠳᠠᠭᠠᠨ ᠂ ᠲᠥᠷᠥᠭᠰᠡᠨ ᠨᠤᠲᠤᠭ ᠢᠶᠠᠨ ᠰᠠᠨᠠᠭᠠᠯᠵᠠᠵᠤ ᠂ ᠨᠢᠯᠤᠮᠤᠰᠤ ᠤᠨᠠᠭᠠᠨ ᠵᠣᠭᠰᠣᠨ᠎ᠠ ᠃\n\nᠠᠯᠲᠠᠨ ᠠᠮᠠᠭᠠᠢ ᠬᠠᠵᠠᠭᠠᠷ ᠢᠶᠠᠨ ᠲᠠᠰᠤ ᠲᠠᠲᠠᠵᠤ ᠂ ᠠᠭᠤᠳᠠᠮ ᠲᠠᠯ᠎ᠠ ᠷᠤᠭᠠᠨ ᠲᠡᠮᠡᠴᠡᠨ ᠭᠦᠢᠪᠡ ᠃',

              contentZh: '《成吉思汗的两匹骏马》（节选）\n\n成吉思汗的两匹骏马，在远行征途之中，思念起自己出生的故乡，流着眼泪站立着。\n\n它们挣断了金色的马衔和马缰，朝着辽阔的草原奋力奔去。'

            },

            {

              title: '孤儿传', mongolianTitle: 'ᠥᠨᠴᠦᠴᠢᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠦ ᠲᠤᠭᠤᠵᠢ', author: '民间叙事诗', 

              contentMn: 'ᠡᠴᠢᠭᠡ ᠡᠬᠡ ᠡᠴᠡ ᠥᠨᠴᠦᠴᠢᠷᠡᠭᠰᠡᠨ ᠬᠥᠪᠡᠭᠦᠨ ᠂ ᠠᠶᠢᠯ ᠤᠨ ᠡᠭᠦᠳᠡ ᠰᠠᠬᠢᠵᠤ ᠂ ᠠᠳᠤᠭᠤ ᠮᠠᠯ ᠬᠠᠷᠠᠭᠤᠯᠠᠨ ᠠᠮᠢᠳᠤᠷᠠᠨ᠎ᠠ ᠃\n\nᠲᠡᠷᠡ ᠪᠡᠷ ᠥᠪᠡᠷ ᠦᠨ ᠬᠢᠴᠢᠶᠡᠯ ᠵᠢᠳᠬᠦᠯ ᠢᠶᠡᠷ ᠂ ᠡᠷᠳᠡᠮ ᠤᠬᠠᠭᠠᠨ ᠰᠤᠷᠴᠤ ᠂ ᠰᠠᠶᠢᠨ ᠰᠠᠶᠢᠬᠠᠨ ᠠᠮᠢᠳᠤᠷᠠᠯ ᠢ ᠴᠣᠭᠴᠠᠯᠠᠪᠠ ᠃',

              contentZh: '《孤儿传》（节选）\n\n失去父母成为孤儿的男孩，在别人家看门，照看牛羊牲畜为生。\n\n他通过自己的努力奋斗，学习知识本领，最终创造了美好的生活。'

            }

          ];

        },

        

        // 统一的API请求方法

        async apiRequest(url, options = {}) {

          const defaultOptions = {

            headers: this.getHeaders(),

            ...options

          };

          

          try {

            const response = await fetch(`${this.apiBaseUrl}${url}`, defaultOptions);

            

            // 检查HTTP状态码

            if (!response.ok) {

              if (response.status === 401) {

                // Token过期或无效，清除登录状态

                this.logout();

                throw new Error('登录已过期，请重新登录');

              } else if (response.status === 403) {

                throw new Error('没有权限访问此资源');

              } else if (response.status >= 500) {

                throw new Error('服务器错误，请稍后重试');

              } else {

                throw new Error(`请求失败: ${response.status} ${response.statusText}`);

              }

            }

            

            // 解析响应

            const contentType = response.headers.get('content-type');

            if (contentType && contentType.includes('application/json')) {

              return await response.json();

            } else {

              return await response.text();

            }

          } catch (error) {

            // 网络错误

            if (error.name === 'TypeError' && error.message.includes('fetch')) {

              throw new Error('网络连接失败，请检查后端服务是否启动');

            }

            throw error;

          }

        },

        // 检查后端连接

        async checkConnection() {

          try {

            const response = await fetch(`${this.apiBaseUrl}/auth/validate`, {

              method: 'GET',

              headers: this.getHeaders()

            });

            return response.ok;

          } catch (error) {

            console.warn('后端连接检查失败:', error);

            return false;

          }

        }

      },

      watch: {
        sysLang(newVal) {
          document.title = this.t('title');
        }
      },

      mounted() {

        document.title = this.t('title');

        // 绑定全局点击事件处理词条高亮点击

        document.addEventListener('click', this.handleGlobalClick);

        

        // 检查本地存储的用户信息

        this.loadUserInfo();

        this.loadLevels();

        this.initCultureData();

        if (this.userInfo) {

          this.loadProgress();

        }

        

        // 检查后端连接（可选，用于调试）
        this.checkConnection().then(connected => {
          if (!connected) {
            console.warn('后端服务可能未启动，请确保后端运行在 http://localhost:8080');
          }
        });
      }
    }).mount('#app');

  
