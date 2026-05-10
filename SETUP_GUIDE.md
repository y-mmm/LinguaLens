# 🚀 语镜 (LinguaLens) 运行指南

## 目录

- [1. 环境准备](#1-环境准备)
- [2. 安装依赖](#2-安装依赖)
- [3. 构建项目](#3-构建项目)
- [4. 真机运行（vivo 手机）](#4-真机运行vivo-手机)
- [5. 对接 Coze AI 工作流](#5-对接-coze-ai-工作流)
- [6. 常见问题](#6-常见问题)

---

## 1. 环境准备

### 1.1 安装 Node.js

访问 [https://nodejs.org](https://nodejs.org) 下载并安装 **Node.js 18+**（推荐 LTS 版本）。

安装完成后，在终端验证：

```bash
node --version   # 应输出 v18.x.x 或更高
npm --version    # 应输出 9.x.x 或更高
```

> 本项目已在 **Node.js v22.21.1 + npm 10.9.4** 环境下测试通过。

### 1.2 安装 VS Code（推荐）

下载 [VS Code](https://code.visualstudio.com/)，推荐安装以下插件：

| 插件名称 | 作用 |
|---------|------|
| **QuickApp** (vivo 官方) | 快应用语法高亮、代码补全 |
| **Vue Language Features** | `.ux` 文件基于 Vue 语法，提供更好的编辑体验 |

### 1.3 准备 vivo 手机

> 语镜是 **vivo 快应用**，必须运行在 vivo 手机上（或使用云真机）。

- **系统要求：** vivo 手机运行 OriginOS（大部分 2020 年后机型均支持）
- **开启开发者模式：** 设置 → 系统管理 → 关于手机 → 版本号（连续点击 7 次）
- **开启 USB 调试：** 设置 → 系统管理 → 开发者选项 → USB 调试

---

## 2. 安装依赖

### 2.1 安装快应用 CLI 工具

在终端执行（只需一次）：

```bash
npm install -g hap-toolkit
```

验证安装：

```bash
hap --version   # 应输出 2.0.8 或更高
```

### 2.2 安装项目本地依赖

在项目根目录（`c:/Users/adam/LinguaLens`）执行：

```bash
npm install
```

> ✅ 本项目已安装完成，上述步骤仅供参考。如果环境已就绪，可直接跳至第 3 节。

---

## 3. 构建项目

### 3.1 开发构建（含 Debug 签名）

```bash
hap build
```

构建产物位于：

```
dist/com.lingualens.app.debug.1.0.0.rpk
```

**构建过程说明：**
- `hap-toolkit` 会自动编译 `.ux` 文件、处理依赖、打包资源
- 内置 Debug 签名可用于真机调试
- 构建时长通常 1-3 秒

### 3.2 生产构建（用于上架）

```bash
hap build --disable-sign    # 不使用默认签名，后续用自己的签名文件
```

> 上架 vivo 应用商店需要使用企业签名，详见 [vivo 快应用官方文档](https://developer.vivo.com/quickapp)。

---

## 4. 真机运行（vivo 手机）

### 方式一：快应用调试器（推荐）

这是最常用的调试方式，无需数据线。

**步骤：**

1. **手机安装快应用调试器**
   - 打开 vivo 手机应用商店
   - 搜索 **"快应用调试器"** 并安装
   - 或访问 [https://developer.vivo.com/quickapp](https://developer.vivo.com/quickapp) 扫码下载

2. **启动调试服务**
   ```bash
   hap run
   ```
   终端会输出一个二维码和本地 IP 地址（如 `http://192.168.x.x:12306`）

3. **手机扫码**
   - 打开手机上已安装的 **快应用调试器**
   - 点击 **"扫码安装"**
   - 扫描终端中显示的二维码
   - 调试器会自动安装 `.rpk` 包并启动应用

4. **启用热更新（可选）**
   - 手机连接与电脑同一 WiFi
   - 调试器保持打开状态
   - 修改代码后重新执行 `hap build`
   - 调试器会自动推送更新

### 方式二：USB 数据线安装

1. 用 USB 数据线连接 vivo 手机到电脑
2. 确保已开启 **USB 调试**
3. 将构建好的 `.rpk` 文件复制到手机
4. 在手机上用文件管理器打开 `.rpk` 文件
5. 系统会自动识别并提示安装

### 方式三：云真机（无实体机时）

如果手头没有 vivo 实体机，可以使用 vivo 官方提供的 **云真机服务**：

1. 访问 [https://dev.vivo.com.cn](https://dev.vivo.com.cn)
2. 注册开发者账号
3. 在 **"云真机"** 页面选择一台 vivo 设备
4. 上传 `.rpk` 文件直接安装运行

---

## 5. 对接 Coze AI 工作流

目前应用使用 **模拟数据** 演示 UI（小熊 🐻 / 球鞋 👟）。如需对接真实 AI 工作流，按以下步骤操作：

### 5.1 在 Coze.cn 搭建工作流

1. 登录 [Coze.cn](https://www.coze.cn/)
2. 创建一个新的 **Bot** 或 **工作流**
3. 按以下顺序添加节点：

```
[输入节点] → [图片理解(豆包Vision)] → [提示词逻辑] → [图像生成(通义万相)] → [TTS语音合成] → [输出节点]
```

4. 提示词（Prompt）参考：

**儿童魔法模式 (kids)：**
```
你是一个幼儿园外教老师，用温柔可爱的语气。
将识别到的物体拟人化，用英文自我介绍。
提供 3 个简单例句，适合 3-8 岁儿童理解。
```

**青年潮酷模式 (youth)：**
```
你是一个毒舌又幽默的职场搭子，用潮酷的语气。
将识别到的物体拟人化，用地道英语口语吐槽或夸赞。
提供 3 个实用例句，适合 18-30 岁年轻人。
```

5. **获取 Workflow ID 和 API Token**
   - 发布工作流
   - 在 Coze 的 **API 管理** 页面获取 API Token
   - 获取工作流的 **workflow_id**

### 5.2 修改前端代码

打开 [`src/pages/index/index.ux`](src/pages/index/index.ux:251)，找到注释标记的 Coze API 调用区域（约第 251-292 行），**取消注释**并替换以下参数：

```javascript
// 将这段注释代码取消注释
fetch('https://api.coze.cn/v1/workflow/run', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer 你的_COZE_API_TOKEN',  // ← 替换这里
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    workflow_id: '你的_WORKFLOW_ID',               // ← 添加这里
    parameters: {
      image_input: this.currentPhotoPath,
      user_profile: {
        mode: this.currentMode,   // "kids" 或 "youth"
        language: 'en'
      }
    }
  })
})
```

### 5.3 数据格式约定

请求格式（对应 [`ARCHITECTURE.md`](ARCHITECTURE.md:78)）：

```json
{
  "image_input": "图片URL或Base64",
  "user_profile": {
    "mode": "kids | youth",
    "language": "en"
  }
}
```

期望响应格式：

```json
{
  "object_name": "Bear",
  "redraw_image_url": "https://...",
  "learning_content": {
    "phonetic": "/ber/",
    "dialogue": "Hello! I'm a bear!",
    "translation": "你好！我是小熊！"
  },
  "audio_clip": "https://..."
}
```

> 如果 Coze 返回的字段名不同，请对应修改 [`index.ux:268-284`](src/pages/index/index.ux:268) 中的数据映射逻辑。

---

## 6. 常见问题

### Q1: `hap: 无法将"hap"识别为命令`

**原因：** `hap-toolkit` 未正确安装。

**解决：**
```bash
# 重新安装
npm uninstall -g hap-toolkit
npm install -g hap-toolkit

# 检查安装
npm list -g --depth=0 | findstr hap

# 注意：不要安装 @hap-toolkit/cli，那个是空包
```

### Q2: 构建报错 `manifest.json 校验错误`

**原因：** `versionCode` 或 `minPlatformVersion` 字段类型错误。

**解决：** 确保 `manifest.json` 中这两个字段是**数字**（不加引号）：
```json
{
  "versionCode": 1,           // ✅ 数字
  "minPlatformVersion": 1050, // ✅ 数字
  // "versionCode": "1",      // ❌ 错误：字符串
}
```

### Q3: CSS 警告说 `不支持` 某些属性

**原因：** 快应用的 CSS 引擎是 WebKit 的子集，不支持标准 Web 全部特性。

**不影响运行**，这些仅是警告，应用功能正常。常见不支持的特性：

| 特性 | 替代方案 |
|------|---------|
| `box-shadow` | 使用半透明边框 + 渐变背景模拟 |
| `backdrop-filter` | 使用 `background-color: rgba(...)` |
| `animation` | 使用 JS Animation API |
| CSS 变量 `var()` | 直接写具体值 |
| 组合选择器 `.a.b` | 改用单类名 `.a-b` |
| `:first-child` | 用统一 margin |

### Q4: 真机上图标显示为默认图标

**原因：** `src/common/logo.png` 当前是占位文件。

**解决：** 准备一张 **196×196 像素** 的 PNG 图片替换该文件。图标建议：
- 简洁、识别度高
- 以"语镜"或"眼睛/镜头"为主题
- 背景透明或纯色

### Q5: 拍照后没有反应，直接进入结果页

**原因：** 在非 vivo 设备或开发环境中，摄像头 API 不可用，代码自动 fallback 到模拟数据。

**这不是 Bug，** 是预期的降级行为。在真机上拍照功能正常。

### Q6: 如何查看运行日志？

在终端运行以下命令可看到详细日志：

```bash
hap run --verbose
```

手机上也可以通过 **快应用调试器** 的日志面板查看 `console.log` 输出。

### Q7: 打包体积过大怎么办？

当前 RPK 仅 **16.8 KB**，非常轻量。如果后续增加资源后体积变大：

1. 图片资源尽量使用云端 URL 而非本地打包
2. 在 `manifest.json` 中配置 `"config": { "designWidth": 750 }` 确保响应式
3. 使用 `hap build --optimize-unused-resource` 移除未使用资源

---

## 附录：快速命令速查

```bash
# 开发环境
hap build                          # 构建项目
hap run                            # 启动调试服务器（生成二维码）

# 清理与重装
npm cache clean --force            # 清除 npm 缓存
rm -rf node_modules dist           # 清理依赖和构建产物
npm install                        # 重新安装

# 版本信息
hap --version                      # 快应用 CLI 版本
node --version                     # Node.js 版本
```
