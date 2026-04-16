/**
 * MiniMax AI API 调用封装
 * 兼容 OpenAI Chat Completions 格式
 */

const API_BASE_URL = 'https://api.minimax.chat/v1'

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface StreamCallbacks {
  onChunk: (text: string) => void
  onDone: () => void
  onError: (error: Error) => void
}

/**
 * 发送流式聊天请求
 */
export async function streamChat(
  messages: ChatMessage[],
  callbacks: StreamCallbacks,
): Promise<void> {
  const apiKey = import.meta.env.VITE_AI_API_KEY

  if (!apiKey) {
    callbacks.onError(new Error('未配置 API Key，请在 .env.local 中设置 VITE_AI_API_KEY'))
    return
  }

  try {
    const response = await fetch(`${API_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'Hailuo-Chat',
        messages,
        temperature: 0.7,
        max_tokens: 2048,
        stream: true, // 启用流式输出
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(`API 错误 (${response.status}): ${errorData.error?.message || response.statusText}`)
    }

    const reader = response.body?.getReader()
    if (!reader) {
      throw new Error('无法读取响应流')
    }

    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || '' // 保留未完成的行

      for (const line of lines) {
        const trimmedLine = line.trim()
        if (!trimmedLine || trimmedLine === 'data: [DONE]') {
          if (trimmedLine === 'data: [DONE]') {
            callbacks.onDone()
          }
          continue
        }

        if (trimmedLine.startsWith('data: ')) {
          try {
            const jsonStr = trimmedLine.slice(6)
            const data = JSON.parse(jsonStr)
            const content = data.choices?.[0]?.delta?.content
            if (content) {
              callbacks.onChunk(content)
            }
          } catch {
            // 忽略解析错误，继续处理下一行
          }
        }
      }
    }

    // 如果没有收到 [DONE]，也触发完成
    callbacks.onDone()
  } catch (error) {
    callbacks.onError(error instanceof Error ? error : new Error(String(error)))
  }
}

/**
 * 构建系统提示词
 */
export function buildSystemPrompt(): string {
  return `你是一个专业的 UI 布局排版助手，帮助用户通过自然语言描述来调整手机 Mock 预览中的内容排布。

当前手机 Mock 展示的内容包括：
- 游戏头部导航栏（剑网3主题）
- 帖子信息流列表（社区帖子卡片）

你可以帮助用户完成以下操作：
1. 调整组件间距、边距、内边距
2. 添加或删除组件
3. 修改缩放比例
4. 调整显示顺序和数量
5. 修改颜色、字体大小等样式属性

请用中文回复，语气友好专业。如果用户的问题与布局排版无关，礼貌地引导回主题。
回复时简洁明了，避免过多冗余文字。`
}
