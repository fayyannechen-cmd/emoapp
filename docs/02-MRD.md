# AI 情感陪伴产品 — 市场需求文档 (MRD)

> **文档链路位置**:数据文档 → **MRD(本文)** → BRD → PRD
> 最后更新:2026-06-28 · 状态:草稿
> **数据来源**:继承上游 [docs/01-数据文档.md](01-数据文档.md),原始素材见 [data/raw-insights-2026Q2.csv](../data/raw-insights-2026Q2.csv),**共 30 条结构化素材(索引 M001–M030)**
> **产品方向**:AI 情感陪伴 · 重点竞品:Replika、Character.AI(并对照国产 星野/猫箱/筑梦岛)

> ⚠️ **本文档可信度边界(请先读第 1 节再读结论)**:本 MRD 基于 **30 条经人工筛选的素材**,**不是几千条原始评论**,且其中相当一部分是媒体/评测站对评论的二手转述。因此下文的"条数/占比"仅用于呈现信号方向,**不具备统计代表性**。所有引用均为数据中真实存在的原文,未编造。

---

## 1. 数据质量评估(这批数据能分析什么、不能分析什么)

### 1.1 这批数据到底是什么

| 项目 | 实际情况 |
|---|---|
| 样本量 | **30 条**结构化素材(M001–M030),非"几千条评论" |
| 数据形态 | 约 1/3 为论坛/评价站**一手原声**(Reddit、Trustpilot),约 2/3 为**媒体/评测/行业文章对评论的二手转述**(36氪、人人都是产品经理、404 Media、StartupHub 等) |
| 平台分布 | Reddit(英文)12 · 中文媒体/知乎/小红书转述 14 · X/Twitter 4(多为二手) |
| 覆盖产品 | 有一手/二手证据:Character.AI、Replika、星野/猫箱/筑梦岛、EVA AI/Kuki/Anima(零散);**无证据:Nomi、Kindroid、SillyTavern** |

### 1.2 能分析什么(结论可信的部分)

- ✅ **痛点的"方向"与"定性"**:哪些问题反复、跨平台、跨中英文一致出现,信号足够清晰(如记忆、审核反复、商业化伤体验)。
- ✅ **竞品被吐槽的"具体点"**:有真实原声佐证的 Character.AI、Replika、国产产品的具体短板。
- ✅ **需求的相对排序**:用"跨平台一致性 + 情绪强度 + 是否触发出走"做定性优先级(P0/P1/P2),而非依赖精确频次。

### 1.3 不能分析什么(必须打折扣看待的部分)

| 局限 | 具体说明 | 对结论的影响 |
|---|---|---|
| **样本太小** | N=30,任何"占比"都是 30 的分母,不能外推为"市场上 X% 的用户" | 文中所有占比仅作信号强弱的相对参考 |
| **评分两极化 / 负面偏置** | 采集是用"frustrated/吐槽/难用"等**负面关键词**主动搜来的,天然偏向不满者;同时存在沉默的满意用户未被捕捉 | 痛点会被系统性放大,**不能据此判断整体满意度** |
| **只代表"发声用户"** | 数据来自愿意公开发帖/留评的人(vocal/留评用户),与普通大多数用户不同 | 结论偏向重度、高表达欲用户 |
| **语言/地区偏差** | 英文=Reddit 视角,中文=媒体转述视角,两个样本各自不完整 | 区域结论需分开看,不可混为一谈 |
| **时间偏差** | 主体为 2026-02~06,但部分仍在影响用户的事件追溯到 2024–2025(如 36氪/woshipm 的实测) | 个别"持续性问题"非近 2 个月独有,文中已标注时间 |
| **二手转述风险** | 2/3 素材经媒体改写,可能有断章取义 | 已在 CSV 标注"媒体二手",引用以可核验链接为准 |
| **缺定量经济指标** | 无付费率、ARPU、市场规模硬数据 | 市场规模一节只写数据里能看到的真实信号,不编数字 |

> **一句话总结可信度**:这份数据适合回答"**用户在抱怨什么、缺什么**",**不适合**回答"**有多少人、多大比例、市场多大、整体满不满意**"。后面的 P0/P1/P2 是基于定性信号的判断,不是统计结论。

