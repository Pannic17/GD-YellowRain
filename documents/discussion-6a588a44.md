# 分支 · UE5.8 蝴蝶镇 Vertical Slice

> 以下为完整收录的文字讨论，保留用户需求、修订与助手提案。生成文档列于文档库首部；历史技术建议不代表当前实现或兼容性验证。

## 1. 好的，现在参考你的项目记忆和指令，告诉我如果我要使用UE5.8做蝴蝶镇这个Vertical Slice，我需要做哪些程序上的系统

### 用户需求与修订

好的，现在参考你的项目记忆和指令，告诉我如果我要使用UE5.8做蝴蝶镇这个Vertical Slice，我需要做哪些程序上的系统

### 设计展开

以蝴蝶镇为一个 **2—3 小时、包含探索、仪式解谜、常规战斗、三场区域战和最终 Boss 的 Vertical Slice** 来看，程序目标不是先搭一个“万能开放世界框架”，而是建立一套能反复组合的核心循环：

> 发现异常 → 调查记忆线索 → 理解区域规则 → 执行净化仪式 → 战斗验证 → 改变世界状态 → 将成果带入最终战

UE5.8 已有正式文档。它继续强化了 StateTree、Mass 等系统；GAS、Niagara、World Partition、Data Layer、Smart Object 等也适合承担这个项目的不同层级。:chatgpt-content-reference{index="0"}

# 一、最核心的程序架构

建议使用：

- **C++：核心框架、接口、状态、存档、性能敏感逻辑**
- **Blueprint：具体关卡机制、演出连接、配置和快速迭代**
- **Primary Data Asset / Data Table：能力、仪式、敌人、对话和区域配置**
- **Gameplay Tags：统一表达世界和角色状态**
- **Gameplay Message / Event Dispatcher：降低系统耦合**

不要把每个区域都写成一个巨大的关卡蓝图。花房、钟楼、葡萄园、邮局和庄园应该共享同一套“区域仪式框架”，各自只提供规则模块。

一个比较合适的模块划分是：

```text
YellowRainCore
├── Character
├── Combat
├── Metaphor
├── Interaction
├── Manifestation
├── Ritual
├── Memory
├── WorldState
├── Quest
├── Save
├── UI
└── Debug
```

---

# 二、玩家角色与基础控制系统

## 1. 玩家角色框架

至少需要：

- 行走、冲刺、闪避
- 跳跃或翻越，取决于关卡设计
- 锁定目标
- 相机碰撞和自动校正
- 受击、硬直、倒地、死亡
- 交互
- 调查模式
- 隐喻能力选择和释放
- 普通攻击系统

输入建议直接使用 **Enhanced Input**，为探索、战斗、调查和演出分别配置不同的 Mapping Context。Enhanced Input 支持根据玩家状态动态添加和移除输入上下文，适合处理“正常探索 / 仪式操作 / Boss 战 / 记忆视界”等模式切换。:chatgpt-content-reference{index="1"}

例如：

```text
IMC_Exploration
IMC_Combat
IMC_MemoryVision
IMC_Ritual
IMC_Cinematic
```

不要在 Character 类中堆所有逻辑。建议拆成组件：

```cpp
UInteractionComponent
UCombatComponent
UTargetLockComponent
UMetaphorComponent
UMemoryPerceptionComponent
UPlayerStateComponent
```

## 2. 动画与移动

Vertical Slice 不必立刻做复杂 Motion Matching，但至少需要：

- Locomotion 状态机
- 起步、停止和转身
- 攻击 Montage
- 闪避 Montage
- 受击方向
- Root Motion 或 Motion Warping
- 交互对齐
- Boss 处决或净化演出对齐

Motion Warping 特别适合：

- 玩家靠近信件桌面后自动对齐
- 净化花朵时手部对准
- Boss 弱点攻击
- 仪式启动演出
- NPC 相遇演出

如果玩家动作资源足够，可以后期尝试 Motion Matching；UE 的 Motion Matching 有独立调试和权重配置工具，但对当前 Slice 来说不是第一优先级。:chatgpt-content-reference{index="2"}

---

# 三、普通战斗系统

Butterfly Snap 不是主要输出，所以必须先确定一个真正能支撑战斗的基础动作系统。

最少需要：

## 1. 攻击模型

例如：

- 轻攻击连段
- 重攻击或蓄力攻击
- 远程攻击或工具攻击
- 闪避
- 格挡或招架，二选一
- 锁定目标
- 空间控制技能
- Butterfly Snap 辅助能力

不要一开始同时做枪械、近战、法术三套完整系统。Vertical Slice 最好选择：

> 一套主武器 + 一个防御动作 + Butterfly Snap + 两个其他隐喻工具。

## 2. 属性系统

建议使用 GAS 管理：

```text
Health
Poise / Stability
MetaphorEnergy
SnapCharge
MemoryExposure
Corruption
```

GAS 本身就是为 Actor 的属性、能力、Gameplay Effect 和能力触发关系设计的，适合动作冒险类能力体系，并允许把动画、音效、特效和机制组织在一个能力流程中。:chatgpt-content-reference{index="3"}

建议将这些做成 Gameplay Tags：

```text
State.Player.Attacking
State.Player.Dodging
State.Player.Interacting
State.Player.MemoryVision

Ability.Metaphor.ButterflySnap
Ability.Metaphor.Thread
Ability.Metaphor.Echo

Status.MothCovered
Status.WeakpointRevealed
Status.InPurificationZone
Status.MemoryRestored
```

## 3. 命中与伤害

需要统一处理：

- 武器 Trace
- Projectile
- 范围攻击
- 弱点命中
- 灰蛾护甲
- 净化伤害
- 普通物理伤害
- 硬直和霸体
- 无敌帧
- 伤害反馈

建议区分：

```text
Damage.Physical
Damage.Purification
Damage.Memory
Damage.Environment
```

灰蛾显现并不只是血量更多的普通敌人。它们应该通过状态控制形成战斗差异：

```text
灰蛾覆盖 → 无法直接伤害弱点
Butterfly Snap → 清除局部灰蛾
弱点显露 → 普通武器可造成有效伤害
区域净化 → 限制灰蛾重新聚集
```

---

# 四、隐喻能力系统

这是蝴蝶镇最有辨识度的程序系统，但不要把每个隐喻写成完全不同的硬编码玩法。

建议设计一个统一接口：

```cpp
class IMetaphorTargetInterface
{
    CanReceiveMetaphor();
    ApplyMetaphorEffect();
    RemoveMetaphorEffect();
    GetMetaphorResponse();
};
```

能力基类：

```text
UGameplayAbility_MetaphorBase
├── GA_ButterflySnap
├── GA_Thread
├── GA_Echo
├── GA_Name
├── GA_Bloom
└── GA_Reflection
```

Vertical Slice 实际必须完成的能力建议只有三个：

## 1. Butterfly Snap

需要支持：

- 搜索附近黄色蝴蝶
- 目标筛选
- 蝴蝶从当前环境位置飞向目标
- 清除灰蛾层
- 显露弱点
- 激活花粉、钟声或信件等机关
- 创建短时间净化区域
- 无蝴蝶时不能凭空释放

核心不是生成一发黄色导弹，而是建立：

```text
环境中的蝴蝶资源
    ↓
响应玩家召唤
    ↓
沿路径飞行
    ↓
对目标施加净化效果
```

建议将逻辑蝴蝶与视觉蝴蝶分离：

- `AButterflySwarmManager` 管理数量和可用性
- Niagara 负责大规模视觉表现
- 少量关键蝴蝶使用 Actor 或轻量对象
- Gameplay Ability 负责能力判定
- Targeting System 或自定义 Target Actor 负责锁定目标

## 2. Thread

用于：

- 信件与收件人连接
- 照片与居民连接
- 两个记忆节点连接
- 显示关系网络
- 修复被切断的仪式路径

程序上需要一个小型图结构：

```cpp
FMemoryNode
{
    NodeId;
    NodeType;
    Tags;
    Connections;
    CurrentState;
}
```

Thread 不是简单画一条线，而是改变图中的连接状态：

```text
Unresolved → Candidate → Connected → Validated
```

## 3. Echo 或 Reflection

二选一先实现。

我更建议 Slice 先做 **Echo**：

- 扫描地点残留记忆
- 播放空间音频
- 显示记忆残影
- 提供仪式顺序线索
- 暂时显示不可见交互物

这样能直接服务所有区域。

---

# 五、交互与调查系统

需要统一的 Interaction Framework。

所有可交互物实现：

```cpp
IInteractableInterface
{
    CanInteract();
    GetInteractionPrompt();
    BeginInteraction();
    CancelInteraction();
    CompleteInteraction();
}
```

支持以下交互类型：

```text
Instant
Hold
Timed
Sequence
Choice
MetaphorRequired
ItemRequired
WorldStateRequired
```

调查物还需要：

- 自动聚焦
- 轮廓高亮
- UI 提示
- 调查镜头
- 物件旋转查看，可选
- 线索登记
- 与 Memory Node 绑定
- 再次调查时显示不同内容

不要为花、信、照片、钟、门分别写独立输入逻辑。它们应该只是不同的 Data Asset 配置。

---

# 六、记忆节点与世界关系图

这是 Yellow Rain 项目非常值得做成通用系统的部分。

将每个关键人物、地点、物品和事件表示为 `Memory Node`：

```text
Person
Location
Object
Event
Emotion
HistoricalRecord
```

每个节点有：

```text
隐藏
已发现
部分理解
已连接
已恢复
被扭曲
```

例如邮局：

```text
未寄出的信
 ├── 来自：旧庄园女主人
 ├── 目标：钟楼管理员
 ├── 地址：被灰蛾抹除
 └── 关联事件：最后一次约会
```

这个系统可以同时驱动：

- 任务进度
- Thread 解谜
- 日志 UI
- NPC 对话变化
- 环境改变
- 最终战支援机制
- 存档

这是比传统“收集 5 封信”更符合项目主题的程序基础。

---

# 七、区域仪式系统

这是蝴蝶镇最重要的系统。

建议建立：

```cpp
ARitualController
URitualStep
URitualCondition
URitualAction
```

一个仪式由多个步骤组成：

```text
Inactive
Discoverable
Investigating
Ready
Active
Interrupted
Completed
Purified
```

每一步由条件和结果构成：

```text
Step 1
条件：找到两株存活黄玫瑰
结果：开放花粉路线

Step 2
条件：激活三处通风窗
结果：风开始流动

Step 3
条件：保护蝴蝶完成授粉
结果：区域净化
```

建议数据化：

```cpp
USTRUCT()
struct FRitualStepDefinition
{
    FGameplayTag StepTag;
    TArray<URitualCondition*> Conditions;
    TArray<URitualAction*> CompletionActions;
    bool bCanFail;
    bool bResetOnFailure;
};
```

通用条件包括：

```text
ActorActivated
EnemiesDefeated
ObjectPlaced
MemoryConnected
PlayerInsideArea
AbilityApplied
SequenceCompleted
TimerSurvived
NPCReachedDestination
WorldStateMatched
```

通用结果包括：

```text
ActivateActor
ChangeDataLayer
SpawnManifestation
StartSequence
EnableNiagara
UpdateMemoryNode
GrantAbility
SetGameplayTag
StartCombatEncounter
```

这样五个区域就不是五套孤立代码，而是同一套框架下不同的规则组合。

---

# 八、五个区域各自需要的专用系统

## 1. 花房

核心系统：

- 植物状态
- 花粉节点网络
- 蝴蝶生成与迁移
- 灰蛾感染
- 保护事件
- 花朵恢复
- 授粉完成度

建议把花朵状态定义为：

```text
Dead
Withered
Dormant
Blooming
Pollinated
Corrupted
```

花粉路线可以使用节点图，而不是完全依赖真实昆虫 AI。

```text
FlowerNode A → WindNode → FlowerNode B → ButterflyNest
```

程序判定走逻辑图，Niagara 表现飞行和花粉。

## 2. 钟楼

核心系统：

- 风向和风力状态
- 可开关窗户
- 钟摆物理或伪物理
- 钟声传播
- 声波净化范围
- 灰蛾对机械结构的干扰
- 定时节奏机制

钟摆不建议完全依赖 Chaos 物理完成关键判定，容易产生不可控误差。

更稳妥的方式是：

- 程序维护标准化相位 `0—1`
- 动画或物理负责表现
- 在指定相位触发敲钟
- 玩家操作改变速度和振幅

## 3. 葡萄园

核心系统：

- 双人记忆影子
- 路径跟随
- 玩家保护和引导
- 灰蛾擦除进度
- 气味或花香区域
- 两个影子同步条件

记忆影子建议使用 Spline 路径和状态机：

```text
Waiting
Walking
Interrupted
Lost
Reunited
Completed
```

