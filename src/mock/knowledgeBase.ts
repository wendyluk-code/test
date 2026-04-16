import type { BusinessType } from '@/stores/settingsStore'

export type KnowledgeModule = '首页' | '社区' | '发布' | '消息' | '我的' | '游戏工具' | '活动中心'
export type CommunitySubModule = '圈子' | '搜索' | '话题'

// 一级功能模块列表（用于左侧分类树）
export const knowledgeModules: KnowledgeModule[] = [
  '首页', '社区', '发布', '消息', '我的', '游戏工具', '活动中心'
]

// 社区子模块列表
export const communitySubModules: CommunitySubModule[] = ['圈子', '搜索', '话题']

export interface KnowledgeDoc {
  id: string
  title: string
  type: 'PRD' | '设计稿' | '复盘'
  business: BusinessType
  /** 一级功能模块 */
  module: KnowledgeModule
  /** 社区下的二级子模块（仅社区模块有值） */
  subModule?: CommunitySubModule
  version: string
  updatedBy: string
  updatedAt: string
  relatedComponents: string[]
}

export const knowledgeBaseDocs: KnowledgeDoc[] = [
  // ========== 首页 ==========
  {
    id: 'doc-home-001',
    title: '推栏首页信息流重构PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '首页',
    version: 'v1.0.0',
    updatedBy: '陈产品',
    updatedAt: '2024-01-15',
    relatedComponents: ['帖子信息流', 'Banner'],
  },
  {
    id: 'doc-home-002',
    title: '首页推荐算法优化需求文档 v2.0',
    type: 'PRD',
    business: 'tuijian',
    module: '首页',
    version: 'v2.0.0',
    updatedBy: '陈产品',
    updatedAt: '2024-03-20',
    relatedComponents: ['帖子信息流', '标签导航'],
  },
  {
    id: 'doc-home-003',
    title: '首页改版复盘——从瀑布流到双列卡片的演进',
    type: '复盘',
    business: 'tuijian',
    module: '首页',
    version: 'v2.1.0',
    updatedBy: '陈产品',
    updatedAt: '2024-05-10',
    relatedComponents: ['帖子信息流'],
  },

  // ========== 社区 - 圈子 ==========
  {
    id: 'doc-com-circle-001',
    title: '圈子模块基础建设PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '社区',
    subModule: '圈子',
    version: 'v1.0.0',
    updatedBy: '刘产品',
    updatedAt: '2024-02-01',
    relatedComponents: ['圈子卡片', '成员列表'],
  },
  {
    id: 'doc-com-circle-002',
    title: '圈子动态流与精华帖机制PRD v1.5',
    type: 'PRD',
    business: 'tuijian',
    module: '社区',
    subModule: '圈子',
    version: 'v1.5.0',
    updatedBy: '刘产品',
    updatedAt: '2024-04-18',
    relatedComponents: ['帖子信息流', '圈子卡片'],
  },
  {
    id: 'doc-com-circle-003',
    title: '圈子等级体系与权益设计稿 v2.0',
    type: '设计稿',
    business: 'tuijian',
    module: '社区',
    subModule: '圈子',
    version: 'v2.0.0',
    updatedBy: '王设计',
    updatedAt: '2024-06-05',
    relatedComponents: ['状态徽章', '等级标签'],
  },

  // ========== 社区 - 搜索 ==========
  {
    id: 'doc-com-search-001',
    title: '全局搜索功能一期PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '社区',
    subModule: '搜索',
    version: 'v1.0.0',
    updatedBy: '赵产品',
    updatedAt: '2024-02-20',
    relatedComponents: ['搜索框', '热搜榜单'],
  },
  {
    id: 'doc-com-search-002',
    title: '搜索联想与历史记录优化PRD v1.5',
    type: 'PRD',
    business: 'tuijian',
    module: '社区',
    subModule: '搜索',
    version: 'v1.5.0',
    updatedBy: '赵产品',
    updatedAt: '2024-04-25',
    relatedComponents: ['搜索框'],
  },
  {
    id: 'doc-com-search-003',
    title: '搜索结果页改版设计稿 v2.0',
    type: '设计稿',
    business: 'tuijian',
    module: '社区',
    subModule: '搜索',
    version: 'v2.0.0',
    updatedBy: '李设计',
    updatedAt: '2024-07-12',
    relatedComponents: ['搜索框', '筛选组件', '帖子卡片'],
  },

  // ========== 社区 - 话题 ==========
  {
    id: 'doc-com-topic-001',
    title: '话题系统基础能力PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '社区',
    subModule: '话题',
    version: 'v1.0.0',
    updatedBy: '孙产品',
    updatedAt: '2024-03-10',
    relatedComponents: ['话题标签', '话题详情页'],
  },
  {
    id: 'doc-com-topic-002',
    title: '话题热度排序与运营后台PRD v1.8',
    type: 'PRD',
    business: 'tuijian',
    module: '社区',
    subModule: '话题',
    version: 'v1.8.0',
    updatedBy: '孙产品',
    updatedAt: '2024-05-30',
    relatedComponents: ['话题标签', '热门榜'],
  },
  {
    id: 'doc-com-topic-003',
    title: '话题互动体验升级复盘 v2.0',
    type: '复盘',
    business: 'tuijian',
    module: '社区',
    subModule: '话题',
    version: 'v2.0.0',
    updatedBy: '孙产品',
    updatedAt: '2024-08-15',
    relatedComponents: ['话题标签', '评论组件'],
  },

  // ========== 发布 ==========
  {
    id: 'doc-pub-001',
    title: '图文帖子发布器PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '发布',
    version: 'v1.0.0',
    updatedBy: '周产品',
    updatedAt: '2024-03-05',
    relatedComponents: ['富文本编辑器', '图片选择器'],
  },
  {
    id: 'doc-pub-002',
    title: '视频发布与剪辑能力PRD v2.0',
    type: 'PRD',
    business: 'tuijian',
    module: '发布',
    version: 'v2.0.0',
    updatedBy: '周产品',
    updatedAt: '2024-06-20',
    relatedComponents: ['视频上传', '封面裁剪'],
  },
  {
    id: 'doc-pub-003',
    title: '发布页交互重构设计稿 v2.5',
    type: '设计稿',
    business: 'tuijian',
    module: '发布',
    version: 'v2.5.0',
    updatedBy: '郑设计',
    updatedAt: '2024-09-08',
    relatedComponents: ['富文本编辑器', '图片选择器', '话题选择器'],
  },

  // ========== 消息 ==========
  {
    id: 'doc-msg-001',
    title: '即时通讯IM接入方案PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '消息',
    version: 'v1.0.0',
    updatedBy: '吴产品',
    updatedAt: '2024-03-25',
    relatedComponents: ['消息列表', '聊天窗口'],
  },
  {
    id: 'doc-msg-002',
    title: '消息通知中心与红点体系PRD v1.5',
    type: 'PRD',
    business: 'tuijian',
    module: '消息',
    version: 'v1.5.0',
    updatedBy: '吴产品',
    updatedAt: '2024-07-01',
    relatedComponents: ['通知中心', '红点提示'],
  },
  {
    id: 'doc-msg-003',
    title: '私信体验优化复盘 v2.0',
    type: '复盘',
    business: 'tuijian',
    module: '消息',
    version: 'v2.0.0',
    updatedBy: '吴产品',
    updatedAt: '2024-09-20',
    relatedComponents: ['聊天窗口'],
  },

  // ========== 我的 ==========
  {
    id: 'doc-profile-001',
    title: '个人中心页面PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '我的',
    version: 'v1.0.0',
    updatedBy: '郑产品',
    updatedAt: '2024-04-01',
    relatedComponents: ['头像组件', '资料编辑表单'],
  },
  {
    id: 'doc-profile-002',
    title: '个人主页与社交展示PRD v2.0',
    type: 'PRD',
    business: 'tuijian',
    module: '我的',
    version: 'v2.0.0',
    updatedBy: '郑产品',
    updatedAt: '2024-06-15',
    relatedComponents: ['个人信息卡片', '动态时间线'],
  },
  {
    id: 'doc-profile-003',
    title: '我的页面视觉规范设计稿 v2.5',
    type: '设计稿',
    business: 'tuijian',
    module: '我的',
    version: 'v2.5.0',
    updatedBy: '张设计',
    updatedAt: '2024-08-28',
    relatedComponents: ['设置项', '头像组件', '菜单列表'],
  },

  // ========== 游戏工具 ==========
  {
    id: 'doc-tool-001',
    title: '战绩查询工具PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '游戏工具',
    version: 'v1.0.0',
    updatedBy: '冯产品',
    updatedAt: '2024-04-15',
    relatedComponents: ['战绩面板', '角色选择器'],
  },
  {
    id: 'doc-tool-002',
    title: '赛季进度与段位展示PRD v1.5',
    type: 'PRD',
    business: 'tuijian',
    module: '游戏工具',
    version: 'v1.5.0',
    updatedBy: '冯产品',
    updatedAt: '2024-07-10',
    relatedComponents: ['赛季进度条', '段位徽章'],
  },
  {
    id: 'doc-tool-003',
    title: '游戏工具整合入口迭代PRD v2.0',
    type: 'PRD',
    business: 'tuijian',
    module: '游戏工具',
    version: 'v2.0.0',
    updatedBy: '冯产品',
    updatedAt: '2024-10-01',
    relatedComponents: ['标签导航', '战绩面板', '角色选择器'],
  },

  // ========== 活动中心 ==========
  {
    id: 'doc-event-001',
    title: '活动中心基础框架PRD v1.0',
    type: 'PRD',
    business: 'tuijian',
    module: '活动中心',
    version: 'v1.0.0',
    updatedBy: '何产品',
    updatedAt: '2024-05-01',
    relatedComponents: ['活动卡片', '倒计时组件'],
  },
  {
    id: 'doc-event-002',
    title: '签到与任务系统PRD v1.5',
    type: 'PRD',
    business: 'tuijian',
    module: '活动中心',
    version: 'v1.5.0',
    updatedBy: '何产品',
    updatedAt: '2024-08-05',
    relatedComponents: ['日历组件', '任务进度条'],
  },
  {
    id: 'doc-event-003',
    title: 'S36赛季活动专题复盘 v2.0',
    type: '复盘',
    business: 'tuijian',
    module: '活动中心',
    version: 'v2.0.0',
    updatedBy: '何产品',
    updatedAt: '2024-11-10',
    relatedComponents: ['活动卡片', '倒计时组件', '分享按钮'],
  },
]
