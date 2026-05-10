(function(){
    
    var createPageHandler = function() {
      return /******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\\Users\\adam\\LinguaLens&cacheDirectory&plugins[]=C:\\Users\\adam\\AppData\\Roaming\\npm\\node_modules\\hap-toolkit\\node_modules\\@hap-toolkit\\dsl-xvm\\lib\\loaders\\babel-plugin-jsx.js&comments=false&configFile=C:\\Users\\adam\\AppData\\Roaming\\npm\\node_modules\\hap-toolkit\\node_modules\\@hap-toolkit\\packager\\babel.config.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/pages/index/index.ux?uxType=page":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\Users\adam\LinguaLens&cacheDirectory&plugins[]=C:\Users\adam\AppData\Roaming\npm\node_modules\hap-toolkit\node_modules\@hap-toolkit\dsl-xvm\lib\loaders\babel-plugin-jsx.js&comments=false&configFile=C:\Users\adam\AppData\Roaming\npm\node_modules\hap-toolkit\node_modules\@hap-toolkit\packager\babel.config.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/pages/index/index.ux?uxType=page ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = function __scriptModule__ (module, exports, $app_require$){"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _system = _interopRequireDefault($app_require$("@app-module/system.media"));
var _system2 = _interopRequireDefault($app_require$("@app-module/system.vibrator"));
var _system3 = _interopRequireDefault($app_require$("@app-module/system.file"));
var _system4 = _interopRequireDefault($app_require$("@app-module/system.wallpaper"));
var _system5 = _interopRequireDefault($app_require$("@app-module/system.audio"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
var _default = exports.default = {
  private: {
    screenState: 'camera',
    currentMode: 'kids',
    progressPercent: 0,
    loadingStepText: '正在识别画面中的物体...',
    loadingStepIndex: 0,
    loadingSteps: ['正在识别画面中的物体...', 'AI 精灵正在施展风格魔法...', '正在编织双语故事...', '即将完成，请准备好你的耳朵！'],
    loadingTimer: null,
    progressTimer: null,
    isPlaying: false,
    audioPlayer: null,
    currentPhotoPath: '',
    resultData: {
      objectName: '',
      redrawImageUrl: '',
      dialogue: '',
      translation: '',
      learningContent: {
        word: '',
        phonetic: '',
        wordTranslation: '',
        sentences: []
      },
      audioClip: ''
    }
  },
  switchMode(mode) {
    this.currentMode = mode;
    _system2.default.vibrate({
      mode: 'short'
    });
    console.log(`[LinguaLens] 模式切换到: ${mode === 'kids' ? '魔法探险' : '潮酷搭子'}`);
  },
  takePhoto() {
    const self = this;
    _system2.default.vibrate({
      mode: 'medium'
    });
    _system.default.takePhoto({
      success(data) {
        console.log('[LinguaLens] 拍照成功');
        self.currentPhotoPath = data.uri;
        self.startAIMagic();
      },
      fail(data, code) {
        console.error(`[LinguaLens] 拍照失败: code=${code}, msg=${data}`);
        self.startAIMagic();
      }
    });
  },
  startAIMagic() {
    this.screenState = 'loading';
    this.progressPercent = 0;
    this.loadingStepIndex = 0;
    this.loadingStepText = this.loadingSteps[0];
    this.progressTimer = setInterval(() => {
      let newProgress = this.progressPercent + Math.random() * 8;
      if (newProgress >= 100) {
        newProgress = 100;
        this.clearLoadingTimers();
        this.showResult();
      }
      this.progressPercent = Math.min(newProgress, 100);
    }, 400);
    this.loadingTimer = setInterval(() => {
      this.loadingStepIndex++;
      if (this.loadingStepIndex < this.loadingSteps.length) {
        this.loadingStepText = this.loadingSteps[this.loadingStepIndex];
      }
    }, 2000);
  },
  showResult() {
    if (!this.resultData.objectName) {
      const demoData = this.currentMode === 'kids' ? this.getKidsDemoData() : this.getYouthDemoData();
      this.resultData = demoData;
    }
    this.screenState = 'result';
    _system2.default.vibrate({
      mode: 'long'
    });
  },
  clearLoadingTimers() {
    if (this.progressTimer) {
      clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
    if (this.loadingTimer) {
      clearInterval(this.loadingTimer);
      this.loadingTimer = null;
    }
  },
  playAudio() {
    if (this.isPlaying) {
      if (this.audioPlayer) {
        this.audioPlayer.stop();
      }
      this.isPlaying = false;
      return;
    }
    if (!this.resultData.audioClip) {
      console.warn('[LinguaLens] 无可用音频');
      return;
    }
    const self = this;
    this.audioPlayer = _system5.default.createPlayer({
      src: this.resultData.audioClip,
      autoplay: true,
      onended() {
        self.isPlaying = false;
      }
    });
    this.isPlaying = true;
  },
  saveToGallery() {
    const self = this;
    _system2.default.vibrate({
      mode: 'short'
    });
    _system3.default.save({
      uri: this.resultData.redrawImageUrl,
      success() {
        console.log('[LinguaLens] 图片已保存到相册');
      },
      fail(data, code) {
        console.error(`[LinguaLens] 保存失败: code=${code}`);
      }
    });
  },
  setWallpaper() {
    _system2.default.vibrate({
      mode: 'medium'
    });
    _system4.default.set({
      uri: this.resultData.redrawImageUrl,
      success() {
        console.log('[LinguaLens] 锁屏壁纸设置成功');
      },
      fail(data, code) {
        console.error(`[LinguaLens] 壁纸设置失败: code=${code}`);
      }
    });
  },
  resetToCamera() {
    this.screenState = 'camera';
    this.resultData = {
      objectName: '',
      redrawImageUrl: '',
      dialogue: '',
      translation: '',
      learningContent: {
        word: '',
        phonetic: '',
        wordTranslation: '',
        sentences: []
      },
      audioClip: ''
    };
    this.isPlaying = false;
    this.progressPercent = 0;
    this.currentPhotoPath = '';
  },
  getKidsDemoData() {
    return {
      objectName: 'Little Bear 🐻',
      redrawImageUrl: '',
      dialogue: 'Hello! I am your fluffy little bear! Will you be my friend?',
      translation: '你好呀！我是你的毛茸茸小熊！我们做朋友好吗？',
      learningContent: {
        word: 'Bear',
        phonetic: '/ber/',
        wordTranslation: '熊',
        sentences: [{
          en: 'The bear is soft and warm.',
          cn: '这只熊又软又温暖。'
        }, {
          en: 'I love my teddy bear.',
          cn: '我爱我的泰迪熊。'
        }, {
          en: 'The bear lives in the forest.',
          cn: '熊住在森林里。'
        }]
      },
      audioClip: ''
    };
  },
  getYouthDemoData() {
    return {
      objectName: 'Sneakers 👟',
      redrawImageUrl: '',
      dialogue: 'Yo! These kicks are fire! Ready to conquer the streets?',
      translation: '哟！这双鞋也太酷了吧！准备好征服街头了吗？',
      learningContent: {
        word: 'Sneakers',
        phonetic: '/ˈsniːkərz/',
        wordTranslation: '运动鞋',
        sentences: [{
          en: 'I got new sneakers for the game.',
          cn: '我买了双新运动鞋打球。'
        }, {
          en: 'These sneakers are really comfortable.',
          cn: '这双运动鞋超级舒服。'
        }, {
          en: 'White sneakers go with everything.',
          cn: '白色运动鞋百搭。'
        }]
      },
      audioClip: ''
    };
  },
  onDestroy() {
    this.clearLoadingTimers();
    if (this.audioPlayer) {
      this.audioPlayer.stop();
      this.audioPlayer = null;
    }
    console.log('[LinguaLens] 页面已销毁，资源已清理');
  }
};
const moduleOwn = exports.default || module.exports;
const accessors = ['public', 'protected', 'private'];
if (moduleOwn.data && accessors.some(function (acc) {
  return moduleOwn[acc];
})) {
  throw new Error('页面VM对象中的属性data不可与"' + accessors.join(',') + '"同时存在，请使用private替换data名称');
} else if (!moduleOwn.data) {
  moduleOwn.data = {};
  moduleOwn._descriptor = {};
  accessors.forEach(function (acc) {
    const accType = typeof moduleOwn[acc];
    if (accType === 'object') {
      moduleOwn.data = Object.assign(moduleOwn.data, moduleOwn[acc]);
      for (const name in moduleOwn[acc]) {
        moduleOwn._descriptor[name] = {
          access: acc
        };
      }
    } else if (accType === 'function') {
      console.warn('页面VM对象中的属性' + acc + '的值不能是函数，请使用对象');
    }
  });
}}

/***/ }),

/***/ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/pages/index/index.ux?uxType=page":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/pages/index/index.ux?uxType=page ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  ".page-container": {
    "width": "100%",
    "height": "100%",
    "display": "flex",
    "flexDirection": "column",
    "position": "relative",
    "overflow": "hidden"
  },
  ".mode-selector": {
    "display": "flex",
    "flexDirection": "row",
    "alignItems": "center",
    "justifyContent": "center",
    "marginTop": "48px",
    "marginLeft": "32px",
    "marginRight": "32px",
    "paddingTop": "8px",
    "paddingRight": "8px",
    "paddingBottom": "8px",
    "paddingLeft": "8px",
    "height": "96px",
    "position": "relative",
    "zIndex": 10
  },
  ".mode-tab": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "justifyContent": "center",
    "height": "100%",
    "borderRadius": "20px"
  },
  ".mode-tab-kids-active": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#6C63FF 35%\",\"#48C6EF 25%\"]}]}",
    "backgroundColor": "rgba(108,99,255,0.35)"
  },
  ".mode-tab-youth-active": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#FF6B9D 35%\",\"#FFB347 25%\"]}]}",
    "backgroundColor": "rgba(255,107,157,0.35)"
  },
  ".mode-icon": {
    "fontSize": "36px"
  },
  ".mode-label": {
    "fontSize": "24px",
    "fontWeight": "600",
    "color": "#FFFFFF",
    "marginTop": "4px"
  },
  ".mode-sub-label": {
    "fontSize": "18px",
    "color": "rgba(255,255,255,0.5)"
  },
  ".mode-divider": {
    "width": "1px",
    "height": "48px",
    "backgroundColor": "rgba(255,255,255,0.25)",
    "marginLeft": "8px",
    "marginRight": "8px"
  },
  ".content-area": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "justifyContent": "center",
    "paddingLeft": "32px",
    "paddingRight": "32px",
    "paddingTop": "24px",
    "paddingBottom": "24px",
    "position": "relative"
  },
  ".camera-area": {
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "justifyContent": "center",
    "width": "100%",
    "flex": 1
  },
  ".camera-preview": {
    "width": "100%",
    "height": "520px",
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "justifyContent": "center",
    "position": "relative",
    "overflow": "hidden"
  },
  ".preview-placeholder": {
    "width": "160px",
    "height": "160px",
    "borderRadius": "40px",
    "opacity": 0.6
  },
  ".camera-hint": {
    "position": "absolute",
    "bottom": "32px",
    "left": "0px",
    "right": "0px",
    "textAlign": "center"
  },
  ".hint-text": {
    "fontSize": "24px",
    "color": "rgba(255,255,255,0.75)"
  },
  ".shutter-wrapper": {
    "marginTop": "40px",
    "marginBottom": "48px"
  },
  ".shutter-ring": {
    "width": "96px",
    "height": "96px",
    "borderRadius": "50%",
    "backgroundColor": "rgba(255,255,255,0.12)",
    "borderTopWidth": "3px",
    "borderRightWidth": "3px",
    "borderBottomWidth": "3px",
    "borderLeftWidth": "3px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.25)",
    "borderRightColor": "rgba(255,255,255,0.25)",
    "borderBottomColor": "rgba(255,255,255,0.25)",
    "borderLeftColor": "rgba(255,255,255,0.25)",
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center"
  },
  ".shutter-inner": {
    "width": "72px",
    "height": "72px",
    "borderRadius": "50%",
    "display": "flex",
    "alignItems": "center",
    "justifyContent": "center"
  },
  ".shutter-btn-kids": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#6C63FF 0%\",\"#48C6EF 100%\"]}]}"
  },
  ".shutter-btn-youth": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#FF6B9D 0%\",\"#FFB347 100%\"]}]}"
  },
  ".shutter-icon": {
    "fontSize": "32px"
  },
  ".loading-area": {
    "flex": 1,
    "width": "100%"
  },
  ".loading-spinner": {
    "width": "80px",
    "height": "80px",
    "borderRadius": "50%",
    "borderTopWidth": "6px",
    "borderRightWidth": "6px",
    "borderBottomWidth": "6px",
    "borderLeftWidth": "6px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.1)",
    "borderRightColor": "rgba(255,255,255,0.1)",
    "borderBottomColor": "rgba(255,255,255,0.1)",
    "borderLeftColor": "rgba(255,255,255,0.1)",
    "marginBottom": "32px"
  },
  ".spinner-kids": {
    "borderTopColor": "#6C63FF"
  },
  ".spinner-youth": {
    "borderTopColor": "#FF6B9D"
  },
  ".loading-title": {
    "fontSize": "32px",
    "fontWeight": "700",
    "color": "#FFFFFF",
    "marginBottom": "12px"
  },
  ".loading-subtitle": {
    "fontSize": "22px",
    "color": "rgba(255,255,255,0.75)",
    "marginBottom": "40px"
  },
  ".loading-progress-bar": {
    "width": "600px",
    "height": "12px",
    "borderRadius": "12px",
    "overflow": "hidden"
  },
  ".progress-fill": {
    "height": "100%",
    "borderRadius": "12px"
  },
  ".fill-kids": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#6C63FF 0%\",\"#48C6EF 100%\"]}]}"
  },
  ".fill-youth": {
    "background": "{\"values\":[{\"type\":\"linearGradient\",\"directions\":[\"135deg\"],\"values\":[\"#FF6B9D 0%\",\"#FFB347 100%\"]}]}"
  },
  ".loading-step": {
    "fontSize": "20px",
    "color": "rgba(255,255,255,0.5)",
    "marginTop": "24px"
  },
  ".result-area": {
    "flex": 1,
    "width": "100%",
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "overflow": "hidden",
    "paddingBottom": "32px"
  },
  ".artwork-container": {
    "width": "100%",
    "height": "480px",
    "position": "relative",
    "overflow": "hidden",
    "marginBottom": "24px"
  },
  ".artwork-image": {
    "width": "100%",
    "height": "100%"
  },
  ".badge": {
    "position": "absolute",
    "top": "16px",
    "right": "16px",
    "paddingTop": "8px",
    "paddingBottom": "8px",
    "paddingLeft": "20px",
    "paddingRight": "20px",
    "borderRadius": "20px"
  },
  ".badge-kids": {
    "backgroundColor": "rgba(108,99,255,0.5)",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(108,99,255,0.3)",
    "borderRightColor": "rgba(108,99,255,0.3)",
    "borderBottomColor": "rgba(108,99,255,0.3)",
    "borderLeftColor": "rgba(108,99,255,0.3)"
  },
  ".badge-youth": {
    "backgroundColor": "rgba(255,107,157,0.5)",
    "borderTopWidth": "1px",
    "borderRightWidth": "1px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "1px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,107,157,0.3)",
    "borderRightColor": "rgba(255,107,157,0.3)",
    "borderBottomColor": "rgba(255,107,157,0.3)",
    "borderLeftColor": "rgba(255,107,157,0.3)"
  },
  ".badge-text": {
    "fontSize": "20px",
    "color": "#FFFFFF",
    "fontWeight": "500"
  },
  ".dialogue-bubble": {
    "width": "100%",
    "paddingTop": "24px",
    "paddingRight": "24px",
    "paddingBottom": "24px",
    "paddingLeft": "24px",
    "marginBottom": "24px"
  },
  ".dialogue-object": {
    "fontSize": "28px",
    "fontWeight": "700",
    "color": "#FFFFFF",
    "marginBottom": "12px"
  },
  ".dialogue-text": {
    "fontSize": "28px",
    "color": "#FFFFFF",
    "lineHeight": "44px",
    "fontStyle": "italic",
    "marginBottom": "8px"
  },
  ".dialogue-translation": {
    "fontSize": "24px",
    "color": "rgba(255,255,255,0.75)",
    "lineHeight": "38px",
    "marginBottom": "20px",
    "borderTopWidth": "1px",
    "borderRightWidth": "0px",
    "borderBottomWidth": "0px",
    "borderLeftWidth": "0px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.25)",
    "borderRightColor": "rgba(255,255,255,0.25)",
    "borderBottomColor": "rgba(255,255,255,0.25)",
    "borderLeftColor": "rgba(255,255,255,0.25)",
    "paddingTop": "12px"
  },
  ".audio-btn": {
    "display": "flex",
    "flexDirection": "row",
    "alignItems": "center",
    "justifyContent": "center",
    "paddingTop": "16px",
    "paddingBottom": "16px",
    "paddingLeft": "32px",
    "paddingRight": "32px",
    "borderRadius": "40px"
  },
  ".audio-icon": {
    "fontSize": "28px",
    "marginRight": "12px"
  },
  ".audio-label": {
    "fontSize": "24px",
    "color": "#FFFFFF"
  },
  ".word-card": {
    "width": "100%",
    "paddingTop": "28px",
    "paddingRight": "28px",
    "paddingBottom": "28px",
    "paddingLeft": "28px",
    "marginBottom": "24px"
  },
  ".word-header": {
    "marginBottom": "20px",
    "borderTopWidth": "0px",
    "borderRightWidth": "0px",
    "borderBottomWidth": "1px",
    "borderLeftWidth": "0px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.25)",
    "borderRightColor": "rgba(255,255,255,0.25)",
    "borderBottomColor": "rgba(255,255,255,0.25)",
    "borderLeftColor": "rgba(255,255,255,0.25)",
    "paddingBottom": "16px"
  },
  ".word-title": {
    "fontSize": "26px",
    "fontWeight": "600",
    "color": "#FFFFFF"
  },
  ".word-body": {
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "marginBottom": "24px"
  },
  ".word-name": {
    "fontSize": "48px",
    "fontWeight": "800",
    "color": "#FFFFFF",
    "letterSpacing": "2px",
    "marginBottom": "8px"
  },
  ".word-phonetic": {
    "fontSize": "28px",
    "color": "rgba(255,255,255,0.75)",
    "marginBottom": "8px",
    "fontFamily": "Courier New, monospace"
  },
  ".word-translation": {
    "fontSize": "28px",
    "color": "rgba(255,255,255,0.75)"
  },
  ".word-sentences": {
    "display": "flex",
    "flexDirection": "column"
  },
  ".sentence-item": {
    "display": "flex",
    "flexDirection": "column",
    "paddingTop": "12px",
    "paddingBottom": "12px",
    "borderTopWidth": "1px",
    "borderRightWidth": "0px",
    "borderBottomWidth": "0px",
    "borderLeftWidth": "0px",
    "borderStyle": "solid",
    "borderTopColor": "rgba(255,255,255,0.25)",
    "borderRightColor": "rgba(255,255,255,0.25)",
    "borderBottomColor": "rgba(255,255,255,0.25)",
    "borderLeftColor": "rgba(255,255,255,0.25)"
  },
  ".sentence-en": {
    "fontSize": "24px",
    "color": "#FFFFFF",
    "marginBottom": "4px",
    "lineHeight": "36px"
  },
  ".sentence-cn": {
    "fontSize": "22px",
    "color": "rgba(255,255,255,0.5)"
  },
  ".action-bar": {
    "display": "flex",
    "flexDirection": "row",
    "justifyContent": "space-between",
    "width": "100%",
    "paddingTop": "8px"
  },
  ".action-btn": {
    "flex": 1,
    "display": "flex",
    "flexDirection": "column",
    "alignItems": "center",
    "justifyContent": "center",
    "paddingTop": "20px",
    "paddingBottom": "20px",
    "borderRadius": "20px",
    "marginLeft": "8px",
    "marginRight": "8px"
  }
}