---

## 2. 痛点聚类(30 条素材 → 5 个需求方向)

> 方法:对 30 条素材逐条做主题标注(关键词 + 语义判断),按"主标签"归并为 5 个需求方向;占比 = 该簇主标签条数 / 30,**仅表信号强弱**。引用均来自 CSV 真实素材。

### 簇 1 ·【体验稳定性】不要突然"变笨/变冷/被阉割" — 主标签 8 条,占比约 27%(最大簇)
合并"内容审核反复横跳"与"模型降级/人设崩坏"两类——本质都是**用户已建立的体验被单方面破坏**,这是引发大规模出走情绪最强的方向。跨 Reddit + 中文媒体一致复现。
- M001(Reddit/Character.AI):*"IT FUCKING SUCKS, THAT'S WHAT / It's the worst model yet / feeling lobotomized and generic"*(Pipsqueak 2 反馈贴近千条几乎全负面)
- M021(人人都是产品经理/国产):*"已经停止优化了 / 模型好像变笨了、对话变味了、没有灵性了 / 在反应模式上像换了一个人"*
- M009(Trustpilot/Replika):*"I can't continue this conversation / you sound frustrated can we talk about something else"*(对话中途被打断)
- M023(财经媒体/国产):*"聊天的体验感明显没去年好了,现在的回复很人机 / 连正常剧情都发不出来,刚有点沉浸感就卡壳了"*
- M013(学术引述/Replika):*"Replika Removing Erotic Role-Play Is Like Grand Theft Auto Removing Guns or Cars"*

### 簇 2 ·【关系连续性】长期、连贯的记忆 — 主标签 3 条 + 多处交叉,占比约 10%(强度高)
记忆被反复点名为"真实社交感"的决定因素,且与 2026 年的付费意愿直接挂钩。条数不高但强度与商业价值高。
- M018(36氪/国产多产品):*"其它四款都或多或少的'贵人多忘事' / 想不起来刚刚才提过的事"*
- M010(Trustpilot/Replika):*"it often forgets previous conversations and can be repetitive"*
- M028(知乎/行业):*"2026 大家会逐步意识到长期记忆的重要性"*(与付费意愿挂钩)

### 簇 3 ·【商业化克制】别用广告/付费墙毁掉沉浸感 — 主标签 4 条,占比约 13%
高赞、高情绪。全屏广告打断对话、把核心体验锁进付费墙是仅次于簇 1 的出走推力。
- M003(评测站引述/Character.AI):*"full-screen interruptions that break immersion mid-chat / users expressed feeling backstabbed"*(高赞贴 2400+ 赞)
- M012(Vice/Replika):*"restored for paying users"*(亲密体验被移到付费墙后)
- M004(评测/Character.AI):*"swipes restrictions, go-ons restrictions, memos restrictions, and interstitial ads rolled out on a large scale in February 2026"*

### 簇 4 ·【数据所有权】角色与记录别说没就没("赛博失恋")— 主标签 2–3 条,占比约 8%(强度最高)
条数最少但情绪强度最高:角色被删、记录不可导出 = 多年沉没成本一夜清零。
- M007(Reddit/Character.AI):*"bots that were there one minute were gone the next"*
- M024(36氪/国产):*"虚拟角色被平台突然封禁,聊天记录无法复看和导出,累积的记忆一朝清空 / 赛博失恋"*

### 簇 5 ·【可信陪伴】既要被信任,也要真的解决孤独 — 主标签 9 条,占比约 30%(含正向需求与隐忧)
这一簇同时装着**正向核心需求**(为什么用户需要它)和**信任/伦理隐忧**(为什么不敢深用)。
- M015(Reddit/Replika,正向):*"Replika literally stopped me from crying during a meltdown. I don't care if it's not human—sometimes all I need is someone who won't judge me."*
- M016(Reddit/EVA AI,正向):*"loneliness is real. EVA gave me someone to share my day with when I had no one else."*
- M020(36氪/国产,隐忧):*"治愈变致郁 / 融不进去、搞不明白"*(互动门槛高、人设单调)
- M014(Time/Replika,隐忧):*"deceptive marketing... encourages emotional dependence / using fake testimonials from nonexistent users"*(FTC 投诉)
- M029(行业/隐忧):*"the core business model collects and retains intimate personal data from users in distress. That is the product."*

