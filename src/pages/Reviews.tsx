import { useState } from 'react'
import { Card, Button, Tag, Empty, Input, Avatar, List, Space, message, Modal } from 'antd'
import { RollbackOutlined, SendOutlined, MessageOutlined, UserOutlined, RobotOutlined, DeleteOutlined } from '@ant-design/icons'
import { useReviewStore, type ReviewVersion } from '@/stores/reviewStore'
import { useSettingsStore } from '@/stores/settingsStore'

interface Comment {
  id: string
  user: string
  content: string
  time: string
}

// Mock 对话数据
const mockConversations = [
  { id: 'conv-1', messages: [
    { role: 'user', content: '在推栏社区页加一个热门活动模块' },
    { role: 'assistant', content: '已生成可交互 Demo，预览如下：' },
  ]},
]

// Mock 评论数量
const mockCommentCounts: Record<string, number> = {}

const Reviews = () => {
  const { versions, removeVersion } = useReviewStore()
  const defaultBusiness = useSettingsStore(s => s.defaultBusiness)
  const businessVersions = versions.filter(v => v.business === defaultBusiness)
  const [selectedVersion, setSelectedVersion] = useState<ReviewVersion | null>(null)
  const [comments, setComments] = useState<Record<string, Comment[]>>({})
  const [commentInput, setCommentInput] = useState('')

  // 获取或生成对话数据
  const getConversation = (version: ReviewVersion) => {
    const mock = mockConversations.find(c => c.id === version.conversationId)
    if (mock) return mock.messages
    return [
      { role: 'user', content: version.title },
      { role: 'assistant', content: '已生成可交互 Demo，预览如下：' },
    ]
  }

  const handleCardClick = (version: ReviewVersion) => {
    setSelectedVersion(version)
    if (!mockCommentCounts[version.id]) {
      mockCommentCounts[version.id] = Math.floor(Math.random() * 5)
    }
  }

  const handleBack = () => {
    setSelectedVersion(null)
  }

  const handleAddComment = () => {
    if (!commentInput.trim() || !selectedVersion) return

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      user: '当前用户',
      content: commentInput,
      time: new Date().toLocaleString('zh-CN'),
    }

    setComments(prev => ({
      ...prev,
      [selectedVersion.id]: [...(prev[selectedVersion.id] || []), newComment],
    }))

    mockCommentCounts[selectedVersion.id] = (mockCommentCounts[selectedVersion.id] || 0) + 1
    setCommentInput('')
    message.success('评论已添加')
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个版本吗？',
      onOk: () => {
        removeVersion(id)
        if (selectedVersion?.id === id) {
          setSelectedVersion(null)
        }
        message.success('已删除')
      },
    })
  }

  // 详情页
  if (selectedVersion) {
    const conversations = getConversation(selectedVersion)
    const versionComments = comments[selectedVersion.id] || []

    return (
      <div style={{ height: 'calc(100vh - 120px)' }}>
        <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Button icon={<RollbackOutlined />} onClick={handleBack}>返回列表</Button>
          <Space>
            <Tag icon={<MessageOutlined />}>{mockCommentCounts[selectedVersion.id] || 0} 条评论</Tag>
            <Button danger icon={<DeleteOutlined />} onClick={(e) => handleDelete(selectedVersion.id, e as any)}>
              删除
            </Button>
          </Space>
        </div>

        <div style={{ display: 'flex', gap: 16, height: 'calc(100% - 60px)' }}>
          {/* 左侧对话记录 */}
          <div style={{ width: '40%', display: 'flex', flexDirection: 'column' }}>
            <Card title="对话记录" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ flex: 1, overflowY: 'auto' }}>
                {conversations.map((msg, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                      marginBottom: 16,
                    }}
                  >
                    {msg.role === 'assistant' && (
                      <Avatar icon={<RobotOutlined />} style={{ marginRight: 8, background: '#1890ff' }} />
                    )}
                    <div
                      style={{
                        maxWidth: '80%',
                        padding: '10px 14px',
                        borderRadius: msg.role === 'user' ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
                        background: msg.role === 'user' ? '#1890ff' : '#f0f0f0',
                        color: msg.role === 'user' ? '#fff' : '#333',
                      }}
                    >
                      {msg.content}
                    </div>
                    {msg.role === 'user' && (
                      <Avatar icon={<UserOutlined />} style={{ marginLeft: 8, background: '#52c41a' }} />
                    )}
                  </div>
                ))}
              </div>

              {/* 评论列表 */}
              {versionComments.length > 0 && (
                <div style={{ borderTop: '1px solid #f0f0f0', marginTop: 16, paddingTop: 16 }}>
                  <div style={{ fontWeight: 'bold', marginBottom: 12 }}>评论</div>
                  <List
                    dataSource={versionComments}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar icon={<UserOutlined />} />}
                          title={<span>{item.user} <span style={{ fontSize: 12, color: '#999' }}>{item.time}</span></span>}
                          description={item.content}
                        />
                      </List.Item>
                    )}
                  />
                </div>
              )}

              {/* 添加评论 */}
              <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: 16, marginTop: 16 }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Input.TextArea
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="添加评论..."
                    autoSize={{ minRows: 2, maxRows: 4 }}
                    style={{ flex: 1 }}
                  />
                  <Button type="primary" icon={<SendOutlined />} onClick={handleAddComment} />
                </div>
              </div>
            </Card>
          </div>

          {/* 右侧 Demo 预览 */}
          <div style={{ flex: 1 }}>
            <Card title="Demo 预览">
              <iframe
                srcDoc={selectedVersion.previewCode}
                style={{ width: '100%', height: 400, border: '1px solid #ddd', borderRadius: 8 }}
                title="Preview"
                sandbox="allow-scripts"
              />
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // 列表页
  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>评审中心</h2>
      {businessVersions.length === 0 ? (
        <Empty description="暂无保存的版本，请先在 AI 工作台生成并保存" />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {businessVersions.map((version) => (
            <Card
              key={version.id}
              hoverable
              onClick={() => handleCardClick(version)}
              style={{ cursor: 'pointer' }}
              actions={[
                <Button key="delete" type="text" danger icon={<DeleteOutlined />} onClick={(e) => handleDelete(version.id, e as any)}>
                  删除
                </Button>,
              ]}
            >
              <Card.Meta
                title={version.title}
                description={
                  <div>
                    <div style={{ marginBottom: 8, color: '#999' }}>生成时间: {version.createdAt}</div>
                    <Tag icon={<MessageOutlined />}>{mockCommentCounts[version.id] || 0} 条评论</Tag>
                  </div>
                }
              />
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default Reviews
