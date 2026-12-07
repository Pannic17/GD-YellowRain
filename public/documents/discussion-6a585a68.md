# UE5.8 蝴蝶镇 Vertical Slice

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