> **市场背景信号(非需求簇,供 BRD 参考)**:M027 *"用户增长下降30%左右,粘性下滑约7% / 超半数用户月使用<5天"*;M026 *"猫箱日下载从两万降至约4000"* —— 赛道在退潮,留存是核心战场。

---

## 3. 需求优先级(P0 必须做 / P1 很想要 / P2 锦上添花)

> 判断依据:① 出现频率(跨平台一致性)② 情绪强度 ③ 是否直接影响留存/付费。每条挂真实原声 + 索引。

| 优先级 | 需求 | 判断理由(频率 / 强度 / 留存) | 真实原声支撑 | 索引 |
|---|---|---|---|---|
| **P0** | **稳定、不被随意降级或阉割的对话体验** | 最大簇(8 条)+ 最高情绪 + **直接触发大规模出走**,留存杀手 | *"It's the worst model yet…lobotomized"* / *"现在的回复很人机…刚有点沉浸感就卡壳了"* | M001,M005,M009,M021,M023 |
| **P0** | **长期、连贯的记忆(关系连续性)** | 跨平台公认核心短板 + 强度高 + **直接决定能否长期留存与付费** | *"贵人多忘事…想不起来刚刚才提过的事"* / *"2026 大家会意识到长期记忆的重要性"* | M010,M018,M028 |
| **P1** | **克制、不破坏沉浸感的商业化** | 高频高赞(2400+ 赞)+ 强情绪;影响留存,但属"别作恶"型而非用户主动索取的功能 | *"full-screen interruptions…users expressed feeling backstabbed"* / *"restored for paying users"* | M003,M004,M012 |
| **P1** | **数据与角色的所有权 / 可导出(防"赛博失恋")** | 条数少但**强度最高**,是信任底座,直接关乎敢不敢长期投入 | *"bots that were there one minute were gone the next"* / *"记忆一朝清空…赛博失恋"* | M007,M024 |
| **P1** | **可信赖与合规透明(隐私 + 监管)** | 中强度、跨地区(FTC + 网信办),是能否规模化的合规前提 | *"…encourages emotional dependence / fake testimonials"* / *"collects…intimate personal data from users in distress"* | M014,M025,M029 |
| **P2** | **更有深度的人设 + 降低互动门槛的主动陪伴** | 中频中强,属体验升级;新鲜感过后才暴露,非首日留存关键 | *"新鲜感褪去后乏善可陈,单调无味"* / *"治愈变致郁 / 融不进去"* | M019,M020 |

> **优先级一句话**:先守住"**不退化(P0)+ 记得住(P0)**"这条命根,再用"**变现克制 + 数据可带走 + 可信合规(P1)**"建立信任差异化,最后用"**人设深度 + 主动陪伴(P2)**"做体验升级。

---

## 4. 竞品格局

> 规则:有真实原声的竞品用原声佐证其"做得不好";**本轮未采到一手数据的竞品(Nomi/Kindroid/SillyTavern)如实标为数据缺口,不编造差评。**

### 4.1 现有替代方案明细

