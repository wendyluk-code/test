import { useState, useEffect } from 'react'
import { Tabs, Tag, Input, Typography, message, Empty, Tree } from 'antd'
import { SearchOutlined, CopyOutlined, CheckOutlined } from '@ant-design/icons'
import { components, componentCategories, type ComponentCategory } from '@/mock/components'
import { useSettingsStore } from '@/stores/settingsStore'
import type { DataNode } from 'antd/es/tree'

const { Title, Text, Paragraph } = Typography

export default function Components() {
  const [selectedId, setSelectedId] = useState(components[0]?.id || '')
  const [searchText, setSearchText] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('preview')
  const [showCategory, setShowCategory] = useState(false)
  const defaultBusiness = useSettingsStore(s => s.defaultBusiness)

  const businessComponents = components.filter(c => c.business === defaultBusiness)

  // 业务切换时，重置选中项
  useEffect(() => {
    if (businessComponents.length > 0 && !businessComponents.find(c => c.id === selectedId)) {
      setSelectedId(businessComponents[0].id)
    }
  }, [defaultBusiness])

  // 切换组件时重置 tab
  useEffect(() => {
    setActiveTab('preview')
  }, [selectedId])

  const selected = businessComponents.find(c => c.id === selectedId) || businessComponents[0]

  const filteredComponents = businessComponents.filter(c =>
    c.name.toLowerCase().includes(searchText.toLowerCase()) ||
    c.tags.some(tag => tag.toLowerCase().includes(searchText.toLowerCase()))
  )

  // 按分类分组
  const groupedComponents = componentCategories.reduce<Record<ComponentCategory, typeof businessComponents>>((acc, cat) => {
    const items = filteredComponents.filter(c => c.category === cat)
    if (items.length > 0) acc[cat] = items
    return acc
  }, {} as Record<ComponentCategory, typeof businessComponents>)

  // 分类树数据
  const treeData: DataNode[] = [
    { title: `全部 (${filteredComponents.length})`, key: 'all' },
    ...componentCategories
      .filter(cat => groupedComponents[cat])
      .map(cat => ({
        title: `${cat} (${groupedComponents[cat].length})`,
        key: cat,
      }))
  ]

  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const displayComponents = selectedCategory === 'all'
    ? filteredComponents
    : filteredComponents.filter(c => c.category === selectedCategory)

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedId(id)
    message.success('代码已复制')
    setTimeout(() => setCopiedId(null), 2000)
  }

  // 说明 Tab 内容
  const renderSpecTab = () => {
    if (!selected) return null
    const spec = selected.designSpec
    return (
      <div style={{ padding: '8px 0' }}>
        <Title level={5} style={{ marginTop: 0 }}>{selected.name}</Title>
        <Text type="secondary">{selected.description}</Text>

        {/* 用途 */}
        <div style={{ marginTop: 20 }}>
          <Text strong style={{ fontSize: 14 }}>📌 用途</Text>
          <Paragraph style={{ marginTop: 8, color: '#555' }}>{selected.usage}</Paragraph>
        </div>

        {/* 适用场景 */}
        <div style={{ marginTop: 20 }}>
          <Text strong style={{ fontSize: 14 }}>🎯 适用场景</Text>
          <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {selected.scenarios.map((s, i) => (
              <Tag key={i} color="blue" style={{ margin: 0 }}>{s}</Tag>
            ))}
          </div>
        </div>

        {/* 设计规范 */}
        <div style={{ marginTop: 20 }}>
          <Text strong style={{ fontSize: 14 }}>🎨 设计规范</Text>
          <div style={{
            marginTop: 12,
            background: '#fafafa',
            borderRadius: 8,
            padding: 16,
            border: '1px solid #f0f0f0'
          }}>
            {/* 颜色 */}
            <div style={{ marginBottom: 14 }}>
              <Text strong style={{ fontSize: 13, color: '#666' }}>颜色</Text>
              <div style={{ marginTop: 6, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {spec.colors.map((c, i) => (
                  <Tag key={i} style={{ margin: 0, fontSize: 12 }}>{c}</Tag>
                ))}
              </div>
            </div>

            {/* 圆角 */}
            <div style={{ marginBottom: 14 }}>
              <Text strong style={{ fontSize: 13, color: '#666' }}>圆角</Text>
              <div style={{ marginTop: 4 }}><Text style={{ fontSize: 13 }}>{spec.borderRadius}</Text></div>
            </div>

            {/* 间距 */}
            <div style={{ marginBottom: 14 }}>
              <Text strong style={{ fontSize: 13, color: '#666' }}>间距</Text>
              <div style={{ marginTop: 4 }}><Text style={{ fontSize: 13 }}>{spec.spacing}</Text></div>
            </div>

            {/* 字体 */}
            <div style={{ marginBottom: 14 }}>
              <Text strong style={{ fontSize: 13, color: '#666' }}>字体大小</Text>
              <div style={{ marginTop: 4 }}><Text style={{ fontSize: 13 }}>{spec.fontSize}</Text></div>
            </div>

            {/* 交互反馈 */}
            <div>
              <Text strong style={{ fontSize: 13, color: '#666' }}>交互反馈</Text>
              <div style={{ marginTop: 4 }}><Text style={{ fontSize: 13 }}>{spec.interaction}</Text></div>
            </div>
          </div>
        </div>

        {/* 标签 */}
        <div style={{ marginTop: 20 }}>
          <Text strong style={{ fontSize: 14 }}>🏷️ 标签</Text>
          <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {selected.tags.map(tag => (
              <Tag key={tag} color="cyan">{tag}</Tag>
            ))}
            <Tag color="geekblue">{selected.category}</Tag>
          </div>
        </div>
      </div>
    )
  }

  if (businessComponents.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 120px)' }}>
        <Empty description="当前业务下暂无组件" />
      </div>
    )
  }

  if (!selected) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 'calc(100vh - 120px)' }}>
        <Empty description="未选择组件" />
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 120px)' }}>
      {/* 左侧：分类树 + 组件列表 */}
      <div style={{
        width: 280,
        borderRight: '1px solid #f0f0f0',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* 搜索框 */}
        <div style={{ padding: '12px 16px 8px' }}>
          <Input
            
            placeholder="搜索组件..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            onFocus={() => setShowCategory(true)}
            onBlur={() => setTimeout(() => setShowCategory(false), 200)}
          />
        </div>

        {/* 分类树 - 仅搜索框聚焦时显示 */}
        {showCategory && (
          <div style={{ padding: '0 16px' }}>
            <Tree
              treeData={treeData}
              defaultSelectedKeys={['all']}
              onSelect={(keys) => {
                setSelectedCategory((keys[0] as string) || 'all')
                setShowCategory(false)
              }}
              blockNode
              style={{ fontSize: 13 }}
            />
          </div>
        )}

        {/* 分割线 */}
        <div style={{ height: 1, background: '#f0f0f0', margin: '4px 16px' }} />

        {/* 组件列表 */}
        <div style={{ flex: 1, overflow: 'auto', padding: '8px 12px' }}>
          {displayComponents.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              style={{
                cursor: 'pointer',
                padding: '10px 12px',
                marginBottom: 4,
                borderRadius: 6,
                background: selectedId === item.id ? '#e6f7ff' : 'transparent',
                border: selectedId === item.id ? '1px solid #91d5ff' : '1px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <Text strong={selectedId === item.id} style={{ fontSize: 14 }}>{item.name}</Text>
                <Tag style={{ margin: 0, fontSize: 11, lineHeight: '18px' }}>{item.category}</Tag>
              </div>
              <Text type="secondary" style={{ fontSize: 12 }}>{item.description}</Text>
            </div>
          ))}
        </div>
      </div>

      {/* 右侧预览区 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* 标题栏 */}
        <div style={{
          padding: '12px 24px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          gap: 8
        }}>
          <Title level={5} style={{ margin: 0 }}>{selected.name}</Title>
          {selected.tags.map(tag => (
            <Tag key={tag} color="cyan" style={{ margin: 0 }}>{tag}</Tag>
          ))}
          <Tag color="geekblue" style={{ margin: 0 }}>{selected.category}</Tag>
        </div>

        {/* Tab 内容区 */}
        <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={[
              {
                key: 'preview',
                label: '预览',
                children: (
                  <div
                    style={{
                      background: '#f5f5f5',
                      borderRadius: 8,
                      padding: 24,
                      minHeight: 300,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    dangerouslySetInnerHTML={{ __html: selected.preview }}
                  />
                )
              },
              {
                key: 'code',
                label: '代码',
                children: (
                  <div style={{ position: 'relative' }}>
                    <pre style={{
                      background: '#1e1e1e',
                      color: '#d4d4d4',
                      padding: 16,
                      borderRadius: 8,
                      overflow: 'auto',
                      fontSize: 13,
                      lineHeight: 1.6,
                      maxHeight: 500
                    }}>
                      <code>{selected.code}</code>
                    </pre>
                    <button
                      onClick={() => handleCopy(selected.code, selected.id)}
                      style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        background: copiedId === selected.id ? '#52c41a' : '#1890ff',
                        color: '#fff',
                        border: 'none',
                        borderRadius: 4,
                        padding: '6px 12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: 13
                      }}
                    >
                      {copiedId === selected.id ? <CheckOutlined /> : <CopyOutlined />}
                      {copiedId === selected.id ? '已复制' : '复制代码'}
                    </button>
                  </div>
                )
              },
              {
                key: 'info',
                label: '说明',
                children: renderSpecTab()
              }
            ]}
          />
        </div>
      </div>
    </div>
  )
}
