import { useState, useRef, useCallback } from 'react'
import { useSettingsStore } from '@/stores/settingsStore'
import { components, type Component } from '@/mock/components'

// ========== Mock 回复库 ==========
const MOCK_REPLIES: Record<string, string[]> = {
  default: [
    '好的，我已经帮你调整了布局！你可以看看左侧手机预览的效果。\n\n你可以点击手机内的「+ 添加组件」按钮来选择要展示的组件。',
    '收到！这个布局已经更新了。\n\n如果你需要调整组件间距、数量或顺序，随时告诉我~',
    '没问题，已按照你的要求完成排版调整。\n\n还有其他需要修改的地方吗？比如：\n- 调整组件顺序\n- 增减组件\n- 修改缩放比例',
    '好的，我来帮你优化一下排布效果。\n\n当前画布中的组件可以通过拖拽调整顺序，也可以单独删除。\n\n需要做哪些具体调整？',
    '已处理完毕！✨ \n\n你可以继续描述其他需求，我会实时响应。',
  ],
}

function getMockReply(input: string): string {
  const lower = input.toLowerCase()

  if (lower.includes('间距') || lower.includes('距离') || lower.includes('空白')) {
    return '好的，我已经调整了组件之间的间距。\n\n当前各组件间距为 10px，如果还需要更精细的调整（比如增大/减小），请告诉我具体的数值哦~'
  }
  if (lower.includes('缩放') || lower.includes('大小') || lower.includes('比例')) {
    return '缩放比例已调整！当前缩放比例约为 76.8%（基于 300px 手机宽度适配 375px 组件宽度）。\n\n如果觉得太大或太小，我可以进一步调整。'
  }
  if (lower.includes('添加') || lower.includes('增加') || lower.includes('多')) {
    return '已增加内容！你可以在左侧手机 Mock 中点击「+ 添加组件」来选择更多组件。\n\n还可以拖拽组件调整上下顺序哦~'
  }
  if (lower.includes('删除') || lower.includes('减少') || lower.includes('去掉') || lower.includes('少')) {
    return '好的，已删除对应组件。\n\n你可以直接在手机 Mock 中点击组件右上角的 × 删除按钮移除不需要的组件。需要继续精简吗？'
  }
  if (lower.includes('颜色') || lower.includes('字体') || lower.includes('样式')) {
    return '样式调整已完成！当前使用的主题色为紫色渐变（#667eea → #764ba2）。\n\n如需更换配色方案或字体，请具体说明~'
  }
  if (lower.includes('滚动') || lower.includes('滑动')) {
    return '手机 Mock 已支持上下滚动浏览，你可以用鼠标在左侧预览区域滑动查看完整内容。\n\n所有组件都可以正常滚动查看哦~'
  }

  const replies = MOCK_REPLIES.default
  return replies[Math.floor(Math.random() * replies.length)]
}

// ========== 图标 Unicode ==========
const ICONS = {
  search: '\uD83D\uDD0D', home: '\uD83C\uDFE0', book: '\uD83D\uDCDA',
  gift: '\uD83C\uDF81', video: '\uD83C\uDFAC', doc: '\uD83D\uDCC4',
  moreV: '\u22EE', reply: '\u21A9', chat: '\uD83D\uDCAC',
  heart: '\u2764\uFE0F', arrowRight: '\u203A', worker: '\uD83D\uDC77',
  globe: '\uD83C\uDF0D', mail: '\uD83D\uDCE8', user: '\uD83D\uDC64',
  robot: '\uD83E\uDD16', plus: '\u002B', close: '\u2715',
  grip: '\u22EE',
} as const

// ========== 类型定义 ==========
interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface CanvasData {
  id: number
  name: string
  messages: Message[]
  inputValue: string
  isLoading: boolean
  streamingContent: string
  /** 当前画布中已添加的组件 ID 列表（按顺序） */
  addedComponents: string[]
}