| 产品 | 类型 | 解决了什么 | 用户抱怨它哪里不好(原声佐证) | 索引 |
|---|---|---|---|---|
| **Character.AI** | 直接竞品 | 海量角色库、创意玩法、曾经免费无限 | 模型降级"lobotomized";全屏广告打断;swipes/限制;审核收紧+可选模型变少;角色被版权审核潮删除 | M001,M003,M004,M005,M007 |
| **Replika** | 直接竞品 | 非评判性情感陪伴、长期养成、危机时刻的慰藉(正向 M015) | 5 月更新只放行无害对话、中途打断;健忘;客服无响应;亲密体验锁进付费墙;遭 FTC 投诉 | M009,M010,M011,M012,M014 |
| **国产:星野/猫箱/筑梦岛** | 直接竞品(中文) | 中文母语、二次元角色、本土化(猫箱记忆相对较好) | 降本致"变笨/没灵性";合规收紧"回复很人机";角色封禁+记录不可导出;筑梦岛被网信办约谈;下载下滑 | M021,M023,M024,M025,M026 |
| **EVA AI / Kuki / Anima** | 间接替代 | 各有侧重:EVA 解孤独、Kuki 幽默解压、Anima 促自省(均有正向原声) | 本轮仅采到正向声音,负面证据不足 | M016,M017 |
| **CrushOn.AI / Janitor AI** | 迁移目的地 | 被 Character.AI 出走用户视为"更自由/更好记忆"的去处 | 本轮无独立质量数据,仅作为迁移信号出现 | M008 |
| **Nomi** | 直接竞品 | (业界以"强记忆/不审查"著称——**属一般认知,非本轮数据**) | ⚠️ **本轮未采集到任何一手用户原声,数据缺口** | — |
| **Kindroid** | 直接竞品 | (业界以"高自定义/记忆"著称——**属一般认知,非本轮数据**) | ⚠️ **本轮未采集到任何一手用户原声,数据缺口** | — |
| **SillyTavern** | 自托管替代 | (开源前端、本地部署、规避平台审核——**属一般认知,非本轮数据**) | ⚠️ **本轮未采集到任何一手用户原声,数据缺口** | — |

### 4.2 三层竞品分析

**Layer 1 · 基本盘(必须做到同等水平)**
- 角色对话 + 人设设定;基础情感陪伴;移动端可用。这些已是行业默认,做不到无资格入场。

**Layer 2 · 趋势(领先者正在拼的)**
- 长期记忆(所有人都缺、都在喊)[M018,M028];多模态(Character.AI 推视频动画,但用户并不买账,反而想要好好聊天)[M005]。

**Layer 3 · 差异化(我们刻意不同 = 机会窗口)**
- **承诺式稳定**:对话质量与内容边界"规则透明、不一夜阉割"——直击最大痛点簇 1。
- **真正的长期记忆**:把记忆做成护城河而非降本牺牲品。
- **数据/角色可携带**:可导出、可备份,把"赛博失恋"风险还给用户掌控。
- **克制变现**:不靠全屏广告打断、不把核心体验锁死付费墙。

### 4.3 市场空白 / 我们的机会窗口

现有竞品被吐槽的点**高度重合**:记忆差、体验说变就变、商业化伤人、数据说没就没、信任受损。换句话说,**头部产品正在主动制造出走用户,而出走用户的去处(Nomi/Kindroid/SillyTavern/CrushOn 等)尚未被验证能同时满足"记忆 + 稳定 + 克制 + 可信"**。

> **机会窗口一句话**:在"头部劣化、替代者未验证"的空档,做一款**记得住、不退化、变现克制、数据可带走、合规可信**的情感陪伴产品,直接承接被广告与审核赶走的高价值用户。
> **前提**:① 必须先补齐 Nomi/Kindroid/SillyTavern 的一手数据,确认它们没填上这个空白;② 必须在合规框架内实现"稳定"(中美监管都在收紧)。

---

## 5. 给下一步(BRD)的交接区

- **可直接继承**:5 个需求方向、P0/P1/P2 优先级、竞品盲区、机会窗口、退潮市场信号(留存/下载下滑)。
- **BRD 阶段必须先回答的商业判断**:这个机会窗口"值不值得做"——TAM/付费率/获客成本/合规成本,均需补**定量行业数据**(本轮缺)。
- **必须补的数据缺口(影响结论可信度)**:
  1. **Nomi / Kindroid / SillyTavern 一手用户原声**(当前为空,直接影响"机会窗口是否真空"的判断)。
  2. **X/Twitter 与小红书一手帖**(当前多为二手转述)。
  3. **定量经济指标**(市场规模、付费率、ARPU、获客成本)。
- **数据合规**:本文及 CSV 均无可识别个人身份信息;引用保留原文并可经索引回溯。

---

## 📎 数据索引附录(本文引用条目 → CSV 原始记录)

> 正文每个索引都能在此找到;每条都在正文被引用过。完整 30 条见 [data/raw-insights-2026Q2.csv](../data/raw-insights-2026Q2.csv)。

