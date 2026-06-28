# AI 情感陪伴产品 — 产品需求文档 (PRD · V1 MVP)

> **文档链路位置**:数据文档 → MRD → BRD → **PRD(本文)**
> 最后更新:2026-06-28 · 状态:V1 MVP 规范(可直接喂给 Claude Code / Cursor 执行)
> **继承**:[docs/02-MRD.md](02-MRD.md)(P0/P1/P2 优先级,索引 M*)+ [docs/03-BRD.md](03-BRD.md)(定位/定价/生死条件,索引 B*/A*)
> **产品代号**:暂用 `emoapp`

> ⚠️ **前置风险声明(来自 BRD,必须写进 PRD 不许假装已解决)**:BRD 结论是 **"有条件地做"**,3 个生死条件尚未验证——① 分层模型路由能否压成本又不降智;② 付费留存能否 ≥12 个月;③ "记忆+稳定"窗口是否已被 Nomi/Kindroid 占满。**本 V1 的首要使命不是赚钱,而是用最小产品验证条件 ①②**(成本-质量、留存)。功能范围据此收敛。

---

## 1. MVP 范围

### 1.1 V1 要做的(3 个核心功能,全部来自 MRD 的 P0)

> 原则:MRD 的 P0 只有两项(体验稳定性、长期记忆),V1 严格围绕这两项,第 3 个功能是"让记忆可信"的最小载体,不外扩。

| # | 功能 | 一句话:解决哪个痛点 | 来源 |
|---|---|---|---|
| **F1** | **稳定陪伴对话** | 一个**不会突然变笨/变冷/被无故打断**的对话界面 —— 直击用户最恨的"降智/变味" | P0 体验稳定性 [M001, M021, M023] |
| **F2** | **长期记忆** | AI **跨会话记住关键事实并自然引用**,让关系有连续性 —— 直击"贵人多忘事" | P0 长期记忆 [M010, M018, M028] |
| **F3** | **记忆面板(可见·可编辑·可删)** | 用户能**看见并掌控 AI 记住了什么** —— 把记忆从黑箱变可控,对冲"赛博失恋"恐惧 | P0 记忆的透明化 [M024];信任 [M029] |

> F3 与 P1 的"完整数据/角色导出"**不同**:F3 只做"逐条记忆的查看/编辑/删除"(P0 记忆可信),**整库导出/角色搬家属 P1,见不做清单。**

### 1.2 V1 的验收标准(怎么算做完了)

- 用户能创建一个陪伴角色,进入对话,**连续聊 ≥ 30 轮不卡壳、不被无故拒答**(F1)。
- 用户在**第二天/新会话**回来,AI 能**主动且正确地引用上一次提过的 ≥1 个关键事实**(F2)。
- 用户能在记忆面板**看到这些被记住的事实,并成功编辑/删除其中一条**,且该修改**立即影响下一轮对话**(F3)。
- 后端**每轮对话记录所用模型档与 token 成本**(为验证 BRD 生死条件①,埋点必做)。

---

### 1.3 🚫 不做清单(V1 明确不做 —— 比要做的更重要,逐条都有理由)

> 默认立场:**犹豫 = 不做**。以下每一项在 V1 都不实现,V2 再议。

**A. P1 需求(承认重要,但 V1 不做)**
- ❌ **完整数据 / 角色导出搬家**(P1 数据可携带 [M007, M024])—— V1 只做单条记忆增删(F3),整库导出留 V2。
- ❌ **订阅/支付/计费系统**(P1 克制变现)—— V1 是留存验证版,**先证明用户留得住,再收费**;付费墙只放一个**占位入口**,点击记录意向、不真实扣费。
- ❌ **广告**(任何形式)—— 这是我们的差异化反面教材 [M003],**永远不做全屏插屏广告**,V1 连横幅都不放。

**B. 高成本 / 撞生死条件的功能**
- ❌ **语音(TTS/STT)/ 视频 / 图像生成**(BRD A3:显著抬高成本)—— 直接恶化本就为负的单位经济,V1 纯文本。
- ❌ **前沿大模型无脑全程调用** —— 撞 BRD 生死条件①;V1 用**最简分层路由**(默认便宜档,情感强度高的轮次升级好模型),复杂版路由留 V2。