不用一开始做复杂自由寻路。为了保证演出和关卡可控，关键路线优先使用 Spline。

## 4. 邮局

核心系统：

- 信件数据库
- 地址碎片
- Thread 连线
- 投递目标
- 错误连接反馈
- 房屋与居民状态更新
- 信件飞行路径或视觉轨迹

这是最适合使用 Memory Graph 的区域。

需要支持：

```text
一封信 → 多个候选人
一个地址 → 多段缺失信息
照片、签名、邮戳 → 作为推理证据
```

不要只做成连线小游戏。玩家应通过环境信息减少候选项。

## 5. 庄园

核心系统：

- 过去 / 现在双世界
- 昼夜状态
- 记忆事件顺序
- 场景物件版本切换
- 时间状态校验
- 事件重建

推荐使用：

- Data Layers：切换过去和现在的环境版本
- Level Sequence：关键记忆演出
- Memory Timeline：管理事件顺序
- Ritual Controller：判断重建是否正确

Data Layers 很适合处理同一地点在不同时间或完成任务前后的场景版本。官方也明确将其用于不同场景状态、昼夜和任务完成后的世界变化。:chatgpt-content-reference{index="4"}

---

# 九、Manifestation 敌人与 AI 系统

## 1. 敌人类型

Vertical Slice 不需要十几种敌人。建议先做四类：

```text
Moth Cluster
功能：覆盖、干扰、遮蔽弱点

Hollow Resident
功能：近战压力、表现情感空洞

Memory Distortion
功能：远程攻击、制造假目标

Grey Wing Fragment
功能：Boss 机制预演
```

## 2. AI 架构

建议使用：

- `AIController`
- StateTree
- EQS 或简单空间查询
- Gameplay Tags
- Smart Objects，用于居民日常行为
- Perception，用于发现玩家

StateTree 是层级状态机，结合了 Behavior Tree 的选择逻辑和状态机的状态、转换结构，适合组织 Manifestation 的战斗状态。:chatgpt-content-reference{index="5"}

例如：

```text
Root
├── Dormant
├── Investigate
├── Combat
│   ├── Approach
│   ├── Attack
│   ├── Reposition
│   ├── CoverWeakpoint
│   └── RetreatToMoths
├── Staggered
└── Purified
```

居民可以使用 Smart Objects 执行：

- 坐下
- 看信
- 浇花
- 站在钟楼下
- 在邮局排队
- 与其他居民保持功能性交互

Smart Objects 自带预约思路，可以避免多个 NPC 同时占用一个行为点。:chatgpt-content-reference{index="6"}

## 3. 是否使用 Mass

蝴蝶镇 Vertical Slice **不建议一开始把所有 NPC 都迁到 Mass**。

Mass 适合：

- 大量远景居民
- 大规模蝴蝶或灰蛾的逻辑群体
- 低精度背景活动
- LOD 化的人群表现

UE5.8 对 Mass 的并行创建、信号和内存结构进行了较大更新，但它仍然会增加项目架构复杂度。:chatgpt-content-reference{index="7"}

当前建议：

```text
关键 NPC：Actor + StateTree
战斗敌人：Actor + GAS + StateTree
远景人群：后期再考虑 Mass
蝴蝶视觉：Niagara
关键蝴蝶交互：Actor 或逻辑节点
```

---

# 十、蝴蝶与灰蛾群体系统

这是技术表现重点。

不要生成几千个真实 Actor。

建议分三层：

## 逻辑层

```text
SwarmId
Population
Purity
CurrentArea
Target
BehaviorState
```

## 中距离表现层

- Niagara GPU 粒子
- 吸引点
- 排斥点
- Spline
- Vector Field
- 目标位置 Data Interface

## 近距离关键层

少量 Actor：

- 最后一只落在指尖的黄色蝴蝶
- 可交互蝴蝶
- Boss 弱点附近蝴蝶
- 关键演出蝴蝶

Niagara 是 UE 的主要实时特效系统，适合让技术美术创建可配置模块和复杂粒子行为。:chatgpt-content-reference{index="8"}

需要实现一个：

```cpp
AButterflySwarmManager
```

负责：

- 当前区域黄色蝴蝶数量
- 灰蛾同化率
- 生成点
- 迁移目标
- Butterfly Snap 可用数量
- 净化后恢复速度
- 与 Niagara 参数同步

示例：

```text
YellowPopulation = 0—100
GreyPopulation = 0—100
PurificationLevel = 0—1
```

世界状态和视觉参数都由这个 Manager 驱动，而不是直接数 Niagara 粒子。

---

# 十一、区域状态和世界变化系统

蝴蝶镇必须让玩家明显看到净化后的变化。

每个区域维护：

```text
Unknown
Corrupted
Investigated
RitualActive
Purified
```

区域状态变化时统一触发：

- 切换 Data Layer
- 更改灯光和雾
- 改变后处理
- 切换材质参数
- 恢复居民对话
- 开启蝴蝶生成
- 修改音乐层
- 解锁快速路径
- 更新最终 Boss 支援项

建议建立：

```cpp
UWorldStateSubsystem
```

使用：

```text
GameplayTag → Variant
```

例如：

```text
World.ButterflyTown.Greenhouse.Purified = true
World.ButterflyTown.Clocktower.Purified = true
World.ButterflyTown.PostOffice.Purified = false
```

不要让各个 Actor 彼此直接引用。Actor 监听 WorldState 的变化。

---

# 十二、最终 Boss：Grey Wing 系统

最终 Boss 的重点不是复杂招式数量，而是让前面五个区域的成果进入战斗。

需要：

## 1. Boss 聚合形态

```text
Dispersed
WingForm
Shielded
Exposed
Fragmented
Reforming
Transforming
Purified
```

Boss 可以没有传统骨骼角色形态，而是由：

- Niagara 灰蛾
- 少量核心碰撞体
- 隐形逻辑 Actor
- 动态弱点
- 场地控制器

共同构成。

## 2. 区域支援管理器

建立：

```cpp
ABossSupportDirector
```

根据区域状态启用能力：

```text
花房净化
→ 周期生成黄色蝴蝶补给

钟楼净化
→ 周期钟声打断 Boss 聚合

葡萄园净化
→ 气味区域吸引黄色蝴蝶

邮局净化
→ 信件轨迹标记安全路径或弱点

庄园净化
→ 短暂显示 Boss 的真实核心
```

## 3. 战斗胜利条件

不是：

```text
Boss HP == 0
```

而是：

```text
GreyMothMass 降低
YellowButterflyCoverage 提升
BossMemoryTruth 被完整显露
最终净化仪式完成
```

可以保留 Boss 血条，但应改成更符合世界观的指标：

```text
Cohesion / 聚合度
Oblivion / 遗忘度
```

最终阶段：

```text
聚合度归零
→ Grey Wing 无法保持翅膀形态
→ 玩家执行最终 Butterfly Snap
→ 全镇蝴蝶共同响应
→ 灰蛾转化
```

---

# 十三、任务、对话与叙事状态

需要一个轻量但数据驱动的任务系统：

```text
Quest
Objective
Condition
Reward
WorldStateChange
```

目标类型至少支持：

```text
Discover
Interact
Defeat
ConnectMemory
CompleteRitualStep
ReachLocation
Protect
Follow
Observe
```

NPC 对话条件：

```text
区域是否净化
玩家是否发现某段记忆
是否收到信
仪式进行到哪一步
Boss 是否出现
```

对话不要直接硬编码在 Widget 中。至少使用 Data Asset 管理：

```text
Speaker
Text
Conditions
NextNode
Event
VoiceAsset
```

对 Vertical Slice 来说，不必先做完整分支叙事编辑器，但必须支持条件分支和事件回调。

---

# 十四、演出与镜头系统

蝴蝶镇的开场花园演出是核心卖点，需要支持：

- Gameplay 与 Sequencer 平滑切换
- 玩家位置校准
- 演出期间输入限制
- Niagara 事件同步
- 能力授予
- 演出中断保护
- 跳过演出
- 跳过后的状态补偿
- 存档恢复

关键原则：

> Sequencer 负责表现，Gameplay 系统负责最终状态。

不要让“黄玫瑰枯萎”“玩家获得 Butterfly Snap”只存在于 Sequence 的轨道中。

应由 Gameplay Event 触发：

```text
Event.Cinematic.Garden.MothsEmerge
Event.Cinematic.Garden.ButterflyLands
Event.Ability.ButterflySnap.Granted
```

Sequence 只是调用事件。

---

# 十五、UI 系统

Vertical Slice 必须有：

- 生命与基础资源
- Butterfly Snap 可用状态
- 锁定目标
- 弱点状态
- 交互提示
- 仪式步骤
- 区域净化状态
- Memory Graph / 记忆日志
- 字幕
- Boss 特殊状态条
- 设置菜单
- 死亡和检查点

仪式 UI 不要写成传统任务清单：

```text
0/3 拉动开关
```

可以显示为玩家逐渐理解规则：

```text
风尚未进入塔内
钟摆仍缺少推动力
灰蛾正在吞噬钟声
```

但底层仍然是结构化 Objective。

---

# 十六、存档和检查点系统

必须尽早做，否则五个区域状态很快失控。

存档至少保存：

```text
玩家位置和检查点
已解锁能力
区域净化状态
仪式步骤
Memory Node 状态
收集线索
NPC 状态
Boss 进度
设置
```

建议只保存稳定 ID，不直接保存 Actor 指针。

每个可持久化 Actor：

```cpp
ISaveableInterface
{
    GetPersistentId();
    CaptureState();
    RestoreState();
}
```

需要检查点：

- 进入区域前
- 仪式开始前
- 区域 Boss 前
- 区域净化后
- 最终 Boss 各阶段之间，视难度决定

必须测试：

- 仪式进行一半退出
- Sequence 中退出
- Boss 过程中退出
- 净化后重新加载
- 重复进入区域
- Actor 尚未流送加载时恢复存档

---

# 十七、音频系统

程序需要支持分层音乐和世界状态驱动音频：

```text
正常环境层
灰蛾污染层
调查层
仪式层
战斗层
净化层
记忆恢复层
```

钟楼尤其需要：

- 钟声传播
- 空间混响
- 灰蛾遮蔽音效
- 净化后声场变化

建议建立 Audio State Manager，通过 Gameplay Tags 或 World State 驱动 MetaSound / 音频参数。

---

# 十八、关卡加载与地图组织

蝴蝶镇只有一个 Vertical Slice 时，不必为了“未来开放世界”过度设计。

可以选择：

## 方案 A：单 Persistent World + Data Layers

适合：

- 镇子整体连续
- 各区域距离不远
- 过去 / 现在切换
- 净化前 / 净化后切换

## 方案 B：主镇 + 独立区域 Level Instance

适合：

- 各区域较独立
- 团队并行制作
- 庄园有复杂时间版本

World Partition 是自动流送和世界数据管理系统，但对中小型单镇 Slice，并不是必须依赖它才能完成。:chatgpt-content-reference{index="9"}

我的建议是：

> 使用 World Partition 项目模板，但保持流送结构简单；主要依赖 Data Layers 表达污染前后和记忆版本，不要一开始创建复杂 Runtime Grid。

---

# 十九、调试工具

这个项目系统状态很多，不做调试工具会非常痛苦。

至少制作一个开发者面板：

```text
Teleport To Area
Set Area State
Complete Current Ritual Step
Reset Ritual
Grant Metaphor Ability
Spawn Manifestation
Set Butterfly Population
Set Moth Population
Reveal All Memory Nodes
Start Boss Phase
Save / Load Slot
```

还需要屏幕调试信息：

```text
Current Area
Current Ritual State
Active Gameplay Tags
World State Flags
Butterfly Count
Moth Count
Boss Cohesion
```

为仪式系统建立可视化：

- 节点是否满足
- 哪个条件未完成
- 当前步骤为什么无法前进
- 哪个 Actor 发出了事件

这个工具的优先级比“再增加一种敌人”更高。

---

# 二十、建议的开发顺序

## 阶段 1：灰盒核心循环

先完成：

1. 玩家移动、相机和交互
2. 一套普通攻击
3. 一个基础敌人
4. Butterfly Snap
5. 灰蛾护甲和弱点显露
6. 简单仪式控制器
7. 区域净化状态
8. 存档

验证：

```text
调查花朵
→ 激活三个节点
→ 防守蝴蝶
→ 清灰蛾
→ 攻击弱点
→ 区域净化
```

## 阶段 2：花房完整制作

只把花房做到接近成品：

- 完整探索
- Echo
- Butterfly Snap 获取演出
- 花粉循环
- 区域战
- 净化前后变化
- UI
- 音频
- 存档

花房是对所有核心系统的第一次验收。

## 阶段 3：验证仪式框架复用