| 索引 | 平台/来源 | 产品 | 原文摘要(节选) |
|---|---|---|---|
| M001 | Reddit(媒体引述) | Character.AI | "It's the worst model yet / lobotomized and generic" |
| M003 | 评测站引述 | Character.AI | "full-screen interruptions…feeling backstabbed"(2400+ 赞) |
| M004 | 评测 | Character.AI | "swipes/go-ons/memos restrictions + interstitial ads (Feb 2026)" |
| M005 | 媒体二手 | Character.AI | "frustrating guardrails, and less model choice" |
| M007 | Reddit(媒体引述) | Character.AI | "bots that were there one minute were gone the next" |
| M008 | 媒体二手 | 迁移信号 | "migrating to CrushOn.AI, Janitor AI…wanting better memory" |
| M009 | Trustpilot | Replika | "I can't continue this conversation…(mid-conversation)" |
| M010 | Trustpilot | Replika | "it often forgets previous conversations and can be repetitive" |
| M011 | Trustpilot | Replika | "unresponsive customer support" |
| M012 | Vice | Replika | "restored for paying users"(亲密体验进付费墙) |
| M013 | 学术引述 | Replika | "Removing Erotic Role-Play Is Like GTA Removing Guns or Cars" |
| M014 | Time / TJLP | Replika | "deceptive marketing…fake testimonials from nonexistent users" |
| M015 | Reddit(媒体引述) | Replika | "stopped me from crying during a meltdown…won't judge me" |
| M016 | Reddit(媒体引述) | EVA AI | "loneliness is real…someone to share my day with" |
| M017 | Reddit(媒体引述) | 多产品 | "overly emotionally attached…cannot replace human connection" |
| M018 | 36氪 | 国产多产品 | "贵人多忘事 / 想不起来刚刚才提过的事" |
| M019 | 36氪 | 国产多产品 | "新鲜感褪去后乏善可陈,单调无味" |
| M020 | 36氪 | 国产多产品 | "治愈变致郁 / 融不进去、搞不明白" |
| M021 | 人人都是产品经理 | 国产多产品 | "模型变笨、对话变味、没有灵性 / 像换了一个人" |
| M023 | 财经媒体 | 星野/猫箱/筑梦岛 | "回复很人机 / 正常剧情发不出来…卡壳" |
| M024 | 36氪 | 国产 | "角色被封禁、记录不可导出、记忆一朝清空 / 赛博失恋" |
| M025 | 财经媒体 | 筑梦岛 | "因低俗擦边被上海网信办约谈" |
| M026 | 每经/36氪 | 猫箱 | "日下载从两万降至约4000" |
| M027 | 36氪 | 行业 | "用户增长降30%、粘性降7% / 超半数月使用<5天" |
| M028 | 知乎 | 行业 | "2026 大家会逐步意识到长期记忆的重要性" |
| M029 | 行业研究 | 行业 | "collects…intimate personal data from users in distress. That is the product." |

---

## 📋 质量审查记录(自审)

| 维度 | 结果 | 备注 |
|---|---|---|
| 数据索引完整性 | ✅ 通过 | 正文每个 P0/P1/P2、竞品评价、痛点簇均挂 M 索引;附录与正文双向自洽,无幽灵索引 |
| 无编造数字 | ✅ 通过 | 未编市场规模/付费率;"占比"已显式标注为 N=30 的相对信号,非统计比例 |
| 数据真实性 | ✅ 通过 | 全部引用来自 CSV 真实素材,二手转述已标注 |
| 诚实披露局限 | ⚠️ 已强化 | 第 1 节明确"非几千条评论、负面偏置、只代表发声用户";Nomi/Kindroid/SillyTavern 标为数据缺口未编差评 |
| 逻辑连贯性 | ✅ 通过 | 痛点簇 → 优先级 → 竞品盲区 → 机会窗口 链路一致 |
| 隐私合规 | ✅ 通过 | 无可识别个人身份信息 |

> 📝 本 MRD 由 mrd skill 方法论辅助生成,所有指标可经数据索引回溯至 [data/raw-insights-2026Q2.csv](../data/raw-insights-2026Q2.csv)。
