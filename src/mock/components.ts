import type { BusinessType } from '@/stores/settingsStore'

export type ComponentCategory = '社交类' | '导航类'

export interface Component {
  id: string
  name: string
  description: string
  category: ComponentCategory
  tags: string[]
  preview: string
  code: string
  usage: string
  scenarios: string[]
  designSpec: {
    colors: string[]
    borderRadius: string
    spacing: string
    fontSize: string
    interaction: string
  }
  business: BusinessType
}

export const componentCategories: ComponentCategory[] = ['社交类', '导航类']

export const components: Component[] = [
  {
    id: 'game-header-nav',
    name: '游戏头部导航栏',
    description: '推栏游戏模块的顶部导航区域，包含游戏品牌信息、搜索入口、工具箱按钮、快捷功能图标导航和内容分类Tab栏',
    category: '导航类',
    tags: ['导航', '游戏', '头部', 'Tab', '快捷入口'],
    preview: `<div style="width:375px;background:#fff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',PingFang SC,sans-serif;position:relative;overflow:hidden">
  <!-- 背景图 -->
  <div style="background:url('/jw3-header-bg.png') center top/cover no-repeat;position:relative;padding:12px 14px 20px">
    <!-- 状态栏 -->
    <div style="display:flex;justify-content:space-between;align-items:center;color:#fff;font-size:12px;margin-bottom:16px;padding:0 2px">
      <span style="font-weight:600">11:52</span>
      <div style="display:flex;gap:4px;align-items:center">
        <svg width="15" height="11" viewBox="0 0 15 11" fill="#fff"><rect x="0" y="5" width="2.6" height="5.5" rx=".6"/><rect x="3.7" y="3" width="2.6" height="7.5" rx=".6"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".6"/><rect x="11.1" y="0" width="2.6" height="10.5" rx=".6"/></svg>
        <svg width="14" height="10" viewBox="0 0 14 10" fill="#fff"><path d="M7 8.5a1 1 0 110 2 1 1 0 010-2zm-2.83-.67a4 4 0 015.66 0 .5.5 0 01-.7.7 3 3 0 00-4.24 0 .5.5 0 01-.72-.7zm-1.41-1.42a6 6 0 018.48 0 .5.5 0 01-.7.71 5 5 0 00-7.08 0 .5.5 0 11-.7-.7z"/></svg>
        <svg width="23" height="11" viewBox="0 0 23 11" fill="#fff"><rect x=".5" y=".5" width="20" height="10" rx="2" stroke="#fff" stroke-opacity="0.4" fill="none"/><rect x="20.5" y="3" width="2" height="5" rx=".5" fill="#fff"/><rect x="2.5" y="2" width="16" height="7" rx="1" fill="#fff" fill-opacity="0.9"/></svg>
        <span style="margin-left:2px;font-size:13">75</span>
      </div>
    </div>

    <!-- 游戏信息行 -->
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;margin-top:40px;position:relative">
      <!-- 游戏图标 -->
      <img src="/jw3-icon.png" style="width:52px;height:52px;border-radius:13px;object-fit:cover;flex-shrink:0;box-shadow:0 3px 10px rgba(0,0,0,0.25)" />
      <!-- 游戏名 -->
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:3px;color:#fff;font-size:17px;font-weight:700;line-height:1.35">
          剑网3/剑网3无界
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffd666" stroke-width="2.5" stroke-linecap="round"><path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg>
        </div>
        <div style="color:rgba(255,255,255,0.6);font-size:11.5px;margin-top:2px">130级江湖新征程现已开启！</div>
      </div>
      <!-- 工具箱按钮 -->
      <button style="background:linear-gradient(135deg,#ffc53d,#faad14);color:#8b5a00;border:none;border-radius:15px;padding:5px 13px;font-size:11.5px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:3px;white-space:nowrap;box-shadow:0 2px 8px rgba(250,173,20,0.45);flex-shrink:0">
        <span style="font-size:14px">&#128230;</span>
        工具箱
      </button>
    </div>

    <!-- 快捷图标导航 -->
    <div style="display:flex;justify-content:space-between;padding:4px 2px 0">
      <!-- 攻略 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-gonglue.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">攻略</div>
      </div>
      <!-- 商城 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-shangcheng.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">剑网3 商城</div>
      </div>
      <!-- 万宝楼 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-wanbaolou.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">万宝楼</div>
      </div>
      <!-- 福利站 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-fulizhan.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">福利站</div>
      </div>
      <!-- 群英赛 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-qunyingsai.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">群英赛</div>
      </div>
    </div>

    <!-- 搜索按钮（右上角绝对定位）-->
    <button style="position:absolute;top:44px;right:16px;background:none;border:none;cursor:pointer;padding:2px;line-height:1">
      <svg width="18" height="18" viewBox="0 0 1024 1024" fill="#ffffff"><path d="M670.528 760.96a384 384 0 1 1 90.496-90.496l180.224 180.288a64 64 0 0 1-90.496 90.496L670.528 761.024zM448 704a256 256 0 1 0 0-512 256 256 0 0 0 0 512z"/></svg>
    </button>

    <!-- 底部渐变遮罩 -->
    <div style="position:absolute;bottom:0;left:0;right:0;height:70px;background:linear-gradient(to bottom,transparent,rgba(30,18,40,0.92));pointer-events:none"></div>
  </div>

  <!-- Tab 栏 -->
  <div style="display:flex;padding:13px 16px 0;gap:24px;background:#fff;position:relative;z-index:2;border-radius:16px 16px 0 0;margin-top:-10px">
    <span style="font-size:14.5px;font-weight:600;color:#222;padding-bottom:10px;cursor:pointer;border-bottom:2.5px solid #ff4d4f">推荐</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">社区</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">精华</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">同服</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">家园</span>
  </div>
</div>`,
    code: `<!-- 游戏头部导航栏组件 -->
<div style="width:375px;background:#fff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',PingFang SC,sans-serif;position:relative;overflow:hidden">

  <!-- ========== 背景区域（游戏主题）========== -->
  <div style="background:url('/jw3-header-bg.png') center top/cover no-repeat;position:relative;padding:12px 14px 20px">

    <!-- iOS 状态栏 -->
    <div style="display:flex;justify-content:space-between;align-items:center;color:#fff;font-size:12px;margin-bottom:16px;padding:0 2px">
      <span style="font-weight:600">11:52</span>
      <div style="display:flex;gap:4px;align-items:center">
        <!-- 信号 -->
        <svg width="15" height="11" viewBox="0 0 15 11" fill="#fff"><rect x="0" y="5" width="2.6" height="5.5" rx=".6"/><rect x="3.7" y="3" width="2.6" height="7.5" rx=".6"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".6"/><rect x="11.1" y="0" width="2.6" height="10.5" rx=".6"/></svg>
        <!-- WiFi -->
        <svg width="14" height="10" viewBox="0 0 14 10" fill="#fff"><path d="M7 8.5a1 1 0 110 2 1 1 0 010-2zm-2.83-.67a4 4 0 015.66 0 .5.5 0 01-.7.7 3 3 0 00-4.24 0 .5.5 0 01-.72-.7zm-1.41-1.42a6 6 0 018.48 0 .5.5 0 01-.7.71 5 5 0 00-7.08 0 .5.5 0 11-.7-.7z"/></svg>
        <!-- 电池+电量 -->
        <svg width="23" height="11" viewBox="0 0 23 11" fill="#fff"><rect x=".5" y=".5" width="20" height="10" rx="2" stroke="#fff" stroke-opacity="0.4" fill="none"/><rect x="20.5" y="3" width="2" height="5" rx=".5" fill="#fff"/><rect x="2.5" y="2" width="16" height="7" rx="1" fill="#fff" fill-opacity="0.9"/></svg>
        <span style="margin-left:2px;font-size:13">75</span>
      </div>
    </div>

    <!-- ====== 游戏品牌信息行 ====== -->
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;margin-top:50px;position:relative">

      <!-- 游戏 Logo 图标 -->
      <img
        src="/jw3-icon.png"
        style="width:52px;height:52px;border-radius:13px;object-fit:cover;flex-shrink:0;box-shadow:0 3px 10px rgba(0,0,0,0.25)"
      />

      <!-- 游戏名称 + 副标题 -->
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:3px;color:#fff;font-size:17px;font-weight:700;line-height:1.35">
          剑网3/剑网3无界=
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffd666" stroke-width="2.5" stroke-linecap="round">
            <path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
          </svg>
        </div>
        <div style="color:rgba(255,255,255,0.6);font-size:11.5px;margin-top:2px">
          130级江湖新征程现已开启！
        </div>
      </div>

      <!-- 工具箱按钮 -->
      <button style="
        background:linear-gradient(135deg,#ffc53d,#faad14);
        color:#8b5a00;
        border:none;
        border-radius:15px;
        padding:5px 13px;
        font-size:11.5px;
        font-weight:700;
        cursor:pointer;
        display:flex;
        align-items:center;
        gap:3px;
        white-space:nowrap;
        box-shadow:0 2px 8px rgba(250,173,20,0.45);
        flex-shrink:0;
      ">
        <span style="font-size:14px">&#128230;</span>
        工具箱
      </button>
    </div>

    <!-- ====== 快捷功能图标导航（5宫格）===== -->
    <div style="display:flex;justify-content:space-between;padding:4px 2px 0">

      <!-- 攻略 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-gonglue.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">攻略</div>
      </div>
      <!-- 商城 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-shangcheng.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">剑网3 商城</div>
      </div>
      <!-- 万宝楼 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-wanbaolou.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">万宝楼</div>
      </div>
      <!-- 福利站 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-fulizhan.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">福利站</div>
      </div>
      <!-- 群英赛 -->
      <div style="text-align:center;flex:1">
        <img src="/icon-qunyingsai.png" style="width:44px;height:44px;border-radius:50%;margin:0 auto 4px;display:block;object-fit:cover" />
        <div style="font-size:11px;color:rgba(255,255,255,0.85);font-weight:500">群英赛</div>
      </div>
    </div>

    <!-- 搜索按钮（右上角绝对定位）-->
    <button style="position:absolute;top:44px;right:16px;background:none;border:none;cursor:pointer;padding:2px;line-height:1">
      <svg width="18" height="18" viewBox="0 0 1024 1024" fill="#ffffff">
        <path d="M670.528 760.96a384 384 0 1 1 90.496-90.496l180.224 180.288a64 64 0 0 1-90.496 90.496L670.528 761.024zM448 704a256 256 0 1 0 0-512 256 256 0 0 0 0 512z"/>
      </svg>
    </button>

    <!-- 底部渐变遮罩（过渡到白色Tab区）-->
    <div style="position:absolute;bottom:0;left:0;right:0;height:70px;background:linear-gradient(to bottom,transparent,rgba(30,18,40,0.92));pointer-events:none"></div>
  </div>

  <!-- ========== 内容分类 Tab 栏 ========== -->
  <div style="
    display:flex;padding:13px 16px 0;gap:24px;
    background:#fff;position:relative;z-index:2;
    border-radius:16px 16px 0 0;
    margin-top:-10px;
  ">
    <span style="font-size:14.5px;font-weight:600;color:#222;padding-bottom:10px;cursor:pointer;border-bottom:2.5px solid #ff4d4f">推荐</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">社区</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">精华</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">同服</span>
    <span style="font-size:14.5px;font-weight:400;color:#999;padding-bottom:10px;cursor:pointer">家园</span>
  </div>
</div>`,
    usage: '游戏模块页面的核心头部导航组件。展示当前选中游戏的品牌信息、提供全局搜索和工具箱入口、通过快捷图标引导用户访问攻略/商城/福利等高频功能、通过Tab栏切换内容分类视图。',
    scenarios: ['游戏详情页顶部导航', '圈子游戏主页头部', '活动专题页导航', 'PVE/PVP内容分区入口'],
    designSpec: {
      colors: ['背景图片 /jw3-header-bg.png', '状态栏文字 #ffffff', '游戏标题 #ffffff + 加粗 700', '副标题 rgba(255,255,255,0.65)', '工具箱按钮 #ffc53d → #ffa940 / 文字 #8b5a00', '快捷图标 42px 圆形', '激活Tab文字 #222 / 下划线 #ff4d4f', '未激活Tab #999'],
      borderRadius: '游戏Logo圆角 12px，快捷图标圆形 50%，工具箱胶囊 16px，Tab区顶部圆角 16px',
      spacing: '状态栏距顶部 36px，品牌行与图标区间距 16px，图标间距均分，Tab间距 22px',
      fontSize: '时间 12px bold，游戏名 17px bold，副标题 11.5px，工具箱 12px bold，图标标签 10.5px，Tab 14px',
      interaction: '搜索按钮点击进入全站搜索；工具箱点击展开浮层（礼包/签到/任务）；快捷图标点击跳转对应页面；Tab 点击切换内容并带下划线动画'
    },
    business: 'tuijian'
  },
  {
    id: 'post-feed',
    name: '帖子信息流',
    description: '社区核心信息流组件，支持图文/视频/投票等多种帖子类型，展示用户信息、内容、互动数据',
    category: '社交类',
    tags: ['信息流', '社区', '帖子'],
    preview: `<div style="width:375px;background:#fff;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',PingFang SC,sans-serif">
    <!-- 用户信息行 -->
    <div style="display:flex;align-items:center;margin-bottom:12px">
      <!-- 头像 -->
      <img src="/avatar-luziyu.png" style="width:40px;height:40px;border-radius:50%;margin-right:10px;object-fit:cover"/>
      <!-- 用户信息 -->
      <div style="flex:1;min-width:0">
        <div style="font-size:15px;font-weight:500;color:#222;line-height:1.3">陆子榆</div>
        <div style="font-size:12px;color:#999;margin-top:2px;line-height:1.4">11小时前 · 来自广东 · 小小榆　梦江南　七秀</div>
      </div>
      <!-- 更多按钮 -->
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#999" style="flex-shrink:0;cursor:pointer">
        <circle cx="12" cy="5" r="2"/>
        <circle cx="12" cy="12" r="2"/>
        <circle cx="12" cy="19" r="2"/>
      </svg>
    </div>
    <!-- 正文 -->
    <div style="font-size:15px;color:#222;line-height:1.7;margin-bottom:12px;word-break:break-word">🐈我不信这不是气纯</div>
    <!-- 双图并排 -->
    <div style="display:flex;gap:4px;margin-bottom:12px">
      <img src="/post-feed-image.png" style="width:50%;height:auto;aspect-ratio:1.55;object-fit:cover;border-radius:8px"/>
      <img src="/post-feed-image.png" style="width:50%;height:auto;aspect-ratio:1.55;object-fit:cover;border-radius:8px"/>
    </div>
    <!-- 标签 -->
    <div style="margin-bottom:16px">
      <span style="display:inline-flex;align-items:center;gap:6px;background:#f5f5f5;color:#555;font-size:13px;padding:4px 10px;border-radius:4px">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>
        剑网3/剑网3无界
      </span>
    </div>
    <!-- 互动栏 -->
    <div style="display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid #f0f0f0">
      <div style="display:flex;align-items:center;gap:4px;color:#999;font-size:13px;cursor:pointer">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16,6 12,2 8,6"/><line x1="12" y1="2" x2="12" y2="15"/>
        </svg>
        <span>12</span>
      </div>
      <div style="display:flex;align-items:center;gap:4px;color:#999;font-size:13px;cursor:pointer">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
        </svg>
        <span>评论</span>
      </div>
      <div style="display:flex;align-items:center;gap:4px;color:#999;font-size:13px;cursor:pointer">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
        </svg>
        <span>10</span>
      </div>
    </div>
  </div>`,
    code: `<!-- 帖子信息流组件 -->
<div style="width:375px;background:#fff;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',PingFang SC,sans-serif">
  <!-- 用户信息行 -->
  <div style="display:flex;align-items:center;margin-bottom:12px">
    <!-- 头像 -->
    <img src="/avatar-luziyu.png" style="width:40px;height:40px;border-radius:50%;margin-right:10px;object-fit:cover"/>
    <!-- 用户信息 -->
    <div style="flex:1;min-width:0">
      <div style="font-size:15px;font-weight:500;color:#222;line-height:1.3">陆子榆</div>
      <div style="font-size:12px;color:#999;margin-top:2px;line-height:1.4">11小时前 · 来自广东 · 小小榆　梦江南　七秀</div>
    </div>
    <!-- 更多按钮 -->
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#999" style="flex-shrink:0;cursor:pointer">
      <circle cx="12" cy="5" r="2"/>
      <circle cx="12" cy="12" r="2"/>
      <circle cx="12" cy="19" r="2"/>
    </svg>
  </div>
  <!-- 正文 -->
  <div style="font-size:15px;color:#222;line-height:1.7;margin-bottom:12px;word-break:break-word">🐈我不信这不是气纯</div>
  <!-- 双图并排 -->
  <div style="display:flex;gap:4px;margin-bottom:12px">
    <img src="/post-feed-image.png" style="width:50%;height:auto;aspect-ratio:1.55;object-fit:cover;border-radius:8px"/>
    <img src="/post-feed-image.png" style="width:50%;height:auto;aspect-ratio:1.55;object-fit:cover;border-radius:8px"/>
  </div>
  <div style="margin-bottom:16px">
    <span style="display:inline-flex;align-items:center;gap:6px;background:#f5f5f5;color:#555;font-size:13px;padding:4px 10px;border-radius:4px">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>
      剑网3/剑网3无界
    </span>
  </div>
  <!-- 互动栏 -->
  <div style="display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px solid #f0f0f0">
    <div style="display:flex;align-items:center;gap:4px;color:#999;font-size:13px;cursor:pointer">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/><polyline points="16,6 12,2 8,6"/><line x1="12" y1="2" x2="12" y2="15"/>
      </svg>
      <span>12</span>
    </div>
    <div style="display:flex;align-items:center;gap:4px;color:#999;font-size:13px;cursor:pointer">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
      </svg>
      <span>评论</span>
    </div>
    <div style="display:flex;align-items:center;gap:4px;color:#999;font-size:13px;cursor:pointer">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
      <span>10</span>
    </div>
  </div>
</div>`,
    usage: '推栏社区的核心展示组件，用于信息流页面集中展示用户发布的图文/视频/投票等多种类型的帖子内容，是社区内容消费的主入口。',
    scenarios: ['社区首页信息流', '话题详情页帖子列表', '个人主页动态列表', '搜索结果帖子展示'],
    designSpec: {
      colors: ['背景 #f5f5f5', '卡片背景 #fff', '主文字 #333', '辅助文字 #999', '主色 #1890ff', '标签背景（话题）#e6f7ff + #1890ff', '标签背景（活动）#fff7e6 + #fa8c16', '等级标 #ffe7ba + #fa8c16', '官方标 #f6ffed + #52c41a'],
      borderRadius: '头像/图标 50%，图片 4px，视频封面 8px，标签 3-4px，底部导航 50%',
      spacing: '卡片内边距 14px，头像与内容间距 10px，内容区段落间距 10px，互动栏间距 20px',
      fontSize: '昵称 14px，内容 14px，时间/辅助 12px，标签 12px，互动 13px，底部导航 10px',
      interaction: '帖子卡片下拉时触发刷新；点赞/评论/分享 hover 颜色变主色 #1890ff；图片点击全屏预览；关注按钮 hover 颜色加深；底部导航图标点击切换，当前项文字变主色'
    },
    business: 'tuijian'
  },
]