用同一框架快速搭：

- 钟楼
- 邮局

如果它们仍需大量复制粘贴，说明 Ritual System 抽象不够好。

## 阶段 4：记忆与护送

完成：

- 葡萄园双影系统
- Memory Graph
- Thread
- NPC 状态变化

## 阶段 5：庄园和最终 Boss

最后再做：

- 过去 / 现在切换
- 记忆时间线
- Boss Support Director
- Grey Wing 聚合战斗
- 全镇机制汇总

---

# 二十一、Vertical Slice 必做与暂缓项

## 必做

- 玩家控制和基础动作
- 普通战斗
- GAS 属性与能力
- Butterfly Snap
- Echo 或 Thread，至少再做一个
- 交互调查框架
- Memory Node
- Ritual Controller
- 区域 World State
- Manifestation AI
- 蝴蝶 / 灰蛾逻辑管理器
- Niagara 群体表现
- Data Layer 场景变化
- 任务与条件对话
- Sequencer Gameplay Event
- 存档与检查点
- 最终 Boss 支援复用
- 调试面板

## 暂缓

- 完整开放世界框架
- 多人联机
- 大规模 Mass 人群
- 程序化生成整个镇子
- 十几种武器
- 复杂装备和掉落
- 完整技能树
- 动态昼夜循环
- 全物理钟摆
- 通用可视化剧情编辑器
- 大规模破坏系统
- 高复杂度 NPC 日程模拟

---

# 推荐的最终技术组合

```text
玩家与敌人能力：
GAS + Gameplay Tags

输入：
Enhanced Input

敌人 AI：
StateTree + AI Perception

NPC 环境行为：
Smart Objects + StateTree

区域机制：
自定义 Ritual Framework

记忆关系：
Memory Graph System

世界变化：
World State Subsystem + Data Layers

蝴蝶和灰蛾：
逻辑 Manager + Niagara

关键演出：
Sequencer + Gameplay Events

场景组织：
World Partition 简单配置 + Data Layers

数据配置：
Primary Data Assets

持久化：
SaveGame + Persistent ID Interface

UI：
Common UI 或标准 UMG
```

其中真正决定蝴蝶镇是否成立的，不是 GAS 或 StateTree，而是这四个自研系统：

1. **Ritual System：恢复被破坏的循环**
2. **Memory Graph：人物、物品和历史之间的联系**
3. **World State：净化真正改变镇子**
4. **Swarm System：黄色蝴蝶与灰蛾的数量、迁移和转化**

其余系统都应该服务于这四个核心，而不是各自扩张成独立的大型技术工程。

## 2. 我对你的Memory Graph和World State的设计很感兴趣，似乎像网状叙事，详细说说你的框架方案的实现计划

### 用户需求与修订

我对你的Memory Graph和World State的设计很感兴趣，似乎像网状叙事，详细说说你的框架方案的实现计划

### 设计展开

你理解得对，但我会把它定义得更精确一些：

> **Memory Graph 不是“剧情分支树”，而是玩家逐渐建立起来的世界认知网络。World State 不是任务变量表，而是世界当前事实的唯一可信来源。**

两者之间再加一层 **Narrative Rule Engine**：

纯文本`玩家行为 / 战斗 / 调查 / 仪式
                │
                ▼
        Memory Graph 发生变化
        World State 发生变化
                │
                ▼
       Narrative Rule Engine
       检查新成立的叙事条件
                │
       ┌────────┴────────┐
       ▼                 ▼
揭示新的记忆关系      改变物理世界
开放对话/线索         NPC、环境、敌人、Data Layer`

最终形成的不是：

纯文本`选择 A → 剧情 A
选择 B → 剧情 B`

而是：

纯文本`玩家知道了哪些事实
+ 玩家以什么顺序知道
+ 玩家恢复了哪些世界循环
+ 人物现在记得什么
= 当前能够自然发生的剧情`

---

# 一、总体框架：三个核心系统

建议拆成三个相互独立的 Subsystem：

纯文本`UMemoryGraphSubsystem
    管理玩家认知、线索、人物、事件和关系

UWorldStateSubsystem
    管理世界真实状态、区域状态和对象状态

UNarrativeRuleSubsystem
    监听前两者的变化并执行叙事规则`

