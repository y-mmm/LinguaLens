# 语镜 (LinguaLens) —— 万物次元绘本机

## 🌟 项目简介

**语镜 (LinguaLens)** 是一款专为 vivo 手机生态打造的 **AIGC 视觉语言启蒙助手**。它巧妙地融合了"影像创作"与"语言学习"两大场景，旨在解决传统单词记忆枯燥、生活随手拍缺乏价值的痛点。

项目核心采用 **"一核双态"** 设计：

| 模式 | 目标用户 | 风格 | AI 人设 |
|------|---------|------|---------|
| 🧙 **魔法探险** | 3-8 岁儿童 | 3D 动画绘本风 | 温柔幼儿园外教 |
| 🕶️ **潮酷搭子** | 18-30 岁青年 | 赛博朋克/唯美漫风 | 毒舌职场搭子 |

## 🛠️ 技术栈

| 层级 | 选型 | 用途 |
|------|------|------|
| **逻辑中枢** | [扣子 (Coze.cn)](https://www.coze.cn/) | 零代码编排 AI 工作流 |
| **视觉识别** | 豆包·Vision | 多模态物体识别 |
| **重绘引擎** | 通义万相 / 字节图像插件 | Image-to-Image 风格化 |
| **语音合成** | 字节 TTS 插件 | 多语种多音色配音 |
| **前端外壳** | **vivo 快应用** | 原生级体验，免安装 |
| **渲染桥接** | WebView 组件 | 加载 Coze H5 页面 |

## 🚀 快速开始

完整的运行指南请参见 **[`SETUP_GUIDE.md`](SETUP_GUIDE.md)**，涵盖：

1. [环境准备](SETUP_GUIDE.md#1-环境准备) — Node.js + VS Code + vivo 手机
2. [安装依赖](SETUP_GUIDE.md#2-安装依赖) — `hap-toolkit` CLI + 项目依赖
3. [构建项目](SETUP_GUIDE.md#3-构建项目) — `hap build`
4. [真机运行](SETUP_GUIDE.md#4-真机运行vivo-手机) — 快应用调试器 / USB / 云真机
5. [对接 Coze AI](SETUP_GUIDE.md#5-对接-coze-ai-工作流) — 替换 API Token
6. [常见问题](SETUP_GUIDE.md#6-常见问题) — FAQ 排错

```bash
# 一行命令启动
npm install -g hap-toolkit && npm install && hap build
```

## 📂 项目结构

```
LinguaLens/
├── dist/                          # 构建产物 (.rpk 安装包)
├── src/
│   ├── assets/                    # 静态资源
│   ├── common/
│   │   ├── logo.png               # 应用图标（占位，需替换为 196x196 PNG）
│   │   └── styles.css             # 全局公共样式
│   ├── pages/index/
│   │   ├── index.ux               # 核心主页（模板 + 脚本）
│   │   └── style.css              # 页面样式
│   ├── app.ux                     # 全局应用配置
│   └── manifest.json              # 快应用核心配置
├── SETUP_GUIDE.md                 # 🆕 详细运行指南（本文）
├── ARCHITECTURE.md                # 架构设计文档
├── PRD.md                         # 产品需求文档
└── README.md                      # 本文件
```

## 📋 核心功能

| 功能 | 实现 |
|------|------|
| 📸 智能拍照识别 | `@system.media.takePhoto` 调用 vivo 原生相机 |
| 🎨 AIGC 风格重绘 | Coze 工作流集成（预留 API 接口） |
| 🎙️ 拟人化双语配音 | 英文台词 + 中文翻译 + TTS 播放 |
| 📖 情境单词卡 | 单词 / 音标 / 释义 / 3 条例句 |
| 🖼️ 一键设为锁屏 | `@system.wallpaper` 系统壁纸接口 |
| 💾 保存图鉴 | 自动保存拍立得风格卡片至相册 |

## 📄 相关文档

- [`PRD.md`](PRD.md) — 产品需求文档（功能列表、用户流程、UI/UX）
- [`ARCHITECTURE.md`](ARCHITECTURE.md) — 系统架构设计（数据模型、模块说明）
- [`SETUP_GUIDE.md`](SETUP_GUIDE.md) — 🆕 详细运行指南（环境搭建、真机调试、Coze 对接）

## 📝 许可

MIT License © 2025 LinguaLens Team
