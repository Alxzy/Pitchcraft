# Pitchcraft

Anna App 原型：把主题、受众、用途、页数和补充材料交给 Anna AI，生成可逐页修改的演示初稿，使用 PptxGenJS 导出带文本框的 PPTX。目标用户是制作工作汇报、项目介绍和课程分享初稿的人。工作区提供逐页导航、幻灯片预览和编辑，封面与内容页采用一致的视觉主题；模型提示强调受众、叙事顺序、明确观点和事实缺口。

**当前状态：未发布，尚未完成验收。** Anna staging 工作草稿已上传（`Pitchcraft` / `pitchcraft`，developer handle `@alxzy`，app id 323，草稿修订 1），已创建不可变版本 0.1.0（id 869），状态仍是 draft。普通 Install 曾返回“App has no published version available”；草稿安装入口、实际模型、沙箱下载、PowerPoint 打开及公开入口尚未验证。这些是草稿信息，不是已发布信息。

## 开发

需要 Node 22+、Python 3、uv 和 Anna CLI。安装依赖 `npm ci`；执行 `npm run build` 生成 `bundle/app.js`；执行 `anna-app validate --strict` 校验。`anna-app dev --no-llm` 启动不调用模型的本地环境。正式调用使用官方设备流程 `anna-app login --host https://staging.anna.partners`，随后 `anna-app dev`；令牌由 CLI 保存在用户配置目录，不要加入仓库。App 不需要其他 API key。

`npm test` 运行固定数据测试：验证空输入、模拟生成、编辑和模拟失败保留内容，并检查生成 PPTX 的文本 XML。固定数据只在测试中使用。真正运行通过 `anna.llm.complete` 调用宿主模型；每次生成恰好一次请求，无自动重试，最大输出 3000 tokens，检测截断并提示用户。

## 部署

先在 staging Developer 页面开通开发者权限。运行 `anna-app apps push --no-bundled-executas --account https://staging.anna.partners` 上传工作草稿；按照平台流程验证草稿、cut 版本、提交审核，批准后发布并确认 `PUBLISHED`。工作草稿已上传且 0.1.0 已 cut；草稿测试、审核及发布尚未完成。参考 [官方 App 文档](https://github.com/Anna-Partners/anna-developer-docs/blob/main/docs/apps/app-intro.md)。

## 额度与测试记录

官方文档说明调用消耗使用者的 CU，响应 `_meta.quotaConsumed` 可报告本次消耗。文本模型价格、初始余额与当前余额：未知。2026-12-01 为验证生成共记录 3 次真实测试：① 改版前默认模型返回 404，未生成内容，消耗未知；② 改版前切换到 GPT-5.6 Luna，成功生成 5 页，界面报告消耗 0.24741379310344824 CU；③ 改版后成功生成 6 页，界面报告消耗 0.30948275862068964 CU。三次调用前后余额均未知；两次成功的已知消耗合计 0.556896551724138 CU，失败调用消耗未知。本地 fixture 测试不调用模型；失败或额度不足时不要自动重试。

## 验收与限制

- 官方 `validate --strict`：通过。
- 固定数据：空输入、生成、逐页导航、预览与编辑同步、失败保留内容通过；PPTX ZIP 与可编辑文本 XML 检查通过。
- 实际 Anna AI 生成及运行时失败反馈：改版前各验证一次；改版后已成功生成 6 页。空输入反馈以本地固定数据测试验证，尚未单独在 staging 手工验证。
- staging PPTX 下载、打开、编辑后标题与预览一致，以及文字可在演示软件中直接编辑：用户于 2026-12-01 实测确认。未逐页检查所有文本和不同演示软件的排版。
- 目前仅提供一种文本排版；不支持图片、历史记录和协作。长文本可能缩小字体，用户需检查版面。补充材料会发送到用户的 Anna 模型，请勿输入不愿提交的数据。
- 依赖审计：2026-12-01 审计发现 PptxGenJS 的传递依赖 `image-size` 存在两个高危拒绝服务漏洞，已覆盖到 2.3.0；安装审计报告 0 个漏洞，固定文本导出测试通过。覆盖跨主版本，图片路径未测试，本应用不支持图片。
- GitHub 仓库：https://github.com/Alxzy/Pitchcraft。staging 发布 name/slug：尚无。