UE 的 Subsystem 会按照对应生命周期自动实例化，也能暴露给蓝图，因此很适合承担这种不应绑定在某个关卡 Actor 上的全局系统。[Epic Games Developers+1](https://dev.epicgames.com/documentation/unreal-engine/programming-subsystems-in-unreal-engine?utm_source=chatgpt.com)

我建议进一步把 World State 分成两层：

纯文本`UGameInstanceSubsystem
    保存跨地图、跨关卡的权威状态

UWorldSubsystem
    将权威状态投射到当前加载世界`

具体类可以是：

纯文本`UMemoryGraphSubsystem        : UGameInstanceSubsystem
UWorldStateSubsystem         : UGameInstanceSubsystem
UNarrativeRuleSubsystem      : UGameInstanceSubsystem

UWorldStatePresentationSubsystem : UWorldSubsystem`

这样即使以后从蝴蝶镇进入大城市，Memory Graph 和 World State 仍然存在，而当前地图里的灯光、Data Layer、NPC 和特效则由 Presentation Subsystem 负责应用。

---

# 二、最关键的设计：把“客观真相”和“玩家认知”分开

Memory Graph 最好不是一张图，而是逻辑上的两张重叠图。

## 1. Canonical Graph：世界真实发生过什么

这是编剧和设计师创作的完整真相。

例如蝴蝶镇中：

纯文本`人物：艾琳
人物：罗曼
地点：庄园花园
物品：未寄出的信
事件：最后一次相会
事件：婚礼
情感：仍未结束的爱情`

真实关系可能是：

纯文本`艾琳 --写下--> 未寄出的信
未寄出的信 --寄给--> 罗曼
艾琳 --在此遇见--> 罗曼
最后一次相会 --发生于--> 庄园花园
婚礼 --掩盖了--> 最后一次相会
灰蛾 --吞噬了--> 镇民对相会的记忆`

这张图玩家一开始看不到。

## 2. Player Knowledge Graph：玩家目前知道什么

玩家最初可能只知道：

纯文本`发现一封没有地址的信
发现一张被撕掉一半的照片
听见钟楼附近有人说“她没有赴约”`

玩家图里只有：

纯文本`未寄出的信 --可能属于--> 某位女性
照片中的男人 --可能是--> 收信人
钟楼 --可能关联--> 某次约会`

随着调查，边会经历状态变化：

纯文本`Unknown
Suspected
Confirmed
Rejected
Restored`

所以玩家看到的不是简单的“线索已收集”，而是一张不断修正的认知网络。

---

# 三、Memory Node 的数据结构

建议每个节点由一个静态定义和一个运行时状态组成。

## 静态定义

C++`UENUM(BlueprintType)
enum class EMemoryNodeType : uint8
{
    Person,
    Place,
    Object,
    Event,
    Testimony,
    Emotion,
    HistoricalRecord,
    Metaphor
};

UCLASS(BlueprintType)
class UMemoryNodeDefinition : public UPrimaryDataAsset
{
    GENERATED_BODY()

public:
    UPROPERTY(EditDefaultsOnly)
    FName NodeId;

    UPROPERTY(EditDefaultsOnly)
    EMemoryNodeType NodeType;

    UPROPERTY(EditDefaultsOnly)
    FText DisplayName;

    UPROPERTY(EditDefaultsOnly)
    FText Description;

    UPROPERTY(EditDefaultsOnly)
    FGameplayTagContainer SemanticTags;

    UPROPERTY(EditDefaultsOnly)
    TSoftObjectPtr<UTexture2D> Icon;

    UPROPERTY(EditDefaultsOnly)
    TArray<FName> RelatedActorIds;
};`

UPrimaryDataAsset 可以由 Asset Manager 管理，并支持 Primary Asset ID 和资源包加载，因此适合存储需要稳定 ID、可引用资源、能够按区域加载的叙事定义。[Epic Games Developers](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/PrimaryDataAsset?application_version=5.4&utm_source=chatgpt.com)

例如：

纯文本`DA_Memory_Person_Elena
DA_Memory_Object_UnsentLetter
DA_Memory_Event_LastMeeting
DA_Memory_Place_ManorGarden`

## 运行时状态

C++`UENUM(BlueprintType)
enum class EMemoryDiscoveryState : uint8
{
    Hidden,
    Glimpsed,
    Discovered,
    Understood,
    Restored
};

USTRUCT(BlueprintType)
struct FMemoryNodeRuntime
{
    GENERATED_BODY()

    UPROPERTY(SaveGame)
    FName NodeId;

    UPROPERTY(SaveGame)
    EMemoryDiscoveryState DiscoveryState;

    UPROPERTY(SaveGame)
    float Certainty = 0.0f;

    UPROPERTY(SaveGame)
    FGameplayTagContainer RuntimeTags;

    UPROPERTY(SaveGame)
    TArray<FName> EvidenceIds;
};`

静态定义不存入 SaveGame，SaveGame 只记录：

纯文本`NodeId
当前认知状态
确定度
已获得证据
临时状态`

这样修改节点文本和图片时，不需要迁移整个存档。

---

# 四、Memory Edge：关系才是系统核心

节点本身只是资料库。真正产生网状叙事的是边。

## 边的类型

不要只用一个字符串表示关系。建议定义稳定的 Gameplay Tags：

纯文本`Memory.Relation.Wrote
Memory.Relation.AddressedTo
Memory.Relation.MetAt
Memory.Relation.MarriedTo
Memory.Relation.RememberedBy
Memory.Relation.ForgottenBy
Memory.Relation.Contradicts
Memory.Relation.Corroborates
Memory.Relation.Caused
Memory.Relation.Concealed
Memory.Relation.Symbolizes
Memory.Relation.TransformedInto`

Gameplay Tags 是层级化标签，可以用于分类、匹配和过滤，非常适合作为关系类型、状态类型和规则查询条件。[Epic Games Developers+1](https://dev.epicgames.com/documentation/unreal-engine/using-gameplay-tags-in-unreal-engine?utm_source=chatgpt.com)

边结构：

C++`UENUM(BlueprintType)
enum class EMemoryEdgeState : uint8
{
    Hidden,
    Available,
    Suspected,
    Confirmed,
    Rejected,
    Restored
};

USTRUCT(BlueprintType)
struct FMemoryEdgeDefinition
{
    GENERATED_BODY()

    UPROPERTY(EditDefaultsOnly)
    FName EdgeId;

    UPROPERTY(EditDefaultsOnly)
    FName SourceNodeId;

    UPROPERTY(EditDefaultsOnly)
    FName TargetNodeId;

    UPROPERTY(EditDefaultsOnly)
    FGameplayTag RelationTag;

    UPROPERTY(EditDefaultsOnly)
    bool bDirected = true;

    UPROPERTY(EditDefaultsOnly)
    TArray<FName> RequiredEvidenceIds;
};`

例如：

纯文本`Edge.Letter.WrittenBy.Elena
Source = Memory.Object.UnsentLetter
Target = Memory.Person.Elena
Relation = Memory.Relation.WrittenBy`

方向应保持统一：

纯文本`信件 --WrittenBy--> 艾琳`

不要有时写：

纯文本`艾琳 --Wrote--> 信件`

否则规则查询会越来越混乱。可以在 UI 层反向显示文本，但数据层最好确定一套规范。

---

# 五、Thread 能力如何操作 Memory Graph

Thread 不应该直接修改 Canonical Graph。

它修改的是玩家图中的“关系假设”。

玩家选中一封信和一名居民：

纯文本`未寄出的信
       │
       │ Thread
       ▼
钟楼管理员`

系统创建一条 Proposal：

C++`USTRUCT(BlueprintType)
struct FMemoryConnectionProposal
{
    GENERATED_BODY()

    FName SourceNodeId;
    FName TargetNodeId;
    FGameplayTag ProposedRelation;
    TArray<FName> SupportingEvidence;
};`

然后交给 Memory Graph 验证。

## 验证结果

### 正确但证据不足

纯文本`Suspected`

系统给予正反馈，但不会完全确认：

纯文本`“纸张上的钟油气味，似乎与钟楼有关。”`

### 正确且证据充分

纯文本`Confirmed`

触发新记忆：

纯文本`信件确实写给钟楼管理员`

### 错误但合理

纯文本`Rejected`

不是简单显示“答案错误”，而是说明矛盾：

纯文本`“照片中的日期晚于信件封存日期，这个人不可能是收信人。”`

### 错误且没有逻辑依据

不创建持久关系，只播放弱反馈。

这里的重点是：

> 玩家不是在一个 UI 面板里猜谜，而是在用调查获得的证据修正世界模型。

---

# 六、Memory Graph Subsystem 的职责

建议 API 保持非常严格，不允许外部系统直接操作底层 Map。

C++`UCLASS()
class UMemoryGraphSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintCallable)
    bool DiscoverNode(FName NodeId, FName SourceId);

    UFUNCTION(BlueprintCallable)
    bool AdvanceNodeState(
        FName NodeId,
        EMemoryDiscoveryState TargetState,
        FName ReasonId);

    UFUNCTION(BlueprintCallable)
    bool AddEvidence(FName NodeId, FName EvidenceId);

    UFUNCTION(BlueprintCallable)
    bool ProposeConnection(
        const FMemoryConnectionProposal& Proposal);

    UFUNCTION(BlueprintPure)
    bool HasConfirmedEdge(
        FName SourceId,
        FGameplayTag Relation,
        FName TargetId) const;

    UFUNCTION(BlueprintPure)
    EMemoryDiscoveryState GetNodeState(FName NodeId) const;

    DECLARE_MULTICAST_DELEGATE_OneParam(
        FOnMemoryTransactionCommitted,
        const FMemoryTransaction&);

    FOnMemoryTransactionCommitted OnTransactionCommitted;
};`

外部系统只能调用语义明确的方法：

纯文本`DiscoverNode
ConfirmEdge
RejectEdge
AddEvidence
RestoreMemory`

不能直接：

C++`RuntimeNodes[NodeId].DiscoveryState = Restored;`

否则你无法追踪：

- 谁改变了状态

- 为什么改变

- 是否需要触发规则

- 是否需要存档

- 是否应该播放 UI

- 是否重复触发

---

# 七、Memory Transaction：一次变化必须是完整事务

任何一次 Memory Graph 修改都生成事务。

C++`USTRUCT()
struct FMemoryTransaction
{
    GENERATED_BODY()

    FGuid TransactionId;
    FName ReasonId;
    FName InstigatorId;

    TArray<FMemoryNodeChange> NodeChanges;
    TArray<FMemoryEdgeChange> EdgeChanges;

    int32 Revision;
};`

例如玩家通过 Echo 调查信件：

纯文本`Transaction:
    Reason = Interaction.PostOffice.ListenToLetter
    Instigator = Player

Changes:
    Letter.Hidden → Discovered
    Elena.Hidden → Glimpsed
    Letter-WrittenBy-Elena.Hidden → Available`

事务完成后，只发送一次事件：

纯文本`OnMemoryTransactionCommitted`

而不是每改变一个字段都立即触发全世界更新。

这样可以避免：

纯文本`节点更新
→ 规则触发
→ 边更新
→ 又触发规则
→ UI 刷新三次
→ NPC 对话中途改变`

---

# 八、World State 到底存什么

Memory Graph 存储“知识”，World State 存储“事实”。

例如：

纯文本`玩家知道钟楼管理员收到过一封信`

属于 Memory Graph。

纯文本`钟楼目前是否已经恢复钟声`

属于 World State。

纯文本`玩家知道黄玫瑰与某段爱情有关`

属于 Memory Graph。

纯文本`花房目前有多少可用黄色蝴蝶`

属于 World State。

建议分类如下：

纯文本`World.Region
World.Actor
World.Ritual
World.Environment
World.NPC
World.Combat
World.Narrative`

示例：

纯文本`World.Region.Greenhouse.PurificationState
World.Region.ClockTower.PurificationState
World.Region.PostOffice.PurificationState

World.Environment.ButterflyTown.WindStrength
World.Environment.ButterflyTown.YellowButterflyPopulation
World.Environment.ButterflyTown.GreyMothPopulation

World.Ritual.Greenhouse.CurrentStep
World.Ritual.Greenhouse.PollinationProgress

World.NPC.Postmaster.MemoryState
World.NPC.YoungCouple.RelationshipState

World.Narrative.GreyWing.IdentityRevealed`

Gameplay Tags 适合表达层级分类，但不建议把所有数值都编码进 Tag。

错误：

纯文本`World.ButterflyPopulation.47`

正确：

纯文本`Key   = World.Environment.YellowButterflyPopulation
Value = 47`

---

# 九、World State 的类型设计

不要使用大量分散的 Bool：

纯文本`bGreenhouseDone
bClockDone
bLetterFound
bLetterDelivered
bPostmasterRemembered
bBossStarted`

这会很快失控。

建议使用带 Schema 的类型化状态。

C++`UENUM(BlueprintType)
enum class EWorldStateValueType : uint8
{
    Bool,
    Integer,
    Float,
    Name,
    GameplayTag,
    GameplayTagContainer
};

USTRUCT(BlueprintType)
struct FWorldStateKey
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere)
    FGameplayTag Key;

    bool operator==(const FWorldStateKey& Other) const
    {
        return Key == Other.Key;
    }
};`

值可以用 FInstancedStruct 包装：

C++`USTRUCT(BlueprintType)
struct FWorldStateBoolValue
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    bool Value = false;
};

USTRUCT(BlueprintType)
struct FWorldStateIntValue
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    int32 Value = 0;
};`

World State Schema 定义每个 Key 的合法类型和默认值：

C++`USTRUCT(BlueprintType)
struct FWorldStateSchemaEntry
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere)
    FGameplayTag Key;

    UPROPERTY(EditAnywhere)
    EWorldStateValueType ValueType;

    UPROPERTY(EditAnywhere)
    FInstancedStruct DefaultValue;

    UPROPERTY(EditAnywhere)
    bool bPersistent = true;
};`

这样编辑器可以检测：

纯文本`设计师试图把 ButterflyPopulation 写成 Bool
→ 数据验证报错`

而不是运行时才发现。

---

# 十、World State Subsystem 不只是 Blackboard

World State 应该具有以下功能：

纯文本`读取状态
事务化修改状态
比较并修改
批量修改
变化监听
版本记录
存档导出
存档恢复`

核心 API：

C++`UCLASS()
class UWorldStateSubsystem : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    template<typename TValue>
    bool GetValue(FGameplayTag Key, TValue& OutValue) const;

    template<typename TValue>
    bool SetValue(
        FGameplayTag Key,
        const TValue& NewValue,
        FName ReasonId);

    bool BeginTransaction(FName ReasonId);
    bool CommitTransaction();
    void RollbackTransaction();

    bool AddInt(FGameplayTag Key, int32 Delta, FName ReasonId);
    bool AddTag(FGameplayTag Key, FGameplayTag AddedTag, FName ReasonId);

    FDelegateHandle Observe(
        FGameplayTagQuery Query,
        FWorldStateChangedDelegate Delegate);
};`

所有状态变化同样进入 Transaction：

纯文本`WorldState Transaction:
    Greenhouse.PollinationProgress: 0.75 → 1.0
    Greenhouse.PurificationState: Active → Purified
    YellowButterflyPopulation: 12 → 30
    GreyMothPopulation: 45 → 25`

这些变化应当作为一个整体提交。

---

# 十一、Memory Graph 和 World State 不应直接互相调用

这是一个容易踩的坑。

不要写成：

C++`MemoryGraphSubsystem->ConfirmEdge(...)
{
    WorldStateSubsystem->SetValue(...);
}`

也不要反过来：

C++`WorldStateSubsystem->SetPurified(...)
{
    MemoryGraphSubsystem->RevealNode(...);
}`

否则两个系统会紧密耦合。

正确做法是由第三层处理：

纯文本`Narrative Rule Engine`

Memory Graph 和 World State 只发布事务。

Narrative Rule Engine 监听：

纯文本`OnMemoryTransactionCommitted
OnWorldStateTransactionCommitted`

然后判断是否有规则成立。

---

# 十二、Narrative Rule：网状叙事真正发生的地方

每条规则由三部分组成：

纯文本`Trigger
Conditions
Effects`

例如邮局规则：

纯文本`Rule:
    Narrative.PostOffice.RestoreAddress

Trigger:
    Memory Graph Changed

Conditions:
    信件 WrittenBy 艾琳 = Confirmed
    信件 AddressedTo 罗曼 = Confirmed
    罗曼 LivedAt 钟楼旧居 = Confirmed
    邮局尚未恢复地址系统

Effects:
    Set World.PostOffice.AddressSystem = Restored
    Reveal Memory.Event.FirstDeliveredLetter
    Activate Ritual.PostOffice.Step.DeliverLetter
    Enable NPC Dialogue.Postmaster.RemembersRoman`

这不是写死的流程节点，而是一组事实条件。

玩家可能通过不同顺序满足它：

纯文本`路径 A：
先调查信件
→ 再找照片
→ 最后听钟声残响

路径 B：
先恢复钟楼
→ 钟楼管理员想起名字
→ 再回邮局调查信件

路径 C：
先在庄园发现旧地址
→ 直接锁定房屋
→ 再确认收信人`

三条路径最终都会让同一条规则成立，但沿途看到的台词、线索和推理过程不同。

这就是适合蝴蝶镇的“软网状叙事”。

---

# 十三、Rule Condition 数据结构

规则条件建议做成可组合树：

纯文本`All
├── MemoryNodeStateCondition
├── MemoryEdgeCondition
└── WorldStateCondition`

或者：

纯文本`Any
├── 已确认信件收件人
├── 已恢复钟楼管理员记忆
└── 已在庄园找到地址簿`

C++ 基类：

C++`UCLASS(Abstract, EditInlineNew)
class UNarrativeCondition : public UObject
{
    GENERATED_BODY()

public:
    virtual bool Evaluate(
        const UMemoryGraphSubsystem* MemoryGraph,
        const UWorldStateSubsystem* WorldState) const
        PURE_VIRTUAL(UNarrativeCondition::Evaluate, return false;);

    virtual void GetDependencies(
        TArray<FNarrativeDependency>& OutDependencies) const
        PURE_VIRTUAL(UNarrativeCondition::GetDependencies,);
};`

派生类：

纯文本`UNarrativeCondition_All
UNarrativeCondition_Any
UNarrativeCondition_Not

UNarrativeCondition_NodeState
UNarrativeCondition_EdgeState
UNarrativeCondition_HasEvidence
UNarrativeCondition_WorldBool
UNarrativeCondition_WorldIntCompare
UNarrativeCondition_WorldTagQuery
UNarrativeCondition_CountConfirmedEdges`

效果类：

纯文本`UNarrativeEffect_SetWorldState
UNarrativeEffect_RevealMemoryNode
UNarrativeEffect_AdvanceMemoryNode
UNarrativeEffect_ConfirmMemoryEdge
UNarrativeEffect_ActivateRitualStep
UNarrativeEffect_SendGameplayEvent
UNarrativeEffect_UnlockDialogue
UNarrativeEffect_StartSequence`

---

# 十四、不要每次扫描全部规则

假设后期有两千条 Narrative Rule。

每次玩家捡起一封信都扫描两千条规则，没有必要。

每条 Condition 应声明自己的依赖：

纯文本`这条规则依赖：
    Memory.Node.UnsentLetter
    Memory.Edge.Letter.AddressedTo.Roman
    World.PostOffice.AddressSystem`

系统初始化时构建索引：

C++`TMap<FNarrativeDependency, TArray<FName>> DependencyRuleIndex;`

当状态改变时：

纯文本`Changed:
    Memory.Edge.Letter.AddressedTo.Roman`

只检查依赖它的规则。

纯文本`改变一个节点
→ 找到 4 条受影响规则
→ 评估这 4 条`

而不是检查整个项目。

---

# 十五、规则连锁与循环保护

网状叙事很容易产生连锁：

纯文本`规则 A 揭示节点 B
→ 节点 B 使规则 C 成立
→ 规则 C 修改 World State
→ World State 使规则 D 成立`

这是正常的。

但也可能产生死循环：

纯文本`规则 A 设置 X=true
规则 B 看见 X=true 后设置 Y=true
规则 C 看见 Y=true 后再次设置 X=true`

Rule Engine 应采用“更新波次”：

纯文本`Wave 1:
    处理玩家原始行为造成的变化

Wave 2:
    处理 Wave 1 激活的规则

Wave 3:
    处理 Wave 2 激活的规则

直到：
    没有新变化`

每次规则执行必须满足：

纯文本`新值确实不同于旧值`

并记录：

纯文本`RuleId
是否已经执行
最后执行 Revision
是否允许重复`

建议规则执行策略：

纯文本`Once
OncePerChapter
OncePerRegionReset
Repeatable
RepeatableOnValueChange`

同时设定最大波次数，例如：

纯文本`MaxRuleWaves = 32`

超过后停止并输出完整依赖链，而不是让游戏卡死。

---

# 十六、World State 如何改变实际场景

World State 本身不应该知道：

纯文本`某扇门 Actor 在哪里
某个 Niagara Component 是谁
某盏灯是什么颜色`

场景中的 Actor 通过 Binding Component 监听状态。

C++`UCLASS(ClassGroup=(Narrative), meta=(BlueprintSpawnableComponent))
class UWorldStateBindingComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere)
    TArray<FWorldStateBinding> Bindings;

    virtual void BeginPlay() override;
};`

一个 Binding：

纯文本`Condition:
    World.Region.Greenhouse.PurificationState == Purified

Actions:
    Set Material Parameter "Corruption" = 0
    Activate Yellow Butterfly Niagara
    Deactivate Grey Moth Niagara
    Enable Collision on shortcut door
    Send Event to NPC StateTree`

常见 Binding Action：

纯文本`SetActorHidden
SetActorEnableCollision
SetComponentActive
SetMaterialParameter
SetLightIntensity
SetNiagaraVariable
SendGameplayEvent
SetStateTreeTag
PlayLevelSequence`

这样世界状态系统不需要引用任何具体关卡对象。

---

# 十七、Data Layer 只负责“大块场景版本”

Data Layer 很适合：

纯文本`庄园过去版本
庄园现在版本
花房污染版本
花房净化版本
最终战破坏版本`

它不适合承担每一个小物件状态。

Data Layers 可以在编辑器和运行时组织 Actor，因此适合切换大型环境版本。[Epic Games Developers+1](https://dev.epicgames.com/documentation/unreal-engine/world-partition---data-layers-in-unreal-engine?utm_source=chatgpt.com)

例如：

纯文本`DL_Greenhouse_Corrupted
DL_Greenhouse_Purified`

绑定规则：

纯文本`World.Region.Greenhouse.PurificationState == Corrupted
    DL_Greenhouse_Corrupted = Activated
    DL_Greenhouse_Purified  = Unloaded

World.Region.Greenhouse.PurificationState == Purified
    DL_Greenhouse_Corrupted = Unloaded
    DL_Greenhouse_Purified  = Activated`

但一朵花是否开花、一封信是否被拿走，不应各自建立 Data Layer。

推荐边界：

纯文本`大面积建筑、植被、废墟版本
→ Data Layer

单个门、单个机关、单个 NPC
→ WorldStateBindingComponent

材质、雾、灯光参数
→ Environment State Controller`

---

# 十八、一个完整例子：邮局如何形成网状叙事

## 初始状态

Memory Graph：

纯文本`未寄出的信：Hidden
半张照片：Hidden
罗曼：Hidden
艾琳：Hidden
旧钟楼住宅：Hidden`

World State：

纯文本`PostOffice.AddressSystem = Broken
PostOffice.RitualState = Inactive
Postmaster.MemoryState = FunctionalButEmotionless`

## 玩家调查邮局抽屉

触发：

纯文本`Discover 未寄出的信
Discover 模糊邮戳
Glimpse 某位女性`

Memory Graph：

纯文本`未寄出的信 --WrittenBy?--> 未知女性
未寄出的信 --SentFrom?--> 庄园区域`

## 玩家在葡萄园发现半张照片

图中增加：

纯文本`半张照片 --Depicts--> 罗曼
半张照片 --TakenAt--> 葡萄园`

如果玩家先完成葡萄园，照片会被直接识别。

如果没完成，罗曼节点只处于：

纯文本`Glimpsed`

## 玩家使用 Thread

玩家连接：

纯文本`未寄出的信 --AddressedTo--> 罗曼`

系统检查证据：

纯文本`照片背面笔迹
信件称呼
邮戳年份
钟楼住户记录`

只有两个证据时：

纯文本`Suspected`

三个以上时：

纯文本`Confirmed`

## 规则成立

纯文本`信件 AddressedTo 罗曼 = Confirmed
旧钟楼住宅 BelongedTo 罗曼 = Confirmed`

Narrative Rule 执行：

纯文本`Reveal 旧地址节点
Set PostOffice.AddressSystem = PartiallyRestored
Activate Ritual.PostOffice.SortingRoom`

## 物理世界变化

World State Binding：

纯文本`邮局墙上的模糊地址开始重新出现
空白信封出现文字
邮递路线在地面形成黄色轨迹
邮局职员开始喊出居民名字`

## 跨区域影响

如果钟楼已经净化：

纯文本`邮递员能听见钟声
→ 自动回忆过去的投递时间
→ 额外确认一段关系`

如果钟楼没有净化：

纯文本`玩家需要手动从旧排班表中寻找时间`

两者最终到达同一个主线事实，但经历不同。

这能产生路径差异，又不会令内容量指数增长。

---

# 十九、网状叙事不等于无限分支

你应该避免真正的完全分支：

纯文本`玩家完成区域顺序有 5! = 120 种
每一种都写独立剧情`

那不可维护。

蝴蝶镇更适合使用三种变化。

## 1. 获取路径变化

同一个事实可以通过不同线索获得。

纯文本`罗曼住在钟楼旧居`

可以来自：

纯文本`信件地址
NPC 证词
住户登记
庄园记忆`

## 2. 表达变化

事实相同，但玩家获取顺序不同，台词改变。

先知道罗曼身份：

纯文本`“这是写给罗曼的。”`

还不知道身份：

纯文本`“信上只有一个被水迹模糊的首字母。”`

## 3. 支援变化

主线最终都可完成，但玩家恢复的支线记忆越多，最终战和结局演出越完整。

纯文本`基础完成：
    黄色蝴蝶覆盖 Grey Wing

完成恋人全部记忆：
    Grey Wing 内部显露第一次相遇

恢复全部未寄信件：
    信件绕场飞行并读出名字

恢复旁观者记忆：
    镇民主动走出房屋观看净化`

所以状态组合改变的是内容丰富度和意义，而不是制造数百条完全不同的主线。

---

# 二十、Storylet：比任务节点更适合网状叙事

建议引入一个概念：

纯文本`Storylet`

一个 Storylet 是一小段可触发叙事单元：

纯文本`一个 NPC 对话
一次环境演出
一段 Echo
一场短战斗
一封信被读出
一个居民恢复名字`

它包含：

纯文本`进入条件
优先级
互斥组
执行内容
执行后效果
是否可重复`

例如：

纯文本`Storylet.Postmaster.RecognizesHandwriting

条件：
    信件已发现
    艾琳身份已确认
    邮局尚未净化
    邮局管理员记忆状态 >= Glimpsed

内容：
    管理员认出笔迹，但想不起姓名

效果：
    艾琳节点增加证据
    解锁庄园书房调查点`

另一个版本：

纯文本`Storylet.Postmaster.RemembersElena

条件：
    信件已发现
    艾琳身份已确认
    钟楼已净化
    邮局尚未净化

内容：
    钟声响起时，管理员直接说出艾琳的名字`

二者在同一互斥组中：

纯文本`Postmaster.LetterRecognition`

系统选择当前条件最完整、优先级最高的一条。

---

# 二十一、内容资源组织

建议按区域拆资源：

纯文本`/Content/YellowRain/Narrative/ButterflyTown/
├── Memory/
│   ├── People/
│   ├── Places/
│   ├── Objects/
│   ├── Events/
│   └── Emotions/
├── Graphs/
│   ├── MG_ButterflyTown_Main
│   ├── MG_Greenhouse
│   ├── MG_ClockTower
│   ├── MG_Vineyard
│   ├── MG_PostOffice
│   └── MG_Manor
├── Rules/
│   ├── NR_Greenhouse
│   ├── NR_ClockTower
│   ├── NR_Vineyard
│   ├── NR_PostOffice
│   └── NR_Manor
├── Storylets/
├── WorldState/
└── Validation/`

每个区域 Graph Asset 可以引用少量跨区域节点：

纯文本`艾琳
罗曼
最后一次相会
Grey Wing`

加载区域时合并到 Runtime Graph。

节点用稳定 NodeId 去重，而不是依赖 UObject 指针。

---

# 二十二、编辑器工具怎么做

第一阶段不要立刻写完整图编辑器。

## 第一版：Data Asset + Details 面板

先做：

纯文本`UMemoryGraphAsset
    Nodes[]
    Edges[]

UNarrativeRuleSetAsset
    Rules[]`

优点是开发快，可以先验证系统。

## 第二版：Editor Utility Widget

提供：

纯文本`搜索节点
创建节点
创建关系
检查缺失 ID
检查悬空边
显示引用它的规则
模拟节点确认
模拟 World State 变化`

## 第三版：自定义 EdGraph

当节点数量超过约一百、设计师开始频繁迷失时，再制作真正的图形编辑器：

纯文本`节点颜色代表类型
实线代表 Confirmed Canonical Edge
虚线代表可推理关系
红线代表 Contradicts
黄色代表 Metaphor`

不要过早投入数周做漂亮编辑器，却还没有验证游戏里的推理是否有趣。

---

# 二十三、必须做的数据验证

建议实现 IsDataValid()。

检查：

纯文本`节点 ID 是否重复
边的起点和终点是否存在
关系 Tag 是否合法
规则依赖是否存在
规则效果是否写入错误类型
是否有永远无法触发的 Storylet
是否有规则直接自我触发
是否有互相无限触发的规则
主线关键节点是否可到达
存档需要的状态是否标记 Persistent`

还需要一个“可达性测试”。

输入初始状态，自动模拟所有可能的合法状态推进，检测：

纯文本`最终 Boss 是否存在至少一条可解锁路径
每个区域仪式是否至少能进入 Active
关键记忆是否可能被永久锁死`

不需要模拟玩家所有行为，只需要检查规则图中是否存在满足路径。

---

# 二十四、存档设计

存档不保存整个 Graph Asset，只保存 Runtime Delta：

C++`USTRUCT()
struct FMemoryGraphSaveData
{
    GENERATED_BODY()

    UPROPERTY(SaveGame)
    int32 SchemaVersion;

    UPROPERTY(SaveGame)
    TMap<FName, FMemoryNodeRuntime> NodeStates;

    UPROPERTY(SaveGame)
    TMap<FName, EMemoryEdgeState> EdgeStates;
};

USTRUCT()
struct FWorldStateSaveData
{
    GENERATED_BODY()

    UPROPERTY(SaveGame)
    int32 SchemaVersion;

    UPROPERTY(SaveGame)
    TMap<FGameplayTag, FInstancedStruct> PersistentValues;

    UPROPERTY(SaveGame)
    TSet<FName> FiredOnceRuleIds;

    UPROPERTY(SaveGame)
    int32 Revision;
};`

加载顺序必须固定：

纯文本`1. 加载静态定义
2. 恢复 Memory Graph 状态
3. 恢复 World State
4. 恢复已执行规则记录
5. 开始 Narrative Rule Engine
6. 当前地图 Actor 注册 Binding
7. 将完整 World State 投射到场景`

不要在加载存档过程中每恢复一个变量就触发一次规则。

恢复阶段使用：

纯文本`Silent Restore`

最后再统一：

纯文本`Reconcile`

---

# 二十五、调试器是这个系统的必需品

需要一个运行时 Narrative Debugger：

纯文本`当前 Memory Revision: 103
当前 World Revision: 58

最近事务：
[103] Confirm Edge Letter -> Roman
Reason: Player.Thread
Evidence: PhotoBack, Postmark, AddressBook

激活规则：
Narrative.PostOffice.RestoreAddress

规则条件：
✓ Letter AddressedTo Roman
✓ Roman LivedAt OldClockHouse
✗ PostOffice Ritual Step 2 Completed

修改状态：
PostOffice.AddressSystem:
Broken -> Partial`

还应该支持：

纯文本`点击规则查看依赖
点击节点查看谁能揭示它
点击 World State 查看谁最后修改它
强制确认边
强制触发规则
回滚最近事务
导出叙事日志`

没有这个工具，后期会大量遇到：

纯文本`为什么 NPC 不说这句话？
为什么庄园门没有开？
为什么 Boss 没进入第二阶段？`

而你无法快速判断到底是 Memory、World State、规则还是场景 Binding 出错。

---

# 二十六、建议的实现顺序

## 第一阶段：World State 基础

先实现：

纯文本`状态 Schema
类型化 Get/Set
Transaction
变化监听
Save/Load
Debug 面板`

用一个简单场景验证：

纯文本`World.Test.DoorOpen = true
→ 门打开
→ 保存
→ 重启
→ 门保持打开`

## 第二阶段：Memory Graph 基础

实现：

纯文本`Node Definition
Edge Definition
Runtime State
Discover Node
Confirm Edge
Add Evidence
Save/Load
简单 Memory UI`

验证：

纯文本`调查信件
→ 发现两个节点
→ 生成一条 Suspected Edge
→ 获得证据
→ Edge 变为 Confirmed`

## 第三阶段：Narrative Rule Engine

实现：

纯文本`Condition
Effect
依赖索引
更新波次
Once 规则
循环保护
调试日志`

验证：

纯文本`确认信件关系
→ 自动恢复地址状态
→ 打开一扇门
→ NPC 对话改变`

## 第四阶段：场景 Binding

实现：

纯文本`Actor Binding Component
Data Layer Binding
Niagara Binding
Material Binding
StateTree Event Binding`

## 第五阶段：Thread 和 Echo

把能力接入 Memory Graph：

纯文本`Echo = 揭示节点和证据
Thread = 提议和确认边`

## 第六阶段：以邮局做完整样板

邮局最适合验证：

纯文本`调查
证据
人物关系
地址推理
跨区域条件
NPC 记忆
世界状态变化
仪式`

邮局跑通后，再把框架推广到花房、钟楼和庄园。

---

# 二十七、最重要的架构边界

最终应保持以下原则：

纯文本`Memory Graph
不知道场景中是否有一扇门

World State
不知道某段关系的文学意义

Narrative Rule
不知道门 Actor 的实例地址

Actor Binding
不知道为什么状态变成了 true`

各层只做自己的事情：

纯文本`Memory Graph：
“玩家确认了这封信寄给罗曼。”

Narrative Rule：
“确认这段关系后，邮局地址系统恢复。”

World State：
“地址系统现在是 Restored。”

Actor Binding：
“地址系统恢复时，打开这扇门并显示文字。”`

这套边界能让你以后修改叙事关系、世界逻辑或者场景表现时，不必同时重写其他两层。

对于蝴蝶镇，我建议第一个真正落地的系统样板不是最终 Boss，也不是花房，而是 **邮局的一封信、两个人、三个证据、一条可确认关系和一个随之改变的房间**。如果这个小闭环能够稳定运行、存档、重载并支持不同调查顺序，整个网状叙事框架就基本成立了。

## 3. ok让我们先关注graph的部分，graph应该不需要知道具体行为，只需要知道条件结果true/false。给出graph即网状叙事中最核心的图的部分的框架

### 用户需求与修订

ok让我们先关注graph的部分，graph应该不需要知道具体行为，只需要知道条件结果true/false。给出graph即网状叙事中最核心的图的部分的框架

### 设计展开

对。**Graph 不应该知道“开门、播放 Sequence、刷新 NPC、生成敌人”这些具体行为。**

它只做一件事：

> 接收一组叙事事实，计算其他叙事命题当前是否成立。

因此最核心的 Graph 可以定义成一个：

# Narrative Proposition Graph

## 叙事命题图

图中只有两类核心元素：

纯文本`Fact：一个可以为 True / False / Unknown 的叙事命题
Rule：根据若干 Fact 计算一个新的 Fact`

运行时结构是一张二分图：

纯文本`Fact → Rule → Fact → Rule → Fact`

例如：

纯文本`[发现信件]
       \
        AND → [确认收信人是罗曼]
       /
[发现罗曼的地址]

[确认收信人是罗曼]
       \
        AND → [邮局核心关系已恢复]
       /
[确认写信人是艾琳]`

最终节点依然只是一个事实：

纯文本`Narrative.PostOffice.CoreRelationResolved = True`

Graph 到此结束。

至于这个事实成立以后要做什么，由 Graph 外部订阅者决定。

---

# 一、Graph 最小核心模型

建议把整个框架压缩成四个概念：

纯文本`Entity
Fact
Rule
Graph Runtime`

## 1. Entity

Entity 是叙事中的稳定对象：

纯文本`Person.Elena
Person.Roman
Object.UnsentLetter
Place.ClockTower
Event.LastMeeting
Region.PostOffice`

Entity 自己没有状态，也不运行行为。

它只是一个稳定 ID。

C++`USTRUCT(BlueprintType)
struct FNarrativeEntityId
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName Value;
};`

例如：

纯文本`Person.Elena
Object.Letter_001
Event.LastMeeting`

不要让 Graph 保存：

纯文本`AActor*
UObject*
Level Sequence
Widget
Niagara System`

Graph 中只允许稳定 ID。

---

# 二、Fact：Graph 中真正的节点

一个 Fact 表示一个可以判断真假的命题。

最适合网状叙事的形式不是简单字符串，而是：

纯文本`Subject + Predicate + Object`

也就是一个三元组。

例如：

纯文本`Letter_001 --AddressedTo--> Roman
Elena      --Wrote-------> Letter_001
LastMeeting--OccurredAt--> ManorGarden
Greenhouse --IsPurified--> None`

对应的数据结构：

C++`USTRUCT(BlueprintType)
struct FNarrativeFactKey
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName SubjectId;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FGameplayTag Predicate;

    UPROPERTY(EditAnywhere, BlueprintReadOnly)
    FName ObjectId;

    bool operator==(const FNarrativeFactKey& Other) const
    {
        return SubjectId == Other.SubjectId
            && Predicate == Other.Predicate
            && ObjectId == Other.ObjectId;
    }
};`

例如：

C++`SubjectId = "Object.Letter_001"
Predicate = "Narrative.Relation.AddressedTo"
ObjectId  = "Person.Roman"`

对于只有一个对象的状态，ObjectId 可以为空：

C++`SubjectId = "Region.Greenhouse"
Predicate = "Narrative.State.IsPurified"
ObjectId  = NAME_None`

这样同一套 Fact 结构可以同时表达：

- 人物关系

- 物品归属

- 事件关系

- 区域状态

- 玩家知识

- 历史真相

- 仪式条件

---

# 三、Fact 不应该只有普通 Bool

表面 API 可以是：

C++`bool IsFactTrue(FNarrativeFactKey Key);`

但内部最好使用三值逻辑：

C++`UENUM(BlueprintType)
enum class ENarrativeTruth : uint8
{
    Unknown,
    False,
    True
};`

原因是叙事中：

纯文本`Unknown != False`

例如：

纯文本`信件是写给罗曼的`

存在三种情况：

纯文本`Unknown
玩家还不知道写给谁

False
已经有证据证明不是罗曼

True
已经确认是罗曼`

只用 Bool 会把前两种混在一起。

这会导致你无法表达：

- 尚未调查

- 证据不足

- 被明确否定

- 错误推理

- 相互矛盾的证词

所以建议：

纯文本`Graph 内部：Unknown / False / True
Gameplay 查询：通常只关心是否为 True`

API：

C++`ENarrativeTruth GetTruth(const FNarrativeFactKey& Fact) const;

bool IsTrue(const FNarrativeFactKey& Fact) const;
bool IsFalse(const FNarrativeFactKey& Fact) const;
bool IsKnown(const FNarrativeFactKey& Fact) const;`

---

# 四、Fact 的三种来源

Fact 不应该全部一样。建议区分三种类型：

C++`UENUM(BlueprintType)
enum class ENarrativeFactKind : uint8
{
    Input,
    Derived,
    LatchedDerived
};`

## 1. Input Fact

由 Graph 外部写入。

例如：

纯文本`Player --Discovered--> Letter_001
ClockTower --BellRestored--> True
Player --Observed--> RoseGarden`

Graph 不关心它是如何发生的。

可能是：

- 玩家交互

- 战斗完成

- Sequence 回调

- Ritual 完成

- SaveGame 恢复

- 测试工具设置

Graph 只收到：

C++`SetInputFact(FactKey, ENarrativeTruth::True);`

---

## 2. Derived Fact

由 Rule 自动计算。

例如：

纯文本`Letter_001 --RecipientIdentifiedAs--> Roman`

条件：

纯文本`信件已发现
AND
罗曼名字已知
AND
旧地址已确认`

只要任意输入发生变化，Graph 会重新计算。

Derived Fact 可以在 True、False、Unknown 之间变化。

适合：

纯文本`玩家当前是否满足某条件
某个 Storylet 当前是否可用
某条线索是否足够
某个区域当前是否可以进入仪式`

---

## 3. Latched Derived Fact

第一次变成 True 后永久保持 True。

例如：

纯文本`Player --Understands--> LetterRecipient
Player --Restored--> LastMeetingMemory
PostOffice --CoreRelationResolved--> True`

即使之后某个临时条件失效，也不会变回 False。

逻辑上相当于：

纯文本`Output = PreviousOutput OR CurrentCondition`

这适合叙事进度，因为已经获得的知识通常不会因为离开房间而消失。

C++`UENUM(BlueprintType)
enum class ENarrativeFactPolicy : uint8
{
    Mutable,
    MonotonicTrue
};`

---

# 五、Rule：Graph 中唯一的逻辑节点

Rule 不执行动作。

Rule 只描述：

纯文本`当输入条件成立时，输出 Fact 是什么真值`

最简单的数据结构：

C++`UENUM(BlueprintType)
enum class ENarrativeLogicOperator : uint8
{
    All,
    Any,
    Not,
    AtLeast,
    Exactly
};`

Rule：

C++`USTRUCT(BlueprintType)
struct FNarrativeRuleDefinition
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere)
    FName RuleId;

    UPROPERTY(EditAnywhere)
    ENarrativeLogicOperator Operator;

    UPROPERTY(EditAnywhere)
    TArray<FNarrativeFactKey> InputFacts;

    UPROPERTY(EditAnywhere)
    FNarrativeFactKey OutputFact;

    UPROPERTY(EditAnywhere)
    int32 RequiredCount = 1;

    UPROPERTY(EditAnywhere)
    ENarrativeFactPolicy OutputPolicy =
        ENarrativeFactPolicy::Mutable;
};`

例如：

纯文本`RuleId:
Rule.PostOffice.IdentifyRecipient

Operator:
All

Inputs:
Player Discovered Letter_001
Player Knows RomanName
Letter_001 HasAddress ClockTowerHouse

Output:
Letter_001 RecipientIdentifiedAs Roman`

---

# 六、建议使用“Fact → Rule → Fact”二分结构

不要直接做成：

纯文本`Node A → Node B → Node C`

因为你很快不知道边代表：

- AND

- OR

- 因果

- 前置

- 证据

- 时间顺序

- 推导

正确结构是：

纯文本`Fact A ─┐
        ├─ Rule X ─→ Fact C
Fact B ─┘`

例如：

纯文本`[发现信件] ─────────┐
                    │
[识别罗曼姓名] ──────┼─ ALL ─→ [信件收件人是罗曼]
                    │
[恢复旧地址] ────────┘`

这样每条逻辑都显式存在。

在 Graph Editor 中可以表现为：

纯文本`矩形：Fact
菱形：Rule
箭头：依赖关系`

---

# 七、复杂条件不要写成代码

一个 Rule 只执行一个基础运算。

例如复杂条件：

纯文本`A AND (B OR C) AND NOT D`

应该拆成：

纯文本`B ─┐
   ├─ ANY ─→ X
C ─┘

A ─┐
X ─┼─ ALL ─→ Result
D ─ NOT ────┘`

也就是：

纯文本`Rule 1:
B OR C → X

Rule 2:
NOT D → NotD

Rule 3:
A AND X AND NotD → Result`

这会让 Graph：

- 更容易调试

- 更容易可视化

- 更容易复用中间结果

- 更容易检测循环

- 更容易显示“哪个条件没有满足”

不要在一个 Rule 里塞一个任意 Blueprint 表达式。

否则 Graph 最终会退化成不可分析的脚本系统。

---

# 八、三值逻辑的求值规则

## ALL

纯文本`所有输入 True
→ True

任意输入 False
→ False

没有 False，但至少有一个 Unknown
→ Unknown`

例如：

纯文本`True AND True AND Unknown
= Unknown`

---

## ANY

纯文本`任意输入 True
→ True

所有输入 False
→ False

没有 True，但至少有一个 Unknown
→ Unknown`

例如：

纯文本`False OR Unknown
= Unknown`

---

## NOT

纯文本`NOT True    = False
NOT False   = True
NOT Unknown = Unknown`

---

## AtLeast

例如要求三个条件中至少两个成立：

纯文本`AtLeast(2, A, B, C)`

规则：

纯文本`True 数量 >= 2
→ True

即使所有 Unknown 都变成 True，也无法达到 2
→ False

其他情况
→ Unknown`

这种节点很适合：

纯文本`找到四个证据中的任意三个
恢复五个区域中的至少三个
取得三位证人的两份一致证词`

---

# 九、单一写入原则

每个 Derived Fact 最好只能有一个 Rule 负责计算。

错误结构：

纯文本`Rule A → Fact X
Rule B → Fact X
Rule C → Fact X`

这样会出现：

纯文本`A 算出 True
B 算出 False
X 到底是什么？`

正确方式：

纯文本`Rule A → Fact XA
Rule B → Fact XB
Rule C → Fact XC

XA ─┐
XB ─┼─ ANY → Fact X
XC ─┘`

也就是：

> 一个 Derived Fact 只能有一个生产者。

编译 Graph 时，如果发现多个 Rule 写入同一个 Fact，直接报错。

---

# 十、网状叙事如何产生

网状叙事不是让多个 Rule 随便写同一个结果，而是让多个路径先产生各自的中间 Fact，最后汇合。

例如“确认罗曼是收信人”可以通过两条路径。

## 路径 A：照片

纯文本`发现信件
AND
识别照片中的罗曼
AND
照片背面笔迹一致

→ RecipientPath.Photo = True`

## 路径 B：地址簿

纯文本`发现信件
AND
找到旧地址簿
AND
确认罗曼住在钟楼旧居

→ RecipientPath.AddressBook = True`

## 汇合

纯文本`RecipientPath.Photo
OR
RecipientPath.AddressBook

→ LetterRecipientIsRoman`

完整结构：

纯文本`[发现信件] ───────────┐
[识别照片中的罗曼] ────┼─ ALL ─→ [照片路径成立] ──┐
[笔迹一致] ───────────┘                         │
                                               ├─ ANY
[发现信件] ───────────┐                         │
[找到旧地址簿] ────────┼─ ALL ─→ [地址路径成立] ──┘
[罗曼住在旧居] ────────┘
                                               │
                                               ▼
                                 [收信人确认是罗曼]`

这就是 Graph 中的“网”。

不是大量独立剧情分支，而是：

纯文本`不同证据路径
→ 不同中间命题
→ 汇合成相同核心知识`

---

# 十一、把关系也视为一个 Fact

在这个框架中，不需要额外维护一套传统 Knowledge Graph。

关系本身就是一个布尔命题。

例如：

纯文本`Elena --Wrote--> Letter_001`

实际是：

C++`FNarrativeFactKey
{
    SubjectId = "Person.Elena",
    Predicate = "Narrative.Relation.Wrote",
    ObjectId  = "Object.Letter_001"
}`

真值：

纯文本`Unknown
False
True`

这样你可以用两种方式查看同一份数据。

## 语义视图

纯文本`Elena → Letter → Roman → ClockTower`

方便设计师理解人物关系。

## 逻辑视图

纯文本`Fact → Rule → Fact`

方便程序求值和调试。

底层不需要复制两份数据。

---

# 十二、Graph 定义资源

建议使用一个 UPrimaryDataAsset：

C++`UCLASS(BlueprintType)
class UNarrativeGraphAsset : public UPrimaryDataAsset
{
    GENERATED_BODY()

public:
    UPROPERTY(EditDefaultsOnly)
    FName GraphId;

    UPROPERTY(EditDefaultsOnly)
    TArray<FNarrativeFactDefinition> Facts;

    UPROPERTY(EditDefaultsOnly)
    TArray<FNarrativeRuleDefinition> Rules;
};`

Fact 定义：

C++`USTRUCT(BlueprintType)
struct FNarrativeFactDefinition
{
    GENERATED_BODY()

    UPROPERTY(EditAnywhere)
    FNarrativeFactKey Key;

    UPROPERTY(EditAnywhere)
    ENarrativeFactKind Kind;

    UPROPERTY(EditAnywhere)
    ENarrativeFactPolicy Policy;

    UPROPERTY(EditAnywhere)
    ENarrativeTruth InitialValue =
        ENarrativeTruth::Unknown;

    UPROPERTY(EditAnywhere)
    bool bExported = false;

    UPROPERTY(EditAnywhere)
    FText DebugName;
};`

bExported 表示这个 Fact 是否允许 Graph 外部监听。

例如：

纯文本`内部中间 Fact：
PostOffice.PhotoPath.Valid

导出 Fact：
PostOffice.CoreRelationResolved`

外部系统通常只关心导出 Fact。

---

# 十三、Graph Runtime

Graph Asset 是静态定义。

运行时需要单独保存：

C++`USTRUCT()
struct FNarrativeFactRuntime
{
    GENERATED_BODY()

    ENarrativeTruth CurrentValue =
        ENarrativeTruth::Unknown;

    ENarrativeTruth PreviousValue =
        ENarrativeTruth::Unknown;

    int32 Revision = 0;
};`

完整 Runtime：

C++`class FNarrativeGraphRuntime
{
public:
    TArray<FNarrativeFactRuntime> FactValues;

    TArray<FNarrativeRuleRuntime> Rules;

    TMap<FNarrativeFactKey, int32> FactIndexMap;

    TArray<TArray<int32>> DependentRulesByFact;

    TArray<int32> TopologicalRuleOrder;

    int32 CurrentRevision = 0;
};`

运行时不要反复使用字符串查找。

加载 Graph 后，将：

纯文本`FactKey`

编译成：

纯文本`int32 FactIndex`

例如：

纯文本`Object.Letter_001 AddressedTo Person.Roman
→ FactIndex 47`

之后求值全部使用数组下标。

---

# 十四、Graph Compiler

运行前应该先编译 Graph。

编译器负责：

纯文本`将 FactKey 转成 FactIndex
将 Rule 输入转成数组索引
构建依赖索引
检查单一写入
检查缺失 Fact
检查循环
计算拓扑顺序`

编译结果：

C++`USTRUCT()
struct FCompiledNarrativeRule
{
    GENERATED_BODY()

    int32 RuleIndex;
    ENarrativeLogicOperator Operator;

    TArray<int32> InputFactIndices;
    int32 OutputFactIndex;

    int32 RequiredCount;
    ENarrativeFactPolicy OutputPolicy;
};`

Graph Asset 是设计数据。

Compiled Graph 才是运行数据。

---

# 十五、增量求值，而不是每次计算整张图

当一个输入 Fact 发生改变：

纯文本`Player Discovered Letter_001
Unknown → True`

只需要重新计算依赖它的 Rule。

初始化时建立：

C++`TArray<TArray<int32>> DependentRulesByFact;`

例如：

纯文本`Fact 17 被以下 Rule 使用：
Rule 3
Rule 8
Rule 12`

更新流程：

纯文本`SetInputFact
    ↓
将 Fact 17 标记 Dirty
    ↓
找到依赖它的 Rule
    ↓
重新计算这些 Rule
    ↓
如果输出 Fact 改变
    ↓
继续计算依赖输出 Fact 的 Rule`

伪代码：

C++`void SetInputFact(int32 FactIndex, ENarrativeTruth NewValue)
{
    if (FactValues[FactIndex].CurrentValue == NewValue)
    {
        return;
    }

    FactValues[FactIndex].CurrentValue = NewValue;
    DirtyFacts.Enqueue(FactIndex);

    EvaluateDirtyGraph();
}`

求值：

C++`void EvaluateDirtyGraph()
{
    while (!DirtyFacts.IsEmpty())
    {
        int32 ChangedFactIndex;
        DirtyFacts.Dequeue(ChangedFactIndex);

        for (int32 RuleIndex :
             DependentRulesByFact[ChangedFactIndex])
        {
            ENarrativeTruth NewOutput =
                EvaluateRule(RuleIndex);

            int32 OutputIndex =
                Rules[RuleIndex].OutputFactIndex;

            if (FactValues[OutputIndex].CurrentValue != NewOutput)
            {
                FactValues[OutputIndex].CurrentValue = NewOutput;
                DirtyFacts.Enqueue(OutputIndex);
            }
        }
    }
}`

---

# 十六、必须使用事务

不要调用一次 SetInputFact 就立刻通知外部。

因为一个玩家行为可能同时改变多个 Fact：

纯文本`发现信件 = True
识别邮戳 = True
看见艾琳名字 = True`

如果逐条广播，Graph 会出现中间状态：

纯文本`先满足一半条件
→ 输出 Unknown
→ 又变 False
→ 最后变 True`

外部系统可能错误响应多次。

正确流程：

纯文本`BeginTransaction

SetInputFact A
SetInputFact B
SetInputFact C

Evaluate

CommitTransaction`

Graph 只在最终稳定后广播差异。

C++`struct FNarrativeFactChange
{
    FNarrativeFactKey Fact;
    ENarrativeTruth OldValue;
    ENarrativeTruth NewValue;
};`

Commit 后：

纯文本`Fact A: Unknown → True
Fact B: Unknown → True
Output X: Unknown → True`

外部只收到一次稳定结果。

---

# 十七、Graph 的输出不是 Action，而是 Transition

Graph 对外只发布：

纯文本`某个 Fact 的真值发生了改变`

事件结构：

C++`USTRUCT()
struct FNarrativeFactTransition
{
    GENERATED_BODY()

    FNarrativeFactKey Fact;

    ENarrativeTruth OldValue;
    ENarrativeTruth NewValue;

    int32 Revision;

    FName SourceTransactionId;
};`

Graph 外部可以监听：

C++`OnExportedFactChanged.Broadcast(Transition);`

例如：

纯文本`Fact:
PostOffice CoreRelationResolved

Transition:
Unknown → True`

至于外部怎么处理：

纯文本`World State 修改
任务推进
NPC 对话刷新
门打开
Sequence 播放`

都不是 Graph 的职责。

---

# 十八、不要让 Graph 保存行为引用

Graph Asset 中禁止出现：

纯文本`TSoftObjectPtr<ULevelSequence>
TSubclassOf<AActor>
Gameplay Ability Class
Niagara System
Dialogue Asset
World Actor Reference`

Rule 中也不应有：

纯文本`OnTruePlaySequence
OnFalseOpenDoor
OnCompleteSpawnEnemy`

Graph 只允许：

纯文本`Input Facts
Output Fact
Logic Operator
Truth Policy
Debug Metadata`

这是最重要的边界。

---

# 十九、循环应该默认禁止

例如：

纯文本`A → Rule 1 → B
B → Rule 2 → C
C → Rule 3 → A`

这种纯逻辑循环通常没有稳定含义。

例如：

纯文本`A = NOT B
B = NOT A`

可以无限振荡。

因此第一版框架建议：

> Derived Fact 之间必须形成 DAG。

Graph Compiler 执行拓扑排序，如果失败，说明存在循环，直接报错。

叙事中的“循环”不要通过逻辑环实现。

例如关系反复恶化和修复，应由外部 Input Fact 表达：

纯文本`Relationship.CurrentPhase
Cycle.Count
Ritual.ResetTriggered`

然后 Graph 重新求值。

---

# 二十、Graph 不应该处理时间

不要在 Graph Rule 中放：

纯文本`等待五秒
三天后
进入区域十分钟
钟声响起期间`

Graph 只能接收外部时间事实：

纯文本`ClockTower BellCurrentlyRinging = True
Town CurrentPhaseIsNight = True
Player StayedInGardenLongEnough = True`

时间系统负责判断。

Graph 只消费最终真假结果。

同样，Graph 不应该直接处理：

纯文本`碰撞
距离
血量
动画
交互
AI 状态`

这些都转换为 Input Fact。

---

# 二十一、建议的 Graph 分层

不要把整个 Yellow Rain 写在一张巨大图里。

推荐：

纯文本`Fact Registry
    全局统一的事实 ID

Rule Set
    每个区域自己的规则集合

Runtime Graph
    将多个 Rule Set 编译合并`

蝴蝶镇可以拆为：

纯文本`NG_ButterflyTown_Core
NG_Greenhouse
NG_ClockTower
NG_Vineyard
NG_PostOffice
NG_Manor
NG_GreyWing`

这些 Graph Asset 可以共享 Fact。

例如：

纯文本`Greenhouse YellowButterflySourceRestored`

在花房 Graph 中被产生。

在 Grey Wing Graph 中作为输入。

纯文本`花房 Graph：
授粉完成
→ YellowButterflySourceRestored

Grey Wing Graph：
YellowButterflySourceRestored
AND
Boss PhaseTwo
→ Boss ButterflySupportAvailable`

从逻辑上仍是一张大图，只是在编辑资源上模块化。

---

# 二十二、一个适合蝴蝶镇的完整核心例子

## 输入事实

纯文本`Player Discovered Letter
Player Identified RomanPhoto
Player Matched ElenaHandwriting
Player Found OldAddressBook
Player Knows RomanName
ClockTower BellRestored`

## 路径规则

纯文本`Rule.PhotoPath:

DiscoveredLetter
AND
IdentifiedRomanPhoto
AND
MatchedElenaHandwriting

→ RecipientPhotoPathValid`纯文本`Rule.AddressPath:

DiscoveredLetter
AND
FoundOldAddressBook
AND
KnowsRomanName

→ RecipientAddressPathValid`

## 汇合规则

纯文本`RecipientPhotoPathValid
OR
RecipientAddressPathValid

→ LetterAddressedToRoman`

## 更高层命题

纯文本`LetterAddressedToRoman
AND
ElenaWroteLetter

→ RelationshipElenaRomanConfirmed`

## 区域核心结果

纯文本`RelationshipElenaRomanConfirmed
AND
ClockTowerBellRestored

→ PostOfficeMemoryCanBeRestored`

整张图只输出：

纯文本`PostOfficeMemoryCanBeRestored = True`

它不知道：

- 邮局仪式怎么开始

- 谁播放台词

- 哪扇门打开

- 信件如何飞行

- 黄色蝴蝶如何出现

---

# 二十三、核心类划分

最终最小实现可以只有这些类：

纯文本`FNarrativeEntityId
FNarrativeFactKey
FNarrativeFactDefinition
FNarrativeRuleDefinition

UNarrativeGraphAsset
UNarrativeGraphCompiler
FNarrativeGraphRuntime
UNarrativeGraphSubsystem`

Subsystem API：

C++`UCLASS()
class UNarrativeGraphSubsystem
    : public UGameInstanceSubsystem
{
    GENERATED_BODY()

public:
    void LoadGraph(
        const UNarrativeGraphAsset* GraphAsset);

    void BeginTransaction(FName TransactionId);

    void SetInputFact(
        const FNarrativeFactKey& Fact,
        ENarrativeTruth Value);

    void CommitTransaction();

    ENarrativeTruth GetFact(
        const FNarrativeFactKey& Fact) const;

    bool IsFactTrue(
        const FNarrativeFactKey& Fact) const;

    FDelegateHandle ObserveFact(
        const FNarrativeFactKey& Fact,
        FNarrativeFactChangedDelegate Delegate);
};`

Graph 的核心职责保持为：

纯文本`加载定义
编译依赖
接收输入
传播真值
输出结果
记录变化`

除此之外什么都不做。

---

# 二十四、第一版应该做到什么程度

第一版不要开发自定义 Graph Editor。

先用 Data Asset 完成：

纯文本`Fact Definitions
Rule Definitions
运行时编译
增量求值
事务
三值逻辑
循环检测
Debug 输出`

用这个最小测试图验证：

纯文本`A AND B → C
C OR D → E
NOT E → F`

然后再验证邮局样板：

纯文本`不同调查路径
→ 汇合相同事实
→ 输出区域核心命题`

当这个纯逻辑内核稳定以后，再制作可视化编辑器。

最重要的设计可以浓缩为一句：

> **Graph 中的一切都是命题。关系是命题，知识是命题，区域状态也是命题；Rule 只将一组命题推导成另一个命题。具体行为永远位于 Graph 之外。**

## 4. ue商城中有没有这样的插件

### 用户需求与修订

ue商城中有没有这样的插件

### 设计展开

有接近的，但我目前没有在 **Fab（原 UE Marketplace）** 找到一款能够直接实现我们所定义的：

> **Fact → Boolean Rule → Derived Fact，支持三值逻辑、单一写入、DAG 编译和增量传播**

的现成插件。UE Marketplace 目前已经迁移为 Fab。[Unreal Engine](https://www.unrealengine.com/marketplace/en-US/?utm_source=chatgpt.com)

多数“叙事 Graph”插件实际是以下三种之一：

- 对话或任务流程图

- 有活动状态的有限状态机

- 按执行引脚向前运行的事件图

它们和我们的**声明式真值图**有本质区别。

# 最接近的选择

## 1. Logic Driver Pro

这是 Fab 上目前最接近“可以拿来二次开发”的商业插件。

它允许使用 C++ 或 Blueprint 定义自定义节点，提供节点验证、规则约束、预览模式和 PIE 断点调试；产品定位本身是一个不限定具体任务或对话格式的图形化状态机框架，并声称支持最新正式版 Unreal Engine。[Fab.com](https://www.fab.com/listings/a3e2fc1f-2aaa-49a1-bc26-4d5d38f7d82f)

### 能复用的部分

- 自定义 Graph Asset

- 节点和连线编辑器

- 自定义节点类型

- 编译验证

- 图内调试显示

- 子图和复用节点

- 设计师编辑体验

### 不符合的部分

Logic Driver 的核心仍然是：

纯文本`当前状态
→ 检查 Transition
→ 离开当前状态
→ 进入下一状态`

而我们需要的是：

纯文本`输入 Fact 改变
→ 所有相关 Rule 重新求值
→ 若输出改变，继续向下传播
→ 最终达到稳定状态`

叙事命题图可以同时有一百个 True 节点，不存在唯一的“当前活动节点”。FSM 通常强调当前状态和状态迁移。因此，直接用 Logic Driver 的状态机运行时，会让模型变得别扭。

### 判断

**适合作为原型阶段的可视化编辑框架，不适合直接作为最终真值运行时。**

比较现实的用法是：

纯文本`Logic Driver Editor
        ↓ 编译/读取
自研 Narrative Graph Runtime`

但前提是插件提供的扩展边界允许你绕开或替换其状态机语义，需要购买前仔细验证 API。

---

## 2. FlowGraph

FlowGraph 是一个开源、设计无关的 Unreal 节点图系统，专门用于游戏事件和叙事流程。它的节点是 UObject，支持自定义输入输出 Pin、运行时调试和异步节点。[GitHub](https://github.com/MothCocoon/FlowGraph)

它并不是我目前能确认的 Fab 商城产品，主要通过 GitHub 发布，采用 MIT 许可，而且仓库在 2026 年 7 月仍有更新记录。[GitHub+1](https://github.com/MothCocoon/FlowGraph?utm_source=chatgpt.com)

### 能复用的部分

- Graph Editor

- 自定义节点

- 节点连接

- 子图

- 运行时调试

- 开源代码

- 比从零写 Slate Graph Editor 成本低

### 不符合的部分

FlowGraph 的基本模型是：

纯文本`激活节点
→ 节点等待事件或执行逻辑
→ 触发输出 Pin
→ 激活下一个节点`

官方说明中也明确提到节点是异步或延迟执行的，并通过触发输出 Pin 推进流程。[GitHub](https://github.com/MothCocoon/FlowGraph)

而我们的 Rule 节点不应该“被执行”：

纯文本`Rule 永远存在
输入改变时重新计算
输出只是一个 Truth Value`

### 判断

**比任务插件更容易改，但仍需重写核心运行时语义。**

可以把 FlowGraph 当作 EdGraph 编辑器基础，保留：

纯文本`资产编辑器
节点显示
Pin 连接
复制粘贴
子图
调试绘制`

删除或绕开：

纯文本`节点激活
事件执行链
异步生命周期
输出 Pin 触发`

---

## 3. GenericGraph

GenericGraph 是一个 MIT 开源的通用图结构插件，提供自定义资产类型、类似 Behavior Tree 的资产编辑器、可扩展节点和边，并明确把对话、任务、能力系统列为潜在用途。[GitHub](https://github.com/jinyuliao/GenericGraph)

从抽象层面，它比 FlowGraph 更接近我们的需求，因为它没有强制要求节点是状态或执行事件。

### 优点

- 节点和边都可以扩展

- Graph Runtime 比较通用

- 编辑器和运行时分离

- MIT

- 适合研究自定义 EdGraph 的代码结构

### 严重问题

它的公开说明仍然将自己描述为 **UE4 插件**，扩展新 Graph 类型也偏向 C++ 使用。[GitHub](https://github.com/jinyuliao/GenericGraph)

因此对 UE5.8 来说，它更适合作为：

纯文本`参考实现`

而不是直接依赖。

移植可能涉及：

- Asset Editor Toolkit API

- Graph Schema

- Slate 节点

- ToolMenus

- UObject 指针和 GC

- UE5 编辑器模块变化

- 编译规则和 Build.cs

- Graph Pin API

### 判断

**最适合参考源码，不建议作为 Yellow Rain 的正式第三方依赖。**

---

## 4. HeartGraph

HeartGraph 是一个通用运行时节点图编辑器和查看器，核心包含 Graph、GraphNode、GraphSchema 和注册子系统，还有用于节点间数据传递的 Variant 数据系统。[GitHub](https://github.com/Drakynfly/HeartGraph)

它的抽象方向很好，但公开 README 目前只明确写了 UE5.3 和 UE5.4 支持。[GitHub](https://github.com/Drakynfly/HeartGraph)

### 判断

**结构上值得参考，但不能假定能直接在 UE5.8 中使用。**

对于你现在的目标，运行时编辑功能其实也不是必须的。你主要需要编辑器内编写 Graph，而不是让玩家在游戏运行时编辑 Graph，因此 HeartGraph 的一部分能力属于过度设计。

---

# 不建议用的插件类别

## Quest Handling System

它有 C++ 运行时、Graph Quest Editor、节点扩展、调试和存档支持。[Fab.com](https://www.fab.com/listings/b49e714b-50cc-4924-8c14-2894250a9090)

但它的核心结构仍然是：

纯文本`任务节点
→ 目标节点
→ 完成节点
→ 后续任务节点`

它在回答“任务接下来执行什么”，而我们的图回答：

纯文本`在目前事实集合下，哪些命题为真？`

强行改造后，很可能会形成大量虚假的 Quest Objective。

## Narrative Tales 等叙事套件

这类产品主要解决任务和对话生产，不是通用真值传播系统。Narrative Tales 当前还提示过版本升级导致项目需要迁移处理的问题，意味着采用完整第三方叙事框架还会引入长期升级耦合。[Fab.com](https://www.fab.com/listings/e3f81dd7-e00b-4c32-ba52-a366145b2ae6)

如果 Yellow Rain 的核心差异正是网状记忆系统，就不应让它依赖一个以传统 Quest/Dialogue 为中心的框架。

## State Machine System

这个插件提供 Gameplay Tag 状态、Condition、Graph Editor、编译验证和 PIE 调试，但运行时明确是“进入初始状态、Tick 活动状态、判断 Transition、切换状态”。[Fab.com](https://www.fab.com/listings/b63f7758-9cb1-46e6-96b3-3431216d97d6)

它是标准 Actor FSM，不是命题图。

---

# 我的实际建议

## 最适合 Yellow Rain 的方案

### 自研轻量 Runtime，编辑器先简单做

第一版不要购买一个大型叙事系统再逆着它的架构修改。

自己实现运行时：

纯文本`NarrativeGraphRuntime
├── Fact Registry
├── Three-valued Truth
├── Rule Evaluator
├── Dependency Index
├── Dirty Queue
├── Transaction
├── DAG Validation
└── Fact Transition Event`

这个 Runtime 的核心代码量其实没有想象中大。真正复杂的是编辑器，而不是求值器。

第一阶段可以用 Data Asset 数组：

C++`UPROPERTY(EditAnywhere)
TArray<FNarrativeFactDefinition> Facts;

UPROPERTY(EditAnywhere)
TArray<FNarrativeRuleDefinition> Rules;`

先验证：

纯文本`不同证据路径
→ 中间 Fact
→ OR 汇合
→ 核心命题变为 True`

## 第二阶段再选择编辑器路线

### 路线 A：自己做 EdGraph

最稳妥，最终完全符合设计。

纯文本`UNarrativeGraphAsset
UEdGraph_Narrative
UEdGraphSchema_Narrative
UEdGraphNode_Fact
UEdGraphNode_Rule
SGraphNode_NarrativeFact
FNarrativeGraphCompiler`

这是我最推荐的正式方案。

### 路线 B：基于 FlowGraph Fork

适合希望尽快获得成熟编辑体验，同时能接受维护一个 fork。

纯文本`保留 FlowGraph Editor
替换 Runtime
将执行 Pin 改为 Fact Dependency`

优势是开源和可控；劣势是需要持续跟进 UE5.8 及后续引擎变化。

### 路线 C：Logic Driver Pro 做快速原型

适合你想先在几天内让叙事设计师画出图，验证视觉工作流。

但应明确：

纯文本`它不是最终运行模型`

先验证它能否支持：

- 一个节点有多个同时有效的输出

- 无唯一 Active State

- 禁止运行状态生命周期

- 自定义编译数据

- 导出节点和连线

- 完全自定义节点 Schema

验证不了这些，就不要让核心系统绑定进去。

# 最终结论

| 方案 | 与命题图匹配度 | UE5.8 风险 | 推荐用途 |
| --- | --- | --- | --- |
| Logic Driver Pro | 中 | 低 | 快速编辑器原型 |
| FlowGraph | 中 | 中 | 开源编辑器基础 |
| GenericGraph | 中高 | 高 | 阅读和参考源码 |
| HeartGraph | 中高 | 高 | 参考通用 Graph 架构 |
| Quest/Narrative 插件 | 低 | 中 | 不建议用于核心 Graph |
| 自研 Runtime + EdGraph | 最高 | 最低 | 正式项目方案 |

我的判断是：

> **商城里有“能画图的框架”，但没有发现可以直接购买并得到我们这套叙事命题图的成品。**

对于 Yellow Rain，这个 Graph 是项目的核心 IP 技术之一。最合理的方案不是购买完整任务系统，而是自研约束严格的真值 Runtime；前期用 Data Asset，确认玩法成立后再补专用 EdGraph 编辑器。