/***/ }),

/***/ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/pages/index/index.ux?uxType=page&":
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/pages/index/index.ux?uxType=page& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module) => {

module.exports = {
  "type": "div",
  "attr": {},
  "classList": [
    "page-container",
    "gradient-bg"
  ],
  "children": [
    {
      "type": "div",
      "attr": {},
      "classList": [
        "mode-selector",
        "glass-card"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": function () {return ['mode-tab', this.currentMode==='kids'?'mode-tab-kids-active':'']},
          "events": {
            "click": function (evt) { return this.switchMode('kids',evt)}
          },
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "🧙"
              },
              "classList": [
                "mode-icon"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "魔法探险"
              },
              "classList": [
                "mode-label"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "儿童版"
              },
              "classList": [
                "mode-sub-label"
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "mode-divider"
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": function () {return ['mode-tab', this.currentMode==='youth'?'mode-tab-youth-active':'']},
          "events": {
            "click": function (evt) { return this.switchMode('youth',evt)}
          },
          "children": [
            {
              "type": "text",
              "attr": {
                "value": "🕶️"
              },
              "classList": [
                "mode-icon"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "潮酷搭子"
              },
              "classList": [
                "mode-label"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "青年版"
              },
              "classList": [
                "mode-sub-label"
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "div",
      "attr": {},
      "classList": [
        "content-area"
      ],
      "children": [
        {
          "type": "div",
          "attr": {},
          "classList": [
            "camera-area"
          ],
          "shown": function () {return this.screenState==='camera'},
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "camera-preview",
                "glass-card"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": "/common/logo.png"
                  },
                  "classList": [
                    "preview-placeholder"
                  ],
                  "events": {
                    "click": "takePhoto"
                  }
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "camera-hint"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.currentMode==='kids'?'拍一拍，万物开口说话！':'按下快门，开启你的次元之旅！'}
                      },
                      "classList": [
                        "hint-text"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "shutter-wrapper"
              ],
              "events": {
                "click": "takePhoto"
              },
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "shutter-ring"
                  ],
                  "children": [
                    {
                      "type": "div",
                      "attr": {},
                      "classList": function () {return ['shutter-inner', this.currentMode==='kids'?'shutter-btn-kids':'shutter-btn-youth']},
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": "📸"
                          },
                          "classList": [
                            "shutter-icon"
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "loading-area",
            "flex-center",
            "flex-col"
          ],
          "shown": function () {return this.screenState==='loading'},
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": function () {return ['loading-spinner', this.currentMode==='kids'?'spinner-kids':'spinner-youth']}
            },
            {
              "type": "text",
              "attr": {
                "value": "正在施展维度魔法..."
              },
              "classList": [
                "loading-title"
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": "AI 精灵正在认识你的世界"
              },
              "classList": [
                "loading-subtitle"
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "loading-progress-bar",
                "glass-card"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": function () {return ['progress-fill', this.currentMode==='kids'?'fill-kids':'fill-youth']},
                  "style": {
                    "width": function () {return '' + (this.progressPercent) + '%'}
                  }
                }
              ]
            },
            {
              "type": "text",
              "attr": {
                "value": function () {return this.loadingStepText}
              },
              "classList": [
                "loading-step"
              ]
            }
          ]
        },
        {
          "type": "div",
          "attr": {},
          "classList": [
            "result-area"
          ],
          "shown": function () {return this.screenState==='result'},
          "children": [
            {
              "type": "div",
              "attr": {},
              "classList": [
                "artwork-container",
                "glass-card"
              ],
              "children": [
                {
                  "type": "image",
                  "attr": {
                    "src": function () {return this.resultData.redrawImageUrl}
                  },
                  "classList": [
                    "artwork-image"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": function () {return ['badge', this.currentMode==='kids'?'badge-kids':'badge-youth']},
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.currentMode==='kids'?'✨ 魔法绘本':'🔥 潮酷次元'}
                      },
                      "classList": [
                        "badge-text"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "dialogue-bubble",
                "glass-card"
              ],
              "children": [
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.resultData.objectName}
                  },
                  "classList": [
                    "dialogue-object"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return '' + '"' + (this.resultData.dialogue) + '"'}
                  },
                  "classList": [
                    "dialogue-text"
                  ]
                },
                {
                  "type": "text",
                  "attr": {
                    "value": function () {return this.resultData.translation}
                  },
                  "classList": [
                    "dialogue-translation"
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "audio-btn",
                    "glass-card"
                  ],
                  "events": {
                    "click": "playAudio"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.isPlaying?'🔊':'🔈'}
                      },
                      "classList": [
                        "audio-icon"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.isPlaying?'播放中...':'点我听TA说话'}
                      },
                      "classList": [
                        "audio-label"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "word-card",
                "glass-card"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "word-header"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "📖 情境单词卡"
                      },
                      "classList": [
                        "word-title"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "word-body"
                  ],
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.resultData.learningContent.word}
                      },
                      "classList": [
                        "word-name"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.resultData.learningContent.phonetic}
                      },
                      "classList": [
                        "word-phonetic"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": function () {return this.resultData.learningContent.wordTranslation}
                      },
                      "classList": [
                        "word-translation"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "word-sentences"
                  ],
                  "children": [
                    {
                      "type": "div",
                      "attr": {},
                      "classList": [
                        "sentence-item"
                      ],
                      "repeat": function () {return this.resultData.learningContent.sentences},
                      "children": [
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.$item.en}
                          },
                          "classList": [
                            "sentence-en"
                          ]
                        },
                        {
                          "type": "text",
                          "attr": {
                            "value": function () {return this.$item.cn}
                          },
                          "classList": [
                            "sentence-cn"
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "type": "div",
              "attr": {},
              "classList": [
                "action-bar"
              ],
              "children": [
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "action-btn",
                    "glass-card"
                  ],
                  "events": {
                    "click": "saveToGallery"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "💾"
                      },
                      "classList": [
                        "action-icon"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": "保存图鉴"
                      },
                      "classList": [
                        "action-label"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "action-btn",
                    "glass-card"
                  ],
                  "events": {
                    "click": "setWallpaper"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "🖼️"
                      },
                      "classList": [
                        "action-icon"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": "设为锁屏"
                      },
                      "classList": [
                        "action-label"
                      ]
                    }
                  ]
                },
                {
                  "type": "div",
                  "attr": {},
                  "classList": [
                    "action-btn",
                    "glass-card"
                  ],
                  "events": {
                    "click": "resetToCamera"
                  },
                  "children": [
                    {
                      "type": "text",
                      "attr": {
                        "value": "🔄"
                      },
                      "classList": [
                        "action-icon"
                      ]
                    },
                    {
                      "type": "text",
                      "attr": {
                        "value": "再拍一张"
                      },
                      "classList": [
                        "action-label"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
/*!**********************************************!*\
  !*** ./src/pages/index/index.ux?uxType=page ***!
  \**********************************************/

var $app_script$ = __webpack_require__(/*! !../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\Users\adam\LinguaLens&cacheDirectory&plugins[]=C:\Users\adam\AppData\Roaming\npm\node_modules\hap-toolkit\node_modules\@hap-toolkit\dsl-xvm\lib\loaders\babel-plugin-jsx.js&comments=false&configFile=C:\Users\adam\AppData\Roaming\npm\node_modules\hap-toolkit\node_modules\@hap-toolkit\packager\babel.config.js!../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./index.ux?uxType=page */ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/script-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/packager/lib/loaders/module-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/babel-loader/lib/index.js?cwd=c:\\Users\\adam\\LinguaLens&cacheDirectory&plugins[]=C:\\Users\\adam\\AppData\\Roaming\\npm\\node_modules\\hap-toolkit\\node_modules\\@hap-toolkit\\dsl-xvm\\lib\\loaders\\babel-plugin-jsx.js&comments=false&configFile=C:\\Users\\adam\\AppData\\Roaming\\npm\\node_modules\\hap-toolkit\\node_modules\\@hap-toolkit\\packager\\babel.config.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/access-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=script!./src/pages/index/index.ux?uxType=page")
$app_define$('@app-component/index', [], function($app_require$, $app_exports$, $app_module$) {
     $app_script$($app_module$, $app_exports$, $app_require$)
        if ($app_exports$.__esModule && $app_exports$.default) {
          $app_module$.exports = $app_exports$.default
        }
    $app_module$.exports.template = __webpack_require__(/*! !../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./index.ux?uxType=page& */ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/template-loader.js!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=template!./src/pages/index/index.ux?uxType=page&")
    $app_module$.exports.style = __webpack_require__(/*! !../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../../../../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./index.ux?uxType=page */ "../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/style-loader.js?index=0&type=style!../AppData/Roaming/npm/node_modules/hap-toolkit/node_modules/@hap-toolkit/dsl-xvm/lib/loaders/fragment-loader.js?index=0&type=style!./src/pages/index/index.ux?uxType=page")
});
$app_bootstrap$('@app-component/index',{ packagerVersion: "2.0.8" });
})();

/******/ })()
;
    };
    if (typeof window === "undefined") {
      return createPageHandler();
    }
    else {
      window.createPageHandler = createPageHandler
    }
  })();