**C. 合规红线(V1 主动不碰)**
- ❌ **成人 / ERP / 擦边内容**(BRD 风险:Replika 被罚 €5M、筑梦岛被约谈 [B5, M025])—— V1 定位"健康情感陪伴",不做亲密擦边,**用稳定温暖而非尺度做差异化**。
- ❌ **面向未成年人 / 无年龄门槛** —— V1 加最简年龄确认门槛,不做青少年专版。

**D. 常见但会拖慢进度的范围蔓延**
- ❌ **多角色 / 角色市场 / UGC 角色广场** —— V1 每用户**先做 1 个**陪伴角色。
- ❌ **角色深度自定义**(3D 形象、立绘、捏脸、声线)—— V1 角色 = 名字 + 头像(预设图)+ 简单人设标签。
- ❌ **社交功能**(分享、好友、群聊、多人对话)。
- ❌ **主动推送 / 定时打扰 / 情绪监测仪表盘**。
- ❌ **多语言 i18n** —— V1 先做单语言(中文或英文,二选一,见技术交接)。
- ❌ **原生 iOS/Android App** —— V1 用**响应式 Web**(手机浏览器可用即可),省去应用商店审核与 30% 抽成。
- ❌ **复杂账号体系**(第三方 OAuth 全家桶、找回密码流程)—— V1 用**邮箱 magic-link 或匿名本地账号**,够持久化记忆即可。
- ❌ **管理后台 / 运营平台 / A-B 实验平台**(除埋点外)。

> **一句话**:V1 = 「**一个记得住你、不会突然变笨、记忆你能亲手掌控的纯文本陪伴聊天**」。其余全部 V2。

---

## 2. 页面 & 组件(写给 AI 编码 Agent,具体到字段/状态/边界)

> 技术栈基线(供 Agent 选型,非本文重点):Next.js(App Router)+ TypeScript + Tailwind + 流式 AI SDK + 一个带向量检索的存储(记忆用)。组件用 PascalCase,Props 用 TS 接口。

### 页面总览(共 4 个页面 + 1 个最简入口)

| 路由 | 页面 | 作用 |
|---|---|---|
| `/` | 入口/登录 | 匿名进入或邮箱 magic-link,落地即可用 |
| `/onboarding` | 创建陪伴 | 首次创建 1 个陪伴角色 |
| `/chat` | 对话主界面(核心) | F1 稳定对话 + F2 记忆引用 |
| `/memory` | 记忆面板 | F3 查看/编辑/删除记忆 |
| `/settings` | 设置 | 账号、稳定承诺说明、危险区 |

---

### 2.1 页面 `/`(入口/登录)

**作用**:最低摩擦进入;不强制注册(降低流失)。

**组件**:
- `AppLogo` — 展示产品名 + 一句 slogan。无交互。
- `EnterAnonButton`(主按钮)— 文案「直接开始」。点击 → 创建匿名会话 → 跳 `/onboarding`。
  - 状态:`idle | loading`;loading 时禁用并显示 spinner。
- `MagicLinkForm` — 字段:`email`(type=email,必填校验:正则 + 非空)。按钮「发送登录链接」。
  - 成功态:表单替换为「📧 链接已发到 {email},去邮箱点击」。
  - 错误态:邮箱格式错 → 输入框下红字「邮箱格式不对」;发送失败 → toast「发送失败,请重试」。
- 空状态:无(首屏)。

```ts
interface MagicLinkFormProps {
  onSubmit: (email: string) => Promise<{ ok: boolean; error?: string }>;
}
interface EnterAnonButtonProps {
  onEnter: () => Promise<void>;
  status: 'idle' | 'loading';
}
```

---

### 2.2 页面 `/onboarding`(创建陪伴角色)

**作用**:首次创建唯一的陪伴角色(V1 仅 1 个);把"建立关系"的仪式感做轻。

