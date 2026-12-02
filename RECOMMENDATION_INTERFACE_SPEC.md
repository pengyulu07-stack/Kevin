# 推荐接口预留草案 v0.1

日期：2026-12-02。状态：**设计草案，未接入 src、数据库、事件采集或模型服务**。与 [研究依据](RECOMMENDATION_RESEARCH.md) 及 `research/recommendation/evidence.jsonl` 配套。下述类型、端点、时限均为 AILLEURS 提案，不能描述为已经存在或由论文直接规定。

## 1. 边界与责任

作品目录负责身份、版本和可核验资料；YouTube 服务负责真实视频候选、匹配状态、用户选择及播放可用性；推荐服务负责提出候选；视觉服务负责作品证据和独立审美选择；内容策展服务负责来源、文献与关联依据。推荐不能创建虚构作品、绕过版本确认、替用户选择 YouTube，也不能修改已发布主题。

通过稳定 ID 关联：`work_id → recording_id / release_id / edition_id → share_id`。音乐专辑和曲目分别有实体，`track_in_release` 含曲序；YouTube `video_id` 是可替换播放来源，不是作品主键。电影剪辑、书籍版本和艺术作品也保留各自身份。当前数据库字段需在实施阶段映射核查，本文不是迁移脚本。

## 2. 独立偏好、同意和临时上下文

```ts
type PreferenceDomain = 'music' | 'film' | 'books' | 'art' | 'visual';
type Purpose = 'explicit_personalization' | 'history_personalization'
  | 'model_training';

interface ConsentSnapshot {
  userId: string;                 // 服务端认证得到，禁止信任客户端任填
  domain: PreferenceDomain;
  purpose: Purpose;
  granted: boolean;
  noticeVersion: string;
  consentRevision: number;
  effectiveAt: string;
  revokedAt?: string;
}
interface PreferenceClaim {
  id: string;
  domain: PreferenceDomain;
  subject: { kind: 'work' | 'creator' | 'facet' | 'visual_family'; id: string };
  stance: 'prefer' | 'avoid' | 'explore';
  origin: 'explicit' | 'derived';
  evidenceRefs: string[];         // 自己有权读取的证据；不泄露别人的收藏
  confidence?: number;           // 推断不确定度；不能伪装适合度概率
  scope: 'long_term' | 'recent' | 'session';
  expiresAt?: string;
  userEditedAt?: string;
}
interface SessionContext {
  id: string;
  origin: 'user_selected';
  activity?: string;             // 可空、可编辑的任务，例如阅读/散步
  requestedMood?: string;        // 用户希望的氛围，不宣称检测其心理状态
  explorationFacetIds?: string[];
  timeLabel?: 'morning' | 'day' | 'evening' | 'night' | 'unspecified';
  expiresAt: string;             // 会话结束或用户指定；不默认升级长期偏好
}
```

默认提供无需个性化的编辑策展。明确偏好、基于历史的个性化、用于模型训练分别说明、分别授权；music 开启不代表 film/books/art/visual 开启。当前阶段不显示一个假装可用的个性化开关，也不背后采集。未来开启入口建议放在 Library/个人偏好与相关发现列表的说明中，无须新增独立顶层页面。允许直接使用、稍后设置与撤销，不能以不同意为由降低基本搜索/分享能力。

不采集人口画像、推断性格、敏感身份或自动定位；不从图片/摄像头识别心情。时间由用户选择或未来单独明确选择的本地时段能力提供，不使用 IP 定位补足。时段不能作为硬流派规则。当前上下文优先于历史，但不会永久覆盖历史；用户可以“不让这次影响推荐”。

## 3. 未来事件语义（现在不发事件）

```ts
interface RecommendationEvent {
  eventId: string;                // 幂等键；重试不重复计数
  schemaVersion: 'rec-event/1';
  domain: Exclude<PreferenceDomain, 'visual'>;
  occurredAt: string;
  receivedAt: string;             // 服务端补充；不能借客户端时间绕过切分
  workId?: string;
  recordingId?: string;
  releaseId?: string;
  editionId?: string;
  shareId?: string;
  listId?: string;
  sessionId?: string;
  exposureId?: string;
  eventType: 'exposure' | 'search_selected' | 'preview_started'
    | 'user_play_started' | 'play_ended' | 'skipped'
    | 'saved' | 'unsaved' | 'shared' | 'liked' | 'unliked'
    | 'not_interested' | 'undo_not_interested';
  initiation: 'user' | 'autoplay' | 'queue' | 'system';
  playbackKind?: 'apple_preview' | 'youtube_video' | 'other';
  playedMs?: number;
  durationMs?: number;
  outcome?: 'completed' | 'user_stopped' | 'network_error'
    | 'embed_blocked' | 'source_unavailable' | 'unknown';
  influence: 'do_not_use' | 'session_only' | 'eligible';
  consentRevision: number;
  policyVersion: string;
}
```

