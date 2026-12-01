# Pitchcraft

Pitchcraft 是一个基于 Anna 的 AI 演示文稿应用。输入主题和背景信息，即可生成演示初稿，逐页预览、修改并导出为可编辑的 PowerPoint 文件。

![Pitchcraft 幻灯片预览](docs/preview.svg)

## 功能

- 根据主题、受众、用途、页数和补充材料生成演示内容。
- 逐页浏览幻灯片，直接编辑标题和要点。
- 将演示导出为 PPTX，文字可在 PowerPoint 或 WPS 中继续编辑。

## 使用

在 Anna 中打开 Pitchcraft，填写演示主题和所需页数；也可以提供目标受众、用途与背景材料。点击「生成演示初稿」后，选择页面修改内容，再点击「导出 PPTX」。

请在导出后检查事实、数据和排版。补充材料会发送给 Anna 使用的模型，请勿输入不希望提交的敏感信息。

## 技术栈

- **应用界面**：HTML、CSS、JavaScript
- **AI 能力**：Anna App Runtime 和 `anna.llm.complete`
- **演示导出**：PptxGenJS
- **构建工具**：esbuild、Anna CLI

## 工作流程

```text
演示简报 → Anna AI 生成结构化内容 → 逐页预览与编辑 → PptxGenJS → PPTX
```

应用通过 Anna 的宿主接口调用用户当前选用的文本模型，使用浏览器中的 PptxGenJS 将编辑后的内容写入 PPTX。应用本身不保存模型 API 密钥。

## 本地开发

需要 Node.js 22 或更高版本、Python 3、[uv](https://docs.astral.sh/uv/) 和 Anna 账号。

```bash
git clone https://github.com/Alxzy/Pitchcraft.git
cd Pitchcraft
npm ci
npm install -g @anna-ai/cli
npm run build
anna-app validate --strict
```

使用官方设备授权登录并启动本地开发环境：

```bash
anna-app login --host https://staging.anna.partners
anna-app dev
```

按 CLI 提示在浏览器完成授权，并打开终端输出的本地地址。无需调用模型时，可使用 `anna-app dev --no-llm`。令牌由 Anna CLI 管理，不应提交到仓库。

## 项目结构

```text
├── app.json          # 应用名称和商店信息
├── manifest.json     # Anna App 清单
├── src.js            # 用户交互和 Anna AI 调用
├── deck.js           # PPTX 生成
├── bundle/           # 应用界面和构建产物
└── docs/             # 界面截图
```

## 部署

在 Anna Developer Console 开通开发者权限后，上传工作草稿：

```bash
anna-app apps push --no-bundled-executas --account https://staging.anna.partners
```

在 Developer Console 中安装草稿并确认功能，然后创建版本、提交审核。更多信息请参阅 [Anna App 发布文档](https://staging.anna.partners/developers/apps/app-publish)。