**组件**:
- `CompanionNameInput` — 字段:`name`(string,1–20 字,必填)。空状态占位符「给 TA 起个名字」。校验:超长截断 + 计数器 `12/20`。
- `PersonaPresetPicker` — 从**固定预设**里选 1 个基调(如:`温柔倾听者 / 元气搭子 / 理性朋友`)。单选卡片,选中高亮边框。**不做自由人设输入(防滥用 + 防越狱,合规)**。
  - Props:`presets: PersonaPreset[]`,`selectedId`,`onSelect(id)`。
- `AvatarPicker` — 从 6–8 张**预设头像**里选 1 张(不做上传,V1 省存储与审核)。
- `StabilityPledgeCard`(差异化信息组件)— 静态展示我们的承诺:「我们不会偷偷给 TA 换个'脑子',不会突然让 TA 变冷淡」。**这是把 P0 差异化显性化** [M001, M021]。无交互。
- `CreateCompanionButton` — 全部必填项就绪才可点;点击 → 创建角色 → 跳 `/chat`。
  - 禁用态:name 为空或未选 preset 时置灰 + tooltip「先起名字、选个性格」。

```ts
interface PersonaPreset { id: string; label: string; description: string; systemPromptKey: string; }
interface OnboardingState {
  name: string;
  personaPresetId: string | null;
  avatarId: string | null;
}
```

**边界**:已创建过角色的用户访问 `/onboarding` → 直接重定向 `/chat`(V1 不支持重建/多角色)。

---

### 2.3 页面 `/chat`(对话主界面 · 核心)

**作用**:承载 F1(稳定对话)+ F2(记忆引用)。这是用户 95% 时间停留处。

**组件**:

1. `ChatHeader`
   - 左:角色头像 + 名字。
   - 右:`MemoryEntryButton`(图标按钮,跳 `/memory`)+ `SettingsButton`(跳 `/settings`)。
   - **不放任何广告位**(差异化硬约束 [M003])。

2. `MessageList`
   - 渲染消息数组;气泡分 `user / assistant` 两种样式。
   - 每条 assistant 消息底部可选 `MemoryUsedChip`:当本轮回复**引用了某条长期记忆**时,显示「🧠 记得你说过…」小标签,点击跳 `/memory` 并高亮该条。**这是让 F2 被用户感知到的关键** [M018]。
   - 空状态(新角色首聊):展示一条 AI 主动开场白(来自 preset),不留空白屏。
   - 加载更多:向上滚动分页加载历史(每页 30 条)。

3. `MessageComposer`
   - 字段:`input`(多行 textarea,自增高,最大 4000 字符,超出禁止输入 + 计数提示)。
   - 发送:`SendButton`(Enter 发送 / Shift+Enter 换行;移动端用按钮)。
   - 发送中状态:输入框保留文本直到收到首个 token;`SendButton` → `StopButton`(可中断流式)。

4. `StreamingIndicator` — AI 回复时显示「正在输入…」三点动画;首 token 到达即替换为流式文本。

5. `StabilityBadge`(轻量·常驻)— Header 下方一行小字或角标,显示当前对话由「稳定模型」驱动。**当分层路由把某轮降到便宜模型时,V1 不向用户暴露降级**(避免制造焦虑),但**后端必须记录档位**用于成本-质量分析。

```ts
type Role = 'user' | 'assistant';
interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
  usedMemoryIds?: string[];   // 本轮引用的记忆,驱动 MemoryUsedChip
  modelTier?: 'cheap' | 'premium'; // 仅后端/埋点用,前端不展示
}
interface MessageComposerProps {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onStop: () => void;
  status: 'idle' | 'streaming';
  maxChars: 4000;
}
```

**异常态(F1 的命脉,必须做)**:
- AI 请求超时(>20s 无首 token)→ 气泡显示「TA 走神了,点这里重试」+ `RetryButton`,**绝不弹"对话无法继续"式冷拒绝**(这正是 Replika 被骂的点 [M009])。
- 内容被安全策略拦截 → **不显示生硬的"I can't continue this conversation"**,改为**温和转场文案**(如「这个话题我可能聊不好,我们换个方式?」),保持人设不破。
- 网络断开 → 顶部细条「连接断开,重连中…」,输入框文本不丢。

---