| 输入 | 推荐解释与处理规则 |
| --- | --- |
| 明确喜欢、不感兴趣、编辑偏好 | 推荐证据较强；有撤销和作用范围（本录音/作品/艺术家）；“不感兴趣”不是默认屏蔽所有相关文化 |
| 保存/分享 | 业务事实独立保存；用途可能是待看、研究或批评。让用户选择是否影响推荐；删除业务记录与清除推荐记录分开说明 |
| 搜索选择 | 搜索是精确查找能力；默认不永久保存完整查询文本。选中结果也不能独自构成长期喜好 |
| Apple 试听 | 标为 preview；30 秒等片段长度不当作完整听完作品，不能与 YouTube 全曲时长直接比较 |
| 用户点播 / 自动连播 / 专辑曲序 | 分开；重复循环、seek、恢复播放去重；专辑连播不为每曲伪造强正向反馈 |
| skip | 可能是错误版本或临时任务；记录当次已允许的语义，不能默认“讨厌艺术家”；可提供轻量可选原因，不强迫填写 |
| 网络/嵌入/失效错误 | 运维错误流；不作为音乐负反馈，不用故障训练“用户不喜欢” |
| 曝光未点 | 只有真正进入视口的合规曝光才有可能解释；未返回/未看到不是负例。初期仍不自动当不喜欢 |

拒绝 unknown schema、客户端伪造用户、跨账户对象、无当时有效同意、过期上下文、非法时长。业务安全/故障日志与推荐数据用途隔离，不因为不收推荐事件就停止必要的安全处理；同时不能把安全日志私下用于推荐。

## 4. 候选、排序、解释与回退

```ts
interface RecommendationRequest {
  domain: Exclude<PreferenceDomain, 'visual'>;
  mode: 'editorial' | 'related' | 'personalized' | 'explore';
  seedWorkIds?: string[];
  context?: SessionContext;
  requestedCount: number;
  constraints: {
    includeFacetIds?: string[];
    excludeFacetIds?: string[];
    version?: 'studio' | 'live' | 'cover' | 'any';
    requirePlayable?: boolean;    // 搜索/研究列表可以包含不可播但资料有效的作品
  };
}
interface Candidate {
  workId: string;
  recordingId?: string;
  releaseId?: string;
  sources: Array<'editorial' | 'content' | 'knowledge_relation'
    | 'collaborative' | 'session' | 'exploration'>;
  evidenceRefs: string[];
  identityStatus: 'verified' | 'needs_confirmation';
  playbackStatus: 'not_checked' | 'candidates_available'
    | 'user_selected' | 'unavailable';
  availabilityCheckedAt?: string;
  featureContributions: Array<{ featureId: string; direction: 'up' | 'down'; weight: number }>;
}
interface RecommendationReason {
  code: 'editorial_topic' | 'shared_creator' | 'verified_relation'
    | 'explicit_preference' | 'recent_session' | 'discovery';
  evidenceRefs: string[];
  text: string;                  // 必须忠实于实际候选来源和排序贡献
  editablePreferenceIds: string[];
}
interface RecommendationResponse {
  status: 'ok' | 'partial' | 'insufficient_data' | 'configuration_error'
    | 'upstream_unavailable' | 'personalization_disabled';
  modeUsed: RecommendationRequest['mode'];
  candidates: Array<Candidate & { reasons: RecommendationReason[] }>;
  returnedCount: number;
  policyVersion: string;
  catalogVersion: string;
  featureVersion: string;
  consentRevision?: number;
  generatedAt: string;
  warnings: string[];
}
```

排序顺序：身份/版本/权限硬过滤 → 当前请求 → 明确可编辑偏好 → 经验证的软贡献 → 重排；unknown 不按“否”也不按“已满足”。需要确认的录音显示确认入口，不直接自动播放；不可播候选可在研究模式保留但明确标注，播放模式不得静默换成不同版本。

多路分数先校准再融合；来源支持度、特征缺失与候选覆盖报告独立展示于内部评测。重排对同作品不同上传、重复发行、同艺术家连续占位做显式处理。探索系数由用户模式和经过测试的策略控制，不给每个人强塞固定比例。未来随机策略必须记真实选择概率与候选集合版本；确定性旧日志不得编造 propensity=某概率。

