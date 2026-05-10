# Define the content of the ARCHITECTURE.md

architecture_content = """# 语镜 (LinguaLens) —— 系统架构设计文档 (ARCHITECTURE)

## 1. 技术栈选择及原因 (Tech Stack)

本项目采用 **“云端微服务 + 移动端 WebView 容器”** 的混合架构，旨在平衡开发效率与应用性能。

| 技术层级                      | 选型                              | 选择原因                                                                |
| :---------------------------- | :-------------------------------- | :---------------------------------------------------------------------- |
| **逻辑中枢 (Backend)**  | **扣子 (Coze.cn)**          | 零代码构建复杂 AI 工作流，支持多模态 API 编排，大幅降低初学者开发门槛。 |
| **视觉模型 (Vision)**   | **豆包-Vision**             | 对生活物品识别精准，支持图文理解，适合识别用户拍摄的各种场景。          |
| **重绘引擎 (AIGC)**     | **通义万相 / 字节自研插件** | 支持高质量 Image-to-Image 生成，风格可控性强，适配绘本和艺术风。        |
| **语音合成 (TTS)**      | **字节 TTS 插件**           | 提供多语种、多音色（童音/磁性男音），支持语速调节。                     |
| **前端外壳 (Frontend)** | **vivo 快应用 (Quick App)** | vivo 官方推荐生态，免安装、性能接近原生，支持调用手机摄像头权限。       |
| **渲染容器 (Bridge)**   | **WebView组件**             | 允许直接加载 Coze 的 H5 页面，实现一套代码多端运行，缩短开发周期。      |

---

## 2. 项目目录结构 (Directory Structure)

项目遵循 vivo 快应用标准目录规范：


ARCHITECTURE.md

```text
LinguaLens/
├── src/
│   ├── assets/           # 静态资源（图标、背景、预设图片）
│   ├── common/           # 公共工具类、通用 CSS 样式
│   ├── pages/            # 应用页面
│   │   └── index/        # 主交互页面
│   │       ├── index.ux  # 页面布局（含 WebView 及权限申请逻辑）
│   │       └── style.css # 页面局部样式
│   ├── app.ux            # 应用全局配置文件（生命周期监控）
│   └── manifest.json     # 核心配置文件（应用包名、权限、图标、路由声明）
├── ARCHITECTURE.md       # 本文档
├── PRD.md                # 需求文档
└── README.md             # 项目启动说明
```





## 3. 核心模块说明 (Core Modules)

### 3.1 影像采集层 (Image Capture)

负责调用 vivo 原生摄像头。通过快应用接口 `@system.media.takePhoto` 获取图片，并转化为 Base64 字符串或上传至临时云存储，为 AI 识别提供原始输入。

### 3.2 逻辑路由层 (Logic Router)

这是 Coze 工作流的核心。根据前端传入的 `mode` 参数进行分支判断：

* **分支 A (Kids):** 注入“幼儿园外教”Prompt。
* **分支 B (Youth):** 注入“职场吐槽搭子”Prompt。

### 3.3 创意生成层 (AIGC Generator)

由三个并行/串行任务组成：

1. **重绘任务：** 将原图 + 风格 Prompt 发送给绘图模型。
2. **文本任务：** 根据识别结果编写双语对白。
3. **语音任务：** 将文本转换为 `.mp3` 链接。

### 3.4 渲染与反馈层 (Render & Feedback)

前端接收到 JSON 响应后，利用快应用动画组件实现图片渐变展示，并自动播放音频流，完成交互闭环。

---

## 4. 数据模型设计 (Data Model)

### 4.1 API 请求模型 (Request)

{
  "image_input": "string",  // 用户上传的图片URL或Base64
  "user_profile": {
    "mode": "string",       // "kids" 或 "youth"
    "language": "en"        // 预留日语扩展位
  }
}


4.2 AI 返回模型 (Response)

{
  "object_name": "Umbrella",
  "redraw_image_url": "[https://api.coze.cn/v1/image/](https://api.coze.cn/v1/image/)...", // 艺术图链接
  "learning_content": {
    "phonetic": "/ʌmˈbrelə/",
    "dialogue": "I can protect you from the rain!",
    "translation": "我可以为你遮风挡雨！"
  },
  "audio_clip": "[https://api.coze.cn/v1/audio/](https://api.coze.cn/v1/audio/)..."       // 语音链接
}



## 5. 代码规范建议 (Coding Standards)

1. **Prompt 模块化：** 严禁在代码中硬编码提示词。所有 Prompt 必须在 Coze 平台进行版本管理，并使用结构化指令（Role-Task-Constraint）。
2. **异步处理规范：** AI 生成过程较长（5-10s），快应用端必须在请求发起时开启 `loading` 状态，并在 `onDestory` 生命周期中销毁未完成的音频播放。
3. **资源瘦身：** 图片和语音资产应尽量存储在云端，减少快应用 `.rpk` 包的大小，确保秒开体验。