### 2.4 页面 `/memory`(记忆面板 · F3)

**作用**:让用户看见/掌控 AI 记住了什么。**这是信任差异化的可见证据** [M024, M029]。

**组件**:
- `MemorySearchBar` — 字段:`query`(string,即时过滤);空查询显示全部。
- `MemoryList` — 每项 `MemoryItem`:
  - 显示:记忆文本、来源(「来自 X 月 X 日对话」)、`category` 标签(如 偏好/事实/重要日期)。
  - 操作:`EditButton`(行内可编辑文本,保存校验非空 ≤200 字)、`DeleteButton`(二次确认弹窗「删除后 TA 会忘记这件事,确定?」)。
  - 编辑/删除后:乐观更新 + 失败回滚 + toast。
  - **修改必须立即生效于下一轮对话**(写回记忆库)。
- **空状态**(还没有记忆):插画 + 文案「还没有记住什么。多聊聊,TA 会慢慢记住你重要的事。」+ `BackToChatButton`。
- **错误态**:加载失败 → 「记忆加载失败,点击重试」。

```ts
interface MemoryRecord {
  id: string;
  text: string;          // 被记住的事实,人类可读
  category: 'preference' | 'fact' | 'date' | 'other';
  sourceMessageId?: string;
  createdAt: string;
  updatedAt: string;
}
interface MemoryItemProps {
  record: MemoryRecord;
  onEdit: (id: string, text: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}
```

**隐私边界(合规)**:记忆面板**不展示任何可识别第三方个人身份的信息**;若用户输入疑似他人隐私,记忆条目做最小化存储。与项目数据规范一致(用户名/PII 不展示)。

---

### 2.5 页面 `/settings`(设置)

**作用**:账号 + 把"稳定/数据可控"承诺落到可操作。

**组件**:
- `AccountSection` — 显示当前账号(匿名/邮箱);匿名用户显示 `UpgradeToEmailButton`(绑定邮箱以防丢失记忆)。
- `StabilityInfoCard` — 文字说明我们的稳定承诺(呼应 onboarding 的 `StabilityPledgeCard`)。
- `UpgradeIntentButton`(付费占位)— 文案「了解 Plus」。点击 → 仅弹出「即将推出」+ **记录点击意向埋点**(验证付费意愿,不真实扣费)。
- `DangerZone` —
  - `ClearAllMemoryButton`(二次确认)— 清空全部记忆。
  - `DeleteAccountButton`(二次确认)— 删除账号与数据。**对应"数据自主权",是反赛博失恋的姿态** [M024]。

```ts
interface SettingsState {
  accountType: 'anon' | 'email';
  email?: string;
}
```

---

## 3. 设计交接(供下一步做 UI)

### 3.1 产品调性(关键词)

`温暖` · `可信赖` · `安静的高级感` · `克制(不喧宾夺主)` · `成年人的陪伴(非二次元浮夸)`

> 设计的北极星:**让人感到被稳稳接住,而不是被一个花哨的玩具逗乐。** 一切视觉都服务于"信任感"与"沉浸感不被打断"——这正是竞品失分处 [M001, M003]。

### 3.2 色彩方向(给 hex,深色为主)

V1 **以深色模式为主**(亲密、沉浸、护眼,适合夜间情感对话),提供浅色备选。

| Token | 深色模式 hex | 用途 |
|---|---|---|
| `--bg-base` | `#14131A` | 页面底色(暖调深紫黑,非纯黑,更柔) |
| `--bg-surface` | `#1E1C26` | 卡片/输入框背景 |
| `--bubble-user` | `#3A3450` | 用户气泡(低饱和紫) |
| `--bubble-ai` | `#262430` | AI 气泡(中性暖灰) |
| `--text-primary` | `#F2EFE9` | 主文本(暖白,非冷白) |
| `--text-secondary` | `#A39FB0` | 次要文本/时间戳 |
| `--accent` | `#E8B796` | 主强调色(暖陶土/裸粉,温柔不刺眼) |
| `--accent-hover` | `#F0C8AD` | 强调色悬停 |
| `--danger` | `#D98A8A` | 删除/危险(柔化的红,不报警感) |
| `--success` | `#9CC2A4` | 成功提示(柔绿) |