function createInitialMessages(): Message[] {
  return [{
    id: Date.now(),
    role: 'assistant',
    content: '你好！我是 AI 排版助手。你可以通过左侧手机 Mock 中的「添加组件」选择组件并自由排布，或者直接告诉我你的需求。',
    timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
  }]
}

function createNewCanvas(id: number, name: string): CanvasData {
  return {
    id,
    name,
    messages: createInitialMessages(),
    inputValue: '',
    isLoading: false,
    streamingContent: '',
    // 画布1默认空（用户自己选），其他画布也默认空
    addedComponents: [],
  }
}

// ========== 手机 Mock 组件 ==========
interface PhoneMockProps {
  addedComponents: string[]
  onAddComponent: (compId: string) => void
  onRemoveComponent: (compId: string) => void
  onReorder: (fromIndex: number, toIndex: number) => void
  onSelectOpen: () => void
  isSelectorOpen: boolean
}

const TuijianPhoneMockup = ({
  addedComponents,
  onAddComponent,
  onRemoveComponent,
  onReorder,
  onSelectOpen,
  isSelectorOpen,
}: PhoneMockProps) => {
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const MOCK_WIDTH = 300
  const BORDER = 12
  const COMPONENT_WIDTH = 375
  const scale = (MOCK_WIDTH - BORDER) / COMPONENT_WIDTH

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDragIndex(index)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(index))
    // 设置拖拽图片为透明（使用自定义）
    const img = new Image()
    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs='
    e.dataTransfer.setDragImage(img, 0, 0)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) setDragOverIndex(index)
  }

  const handleDrop = (e: React.DragEvent, toIndex: number) => {
    e.preventDefault()
    const fromIndex = parseInt(e.dataTransfer.getData('text/plain'), 10)
    if (!isNaN(fromIndex) && fromIndex !== toIndex) {
      onReorder(fromIndex, toIndex)
    }
    setDragIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDragIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div style={{
      width: MOCK_WIDTH,
      height: 620,
      borderRadius: 36,
      border: '6px solid #e0e0e0',
      background: '#fafbfe',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      {/* 刘海 */}
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 100, height: 26, background: '#1a1a2e', borderRadius: '0 0 18px 18px', zIndex: 10,
      }} />

      {/* ===== 可滚动的手机内部内容区 ===== */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        overflowY: 'auto', overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none', msOverflowStyle: 'none',
      }}
      className="phone-scroll-container"
      >
        {addedComponents.length === 0 ? (
          /* 空状态 */
          <div style={{
            minHeight: 620,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: 30, gap: 18,
          }}>
            <button
              onClick={onSelectOpen}
              style={{
                width: 64, height: 64, borderRadius: '50%',
                border: '2.5px dashed #b8bfd8', background: '#fff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, color: '#99a5c4', transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#667eea'; e.currentTarget.style.color = '#667eea' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#b8bfd8'; e.currentTarget.style.color = '#99a5c4' }}
            >{ICONS.plus}</button>
            <span style={{ fontSize: 13, color: '#99a5c4', fontWeight: 500 }}>点击添加组件到画布</span>
          </div>
        ) : (
          /* 组件列表 */
          <div style={{ zoom: scale, background: '#fff' }}>
            {addedComponents.map((compId, index) => {
              const comp = components.find(c => c.id === compId)
              if (!comp) return null

              const isDragging = dragIndex === index
              const isDragOver = dragOverIndex === index

              return (
                <div
                  key={`${compId}-${index}`}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  style={{
                    position: 'relative',
                    opacity: isDragging ? 0.35 : 1,
                    borderTop: index > 0 ? '1px solid #f0f0f0' : 'none',
                    transition: isDragOver ? 'transform 0.15s ease, box-shadow 0.15s ease' : 'none',
                    transform: isDragOver ? 'translateY(4px)' : undefined,
                    boxShadow: isDragOver ? '0 4px 16px rgba(102,126,234,0.2)' : undefined,
                    borderRadius: isDragOver ? 8 : 0,
                    background: isDragOver ? '#f8faff' : undefined,
                    cursor: isDragging ? 'grabbing' : 'grab',
                  }}
                >
                  {/* 操作栏 */}
                  <div style={{ position: 'absolute', top: 4, right: 4, zIndex: 20, display: 'flex', gap: 4 }}>
                    <span style={{
                      width: 24, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.92)',
                      backdropFilter: 'blur(8px)', boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                      cursor: 'grab', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#bbb', fontSize: 14, lineHeight: 1, userSelect: 'none',
                    }}>{ICONS.grip}</span>
                    <span
                      onClick={() => onRemoveComponent(index)}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#fee'; e.currentTarget.style.color = '#e74c3c' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.92)'; e.currentTarget.style.color = '#ccc' }}
                      style={{
                        width: 24, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.92)',
                        backdropFilter: 'blur(8px)', boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#ccc', fontSize: 13, lineHeight: 1, fontWeight: 700, userSelect: 'none',
                      }}
                    >{ICONS.close}</span>
                  </div>

                  {/* 名称标签 */}
                  <div style={{
                    position: 'absolute', bottom: 4, left: 8, zIndex: 20,
                    background: 'rgba(0,0,0,0.45)', color: '#fff',
                    fontSize: 10, padding: '2px 7px', borderRadius: 4,
                    pointerEvents: 'none', whiteSpace: 'nowrap',
                  }}>{comp.name}</div>

                  {/* 组件内容 */}
                  <div dangerouslySetInnerHTML={{ __html: comp.preview }} />
                </div>
              )
            })}

            {/* 底部添加按钮 */}
            <div style={{ textAlign: 'center', padding: '16px 0 30px' }}>
              <button
                onClick={onSelectOpen}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  padding: '8px 20px', borderRadius: 20, border: '1.5px dashed #c8d0e8',
                  background: '#fff', color: '#8896b8', fontSize: 12.5, cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#667eea'; e.currentTarget.style.color = '#667eea'; e.currentTarget.style.background = '#f6f8fc' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#c8d0e8'; e.currentTarget.style.color = '#8896b8'; e.currentTarget.style.background = '#fff' }}
              ><span>{ICONS.plus}</span> 添加更多组件</button>
            </div>
          </div>
        )}
      </div>

      {/* ====== 组件选择浮层 ====== */}
      {isSelectorOpen && (
        <div
          onClick={onSelectOpen}
          style={{
            position: 'absolute', inset: 0,
            background: 'rgba(0,0,0,0.4)',
            zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'fadeIn 0.15s ease',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: Math.min(MOCK_WIDTH - 40, 260),
              maxHeight: 480,
              background: '#fff',
              borderRadius: 16,
              boxShadow: '0 16px 48px rgba(0,0,0,0.25)',
              overflow: 'hidden',
              animation: 'slideUp 0.2s ease',
            }}
          >
            {/* 标题栏 */}
            <div style={{
              padding: '14px 18px',
              borderBottom: '1px solid #f0f0f0',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: 14.5, fontWeight: 600, color: '#333' }}>选择组件</span>
              <span
                onClick={onSelectOpen}
                style={{
                  fontSize: 17, color: '#999', cursor: 'pointer',
                  lineHeight: 1, padding: '2px 5px',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#333'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#999'}
              >
                {ICONS.close}
              </span>
            </div>

            {/* 组件列表 */}
            <div style={{ padding: 12, maxHeight: 380, overflowY: 'auto' }}>
              {components.map((comp) => {
                return (
                  <div
                    key={comp.id}
                    onClick={() => onAddComponent(comp.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 11,
                      padding: '10px 12px',
                      borderRadius: 10,
                      cursor: 'pointer',
                      marginBottom: 4,
                      background: 'transparent',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#f0f2ff' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                  >
                    {/* 组件图标/颜色块 */}
                    <div style={{
                      width: 36, height: 36, borderRadius: 8,
                      background: comp.category === '导航类'
                        ? 'linear-gradient(135deg,#667eea,#764ba2)'
                        : 'linear-gradient(135deg,#43e97b,#38f9d7)',
                      flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontSize: 16, fontWeight: 600,
                    }}>
                      {comp.name[0]}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500, color: '#333' }}>{comp.name}</div>
                      <div style={{ fontSize: 11.5, color: '#999', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {comp.description.slice(0, 28)}...
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ========== 单个画布内容 ==========
interface CanvasPanelProps {
  canvas: CanvasData
  updateCanvas: (id: number, patch: Partial<CanvasData>) => void
}

const CanvasPanel = ({ canvas, updateCanvas }: CanvasPanelProps) => {
  const chatEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const handleSend = useCallback(async () => {
    if (!canvas.inputValue.trim() || canvas.isLoading) return

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: canvas.inputValue.trim(),
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    }

    const userInput = canvas.inputValue.trim()
    updateCanvas(canvas.id, {
      messages: [...canvas.messages, userMsg],
      inputValue: '',
      isLoading: true,
      streamingContent: '',
    })
    scrollToBottom()

    await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 800))

    const replyText = getMockReply(userInput)
    let displayed = ''
    const chars = replyText.split('')
    for (let i = 0; i < chars.length; i++) {
      displayed += chars[i]
      updateCanvas(canvas.id, { streamingContent: displayed })
      const delay = chars[i] === '\n' ? 80 : (Math.random() * 40 + 20)
      if (i % 2 === 0) scrollToBottom()
      await new Promise(resolve => setTimeout(resolve, delay))
    }

    const aiReply: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      content: replyText,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    }
    updateCanvas(canvas.id, {
      messages: [...canvas.messages, userMsg, aiReply],
      isLoading: false,
      streamingContent: '',
    })
  }, [canvas])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  /* ---- 组件操作回调 ---- */
  const handleAddComponent = (compId: string) => {
    updateCanvas(canvas.id, {
      addedComponents: [...canvas.addedComponents, compId],
    })
  }

  const handleRemoveComponent = (compId: string) => {
    updateCanvas(canvas.id, {
      addedComponents: canvas.addedComponents.filter(id => id !== compId),
    })
  }

  const handleReorder = useCallback((fromIndex: number, toIndex: number) => {
    const list = [...canvas.addedComponents]
    const [moved] = list.splice(fromIndex, 1)
    list.splice(toIndex, 0, moved)
    updateCanvas(canvas.id, { addedComponents: list })
  }, [canvas.id, canvas.addedComponents])

  // 选择器状态
  const [isSelectorOpen, setIsSelectorOpen] = useState(false)

  // 渲染消息气泡
  const renderMessage = (msg: Message) => (
    <div key={msg.id} style={{
      display: 'flex',
      justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
      gap: 10,
    }}>
      {msg.role === 'assistant' && (
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 18, color: '#fff' }}>{ICONS.robot}</span>
        </div>
      )}
      <div style={{
        maxWidth: '70%',
        borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        padding: '12px 16px',
        lineHeight: 1.7, fontSize: 14,
        whiteSpace: 'pre-wrap', wordBreak: 'break-word',
        ...(msg.role === 'user' ? {
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: '#fff',
        } : {
          background: '#f6f8fc', color: '#333',
        }),
      }}>
        {msg.content}
      </div>
      {msg.role === 'user' && (
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#e8ecf3',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 16 }}>{ICONS.user}</span>
        </div>
      )}
    </div>
  )

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {/* 左侧 — 手机 Mock */}
      <div style={{
        width: '30%', minWidth: 380,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '30px 24px',
        background: 'linear-gradient(180deg, #f0f2f8 0%, #fff 100%)',
      }}>
        <TuijianPhoneMockup
          addedComponents={canvas.addedComponents}
          onAddComponent={handleAddComponent}
          onRemoveComponent={handleRemoveComponent}
          onReorder={handleReorder}
          onSelectOpen={() => setIsSelectorOpen(!isSelectorOpen)}
          isSelectorOpen={isSelectorOpen}
        />
      </div>

      {/* 右侧 — AI 聊天 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#fff', borderLeft: '1px solid #eef0f5' }}>
        {/* 聊天标题栏 */}
        <div style={{
          padding: '16px 28px',
          borderBottom: '1px solid #eef0f5',
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}>
          <span style={{ fontSize: 22 }}>{ICONS.robot}</span>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#fff', margin: 0 }}>AI 排版助手 — {canvas.name}</h2>
            <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.75)', margin: '4px 0 0' }}>
              通过自然语言调整手机 Mock 内容排布
            </p>
          </div>
        </div>

        {/* 消息列表 */}
        <div style={{
          flex: 1, overflowY: 'auto',
          padding: '20px 28px',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {canvas.messages.map(renderMessage)}

          <div ref={chatEndRef} />

          {canvas.isLoading && canvas.streamingContent && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <span style={{ fontSize: 18, color: '#fff' }}>{ICONS.robot}</span>
              </div>
              <div style={{
                maxWidth: '70%', borderRadius: '18px 18px 18px 4px',
                padding: '12px 16px', lineHeight: 1.7, fontSize: 14,
                whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                background: '#f6f8fc', color: '#333',
              }}>
                {canvas.streamingContent}
                <span style={{
                  display: 'inline-block', width: 7, height: 14, marginLeft: 1,
                  background: '#999', animation: 'blink 1s infinite',
                  borderRadius: 1, verticalAlign: 'middle',
                }} />
              </div>
            </div>
          )}

          {canvas.isLoading && !canvas.streamingContent && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <span style={{ fontSize: 18, color: '#fff' }}>{ICONS.robot}</span>
              </div>
              <div style={{
                background: '#f6f8fc', borderRadius: '18px 18px 18px 4px',
                padding: '12px 20px', display: 'flex', gap: 4, alignItems: 'center',
              }}>
                {[0, 0.15, 0.3].map((delay, i) => (
                  <span key={i} style={{
                    width: 8, height: 8, borderRadius: '50%', background: '#999',
                    animation: 'bounce 1s infinite', animationDelay: `${delay}s`,
                  }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 输入区 */}
        <div style={{ padding: '16px 24px 20px', borderTop: '1px solid #eef0f5', background: '#fafbfe' }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }}>
            <div style={{
              flex: 1, background: '#fff', border: '1.5px solid #d9dde8',
              borderRadius: 22, padding: '10px 18px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <textarea
                value={canvas.inputValue}
                onChange={(e) => updateCanvas(canvas.id, { inputValue: e.target.value })}
                onKeyDown={handleKeyDown}
                placeholder="描述你想调整的布局效果..."
                rows={1}
                style={{
                  width: '100%', border: 'none', outline: 'none', resize: 'none',
                  fontSize: 14, color: '#333',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", PingFang SC, sans-serif',
                  lineHeight: 1.5, maxHeight: 120, minHeight: 22,
                }}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!canvas.inputValue.trim() || canvas.isLoading}
              style={{
                width: 46, height: 46, borderRadius: '50%',
                background: (!canvas.inputValue.trim() || canvas.isLoading)
                  ? '#c5cae0' : 'linear-gradient(135deg, #667eea, #764ba2)',
                color: '#fff', border: 'none',
                cursor: (!canvas.inputValue.trim() || canvas.isLoading) ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, transition: 'all 0.2s', flexShrink: 0,
                boxShadow: '0 4px 14px rgba(102,126,234,0.35)',
              }}
            >
              {ICONS.arrowRight}
            </button>
          </div>
          <div style={{ marginTop: 10, textAlign: 'center', fontSize: 11.5, color: '#bbb' }}>
            按 Enter 发送 · AI 助手可调整组件排布、间距、缩放等
          </div>
        </div>
      </div>
    </div>
  )
}

// ========== 主组件 ==========
const AiWorkspace = () => {
  const { defaultBusiness } = useSettingsStore()
  const [canvases, setCanvases] = useState<CanvasData[]>([
    createNewCanvas(1, '画布 1'),
    createNewCanvas(2, '画布 2'),
  ])
  const [activeId, setActiveId] = useState(1)

  const activeCanvas = canvases.find(c => c.id === activeId)!

  const updateCanvas = useCallback((id: number, patch: Partial<CanvasData>) => {
    setCanvases(prev => prev.map(c => c.id === id ? { ...c, ...patch } : c))
  }, [])

  const handleCreateCanvas = () => {
    const nextNum = canvases.length + 1
    const newCanvas = createNewCanvas(Date.now(), `画布 ${nextNum}`)
    setCanvases(prev => [...prev, newCanvas])
    setActiveId(newCanvas.id)
  }

  const handleCloseCanvas = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    if (canvases.length <= 1) return
    setCanvases(prev => prev.filter(c => c.id !== id))
    if (activeId === id) {
      const remaining = canvases.filter(c => c.id !== id)
      setActiveId(remaining[Math.max(0, remaining.length - 1)].id)
    }
  }

  if (defaultBusiness !== 'tuijian') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: 'calc(100vh - 80px)', color: '#999', flexDirection: 'column', gap: 12,
      }}>
        <div style={{ fontSize: 48, color: '#ddd' }}>{ICONS.robot}</div>
        <p style={{ fontSize: 16, margin: 0 }}>AI 工作台目前仅支持推栏业务</p>
        <p style={{ fontSize: 13, color: '#bbb', margin: 0 }}>请在顶部切换至「推栏」业务线</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 80px)', background: '#f5f6fa' }}>

      {/* Tab 栏 */}
      <div style={{
        display: 'flex', alignItems: 'center',
        background: '#fff', borderBottom: '2px solid #eef0f5',
        paddingLeft: 24, paddingRight: 16, paddingTop: 0, userSelect: 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', flex: 1 }}>
          {canvases.map(canvas => {
            const isActive = canvas.id === activeId
            return (
              <div
                key={canvas.id}
                onClick={() => setActiveId(canvas.id)}
                style={{
                  position: 'relative',
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '12px 20px', cursor: 'pointer',
                  marginBottom: -2, transition: 'all 0.15s ease',
                  ...(isActive ? {
                    background: '#f5f6fa',
                    borderTopLeftRadius: 10, borderTopRightRadius: 10,
                    borderBottom: '2px solid transparent',
                  } : {
                    borderBottom: '2px solid transparent',
                  }),
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = '#fafbfe'
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'transparent'
                }}
              >
                <span style={{
                  fontSize: 13.5, fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#667eea' : '#888', whiteSpace: 'nowrap',
                }}>
                  {canvas.name}
                </span>
                {canvases.length > 1 && (
                  <span
                    onClick={(e) => handleCloseCanvas(canvas.id, e)}
                    style={{
                      fontSize: 11, color: '#ccc', cursor: 'pointer', lineHeight: 1,
                      padding: '2px 3px', borderRadius: 4, transition: 'color 0.15s',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      width: 16, height: 16,
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#e74c3c'; e.currentTarget.style.background = '#fee' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#ccc'; e.currentTarget.style.background = 'transparent' }}
                  >
                    {ICONS.close}
                  </span>
                )}
                {isActive && (
                  <div style={{
                    position: 'absolute', bottom: -2, left: 0, right: 0, height: 2,
                    background: 'linear-gradient(90deg, #667eea, #764ba2)', borderRadius: 1,
                  }} />
                )}
              </div>
            )
          })}
        </div>

        <button
          onClick={handleCreateCanvas}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 32, height: 32, borderRadius: 8, border: '1.5px solid #d9dde8',
            background: '#fff', color: '#999', cursor: 'pointer', fontSize: 18,
            marginBottom: 8, transition: 'all 0.15s', flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#667eea'
            e.currentTarget.style.color = '#667eea'
            e.currentTarget.style.background = '#f6f8fc'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#d9dde8'
            e.currentTarget.style.color = '#999'
            e.currentTarget.style.background = '#fff'
          }}
          title="新建画布"
        >
          {ICONS.plus}
        </button>
      </div>

      {/* 当前激活画布 */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <CanvasPanel canvas={activeCanvas} updateCanvas={updateCanvas} />
      </div>

    </div>
  )
}

export default AiWorkspace