“为什么推荐”紧邻作品菜单，可展开简短具体依据，例如“来自你选择的专题：城市与记忆”“同一作曲家的另一部作品”；必须能对应 source/claim。只有实际使用用户明确偏好才写“因为你选择了…”。协同理由不透露其他用户身份或私有记录；不写“像你这种人”“深夜的你一定…”或伪造个人心理解释。更多相似、探索不同、撤销本次反馈与关闭个性化就地可达。此为任务原型要求，非已验证 UI 结论。

## 5. 端点契约建议（未创建）

| 操作 | 未来接口 | 校验及可观察结果 |
| --- | --- | --- |
| 获得推荐 | `POST /recommendations` | 服务端读同意与版本；personalized 不可用则明确返回非个性化回退，不暗中继续 |
| 查看/编辑偏好 | `GET/PATCH /me/preferences?domain=...` | 只读/写本人；revision 防覆盖；禁跨域自动更新 |
| 管理同意 | `GET/PUT /me/recommendation-consents` | 分域分用途；撤销立即阻止新增收集、推断和旧个性化缓存使用 |
| 发送允许的事件 | `POST /me/recommendation-events` | 服务端身份/同意/幂等校验；默认可不实现，不影响作品分享业务 |
| 清除推荐历史 | `DELETE /me/recommendation-history?domain=...` | 返回删除任务 ID 和范围；不误删已发布分享或收藏；明确是否另选删除偏好 |
| 查询清除状态 | `GET /me/recommendation-deletions/:id` | `queued/running/blocked/complete`，包含剩余类别，不返回原私人内容 |

本文件不规定某个“合法保存天数”。实施前按真实用途和删除能力给出具体期限、用户说明和数据生命周期测试；没有批准的保留策略时不启用历史采集。推荐缓存 key 包含用户、域、同意 revision、策略/特征/目录版本，用户退出登录或撤销时不能复用其他账户缓存。

## 6. 清除、关闭、解释的实际含义

撤销：立即 fail closed，停止采集和推断并回到编辑/主动请求；不把撤销等同于已经删除。清除：清除该用途下原始事件、派生偏好（按用户所选范围）、向量、用户候选缓存、训练导出与待处理队列；撤销/删除屏障在异步作业执行前后均检查，防止旧队列恢复数据。用户明确保存的收藏/分享作为另一项业务数据保留与否需分别说明。

若模型已经使用其数据，不能声称“删除日志即完全移除模型影响”；需要经验证的重训/排除流程或可证明的删除机制，并报告进度。尚不具备此能力时，**不得启用会把个人历史写入共享模型的训练**。备份删除采用实际系统可执行的到期/隔离策略，重新恢复必须重放删除屏障。账号间隔离、服务端认证、权限规则与删除正确性未来须真实测试，不能以本规范代替其实现。

## 7. 进入开发前的验收用例

以下都是未来必须执行的用例，目前状态均为“未运行”：

1. 访客和不同意者仍能搜索、分享、看编辑策展；网络记录和数据库中没有推荐历史事件。
2. 只开启 music 的明确偏好，film/books/art/visual 不变化；选一次视觉家族不改音乐排序。
3. 同一作品的录音室/现场/翻唱、专辑/曲目及不同发行匹配正确；播放错误不会成为负反馈。
4. Apple 片段、YouTube 用户点播、自动连播分别标注；列表刷新、重试和断网重放不产生重复偏好。
5. 临时探索优先，结束后恢复；时间标签不禁止浏览其他内容；“不影响推荐”确实不进入历史。
6. 编辑明确偏好立刻使下一次结果按已说明方向改变；删除/撤销有实际结果；理由与候选贡献一致。
7. A 清除后旧缓存、后台任务、训练导出不再使用 A 的数据；B 的偏好与结果不受影响；B 无法查询 A 的删除任务。
8. 全局时间评测不读取未来交互、未来元数据和未来目录；身份重复发行、测试用户、冷作品单列；保存评测版本及反例。
9. 内容不足、配置缺失、上游超额、模型不可用均明确状态并回退，不用预设结果冒充已个性化。
10. 在桌面/移动端实际完成查看原因、关闭、修改、清除、主动探索任务；比较点击、滚动、可理解性及键盘/读屏，不以渲染成功结案。

下一阶段只在主线需要时建立这些接口的无副作用 mock 与任务原型，继续完善来源和数据审计；未获当阶段实现与验收前，不把本文类型转换为隐式跟踪。

已有 Following 兼容要求：`src/site-navigation.js` 的旧明确偏好与共喜欢启发式应作为待审计旧消费者登记，而非假设不存在。接口实施时须验证其读取授权、用途同意、域归属、撤销及清除路径，确保不能绕过新同意 revision 或删除屏障；迁移前保留功能并标明真实状态，不自动把既有点赞追溯为新用途训练同意。