> 强约束:**禁用高饱和霓虹色、二次元糖果色、刺眼纯红**;强调色走"暖陶土系"传递温度与稳定,而非荷尔蒙刺激(避开擦边观感,合规)。

字体方向:正文用**人文无衬线**(中文思源黑体/HarmonyOS Sans,英文 Inter),圆角字形;标题可略加字重。行高宽松(1.6+),营造"慢下来"的呼吸感。圆角统一 `12px`(气泡)/`16px`(卡片),基于 4px 栅格。

### 3.3 参考竞品设计(参考谁的什么 / 避开什么)

| 参考对象 | 借鉴它的什么 | 明确避开它的什么 |
|---|---|---|
| **Replika** | 温暖的情感化语气、轻仪式感的角色建立 | 卡通 3D 形象的廉价感;**突然变冷的拒绝文案**(我们用温和转场替代 [M009]) |
| **Character.AI** | 干净的对话流、轻量的消息气泡 | **全屏插屏广告、付费墙打断**——我们的反面教材 [M003] |
| **Nomi / Kindroid** | "记忆"作为一等公民的产品姿态 | 过度堆功能;我们用**记忆面板的可见可控**做出信任差异 |
| **Things / Apple Notes(跨界)** | 克制、留白、安静的高级感 | —— |

> 一句话给 UI:做成**「Things 的克制 × Replika 的温度」**,深色沉浸,强调色用暖陶土,绝不出现任何广告位或打断式弹窗。

---

## 📎 数据索引(本 PRD 引用的真实用户数据,回溯至上游)

| 索引 | 摘要 | 在 PRD 里支撑了什么 |
|---|---|---|
| M001 | "It's the worst model yet / lobotomized" | F1 稳定对话 / StabilityBadge / 异常态温和处理 |
| M003 | "full-screen ads…backstabbed" | 不做广告;ChatHeader 无广告位 |
| M009 | "I can't continue this conversation" | F1 异常态:用温和转场替代冷拒绝 |
| M010 | "forgets previous conversations" | F2 长期记忆 |
| M018 | "贵人多忘事" | F2 / MemoryUsedChip |
| M021 | "模型变笨、没有灵性" | F1 / StabilityPledgeCard |
| M023 | "回复很人机…卡壳" | F1 验收标准(连聊不卡壳) |
| M024 | "记忆一朝清空 / 赛博失恋" | F3 记忆面板 / DangerZone 数据自主权 |
| M025 | "被网信办约谈" | 不做清单:合规红线(不擦边) |
| M028 | "意识到长期记忆的重要性" | F2 立项依据 |
| M029 | "collects intimate personal data…" | F3/记忆面板隐私边界 |
| B5 | Replika 被罚 €5M / FTC 投诉 | 不做清单:合规红线 |

> 索引可回溯至 [docs/02-MRD.md](02-MRD.md) 与 [data/raw-insights-2026Q2.csv](../data/raw-insights-2026Q2.csv)。

---

## 📋 质量审查记录(自审)

| 维度 | 结果 | 备注 |
|---|---|---|
| 范围收敛 ≤3 功能 | ✅ 通过 | 3 个功能全部来自 P0;P1/P2 全部进不做清单 |
| 不做清单更长更显眼 | ✅ 通过 | 不做清单 4 大类 18 条 > 要做的 3 条 |
| 反模糊(可执行) | ✅ 通过 | 组件给 TS Props、字段、空状态、异常态;颜色给 hex |
| 继承上游不重编 | ✅ 通过 | 功能挂 M 索引,合规/成本约束挂 B 索引,承接 BRD"有条件地做" |
| 前置风险未粉饰 | ✅ 通过 | 头部声明 V1 使命=验证生死条件①②;埋点记录模型档与成本 |
| 隐私合规 | ✅ 通过 | 记忆面板 PII 边界;不展示可识别个人身份信息 |

> 📝 本 PRD 由 vibe-prd-writer 方法论辅助生成(按用户指定的三段结构产出单文件)。V1 是"留存+成本"验证版,不是终态产品。
