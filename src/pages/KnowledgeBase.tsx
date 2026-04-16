import { useState, useMemo } from 'react'
import { Input, Tree, Card, Tag, Button, Drawer, Descriptions, Space, message, Empty } from 'antd'
import { SearchOutlined, FileTextOutlined, AppstoreOutlined, FolderOutlined } from '@ant-design/icons'
import type { DataNode } from 'antd/es/tree'
import { knowledgeBaseDocs, knowledgeModules, communitySubModules, type KnowledgeDoc, type KnowledgeModule, type CommunitySubModule } from '@/mock/knowledgeBase'
import { useSettingsStore, businessOptions } from '@/stores/settingsStore'

const typeMap: Record<KnowledgeDoc['type'], string> = {
  'PRD': '文档',
  '设计稿': '设计',
  '复盘': '复盘',
}

const typeColorMap: Record<KnowledgeDoc['type'], string> = {
  'PRD': 'blue',
  '设计稿': 'purple',
  '复盘': 'orange',
}

const moduleColorMap: Record<string, string> = {
  '首页': '#1890ff',
  '社区': '#52c41a',
  '发布': '#fa8c16',
  '消息': '#eb2f96',
  '我的': '#722ed1',
  '游戏工具': '#13c2c2',
  '活动中心': '#faad14',
}

// 构建模块树数据：社区下展开子模块，其他为叶子节点
const buildModuleTreeData = (): DataNode[] => {
  const root: DataNode[] = [{ title: `全部`, key: 'all' }]
  knowledgeModules.forEach((mod) => {
    if (mod === '社区') {
      // 社区有子节点
      const children: DataNode[] = communitySubModules.map((sub) => ({
        title: `${sub}`,
        key: `社区-${sub}`,
      }))
      root.push({ title: `${mod}`, key: mod, children })
    } else {
      root.push({ title: `${mod}`, key: mod })
    }
  })
  return root
}

const KnowledgeBase = () => {
  const { defaultBusiness } = useSettingsStore()
  const [searchText, setSearchText] = useState('')
  const [selectedModule, setSelectedModule] = useState<string>('all')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [currentDoc, setCurrentDoc] = useState<KnowledgeDoc | null>(null)

  // 解析选中的 key 为 module 和 subModule
  const parseSelectedKey = (key: string): { module: string; subModule?: string } => {
    if (key.startsWith('社区-')) {
      const sub = key.replace('社区-', '') as CommunitySubModule
      return { module: '社区', subModule: sub }
    }
    return { module: key }
  }

  const filteredDocs = useMemo(() => {
    return knowledgeBaseDocs.filter((doc) => {
      const matchBusiness = doc.business === defaultBusiness
      let matchModule = true
      if (selectedModule !== 'all') {
        const parsed = parseSelectedKey(selectedModule)
        if (parsed.subModule) {
          matchModule = doc.module === parsed.module && doc.subModule === parsed.subModule
        } else {
          matchModule = doc.module === parsed.module
        }
      }
      const matchSearch = doc.title.toLowerCase().includes(searchText.toLowerCase())
      return matchBusiness && matchModule && matchSearch
    })
  }, [searchText, selectedModule, defaultBusiness])

  const handleCardClick = (doc: KnowledgeDoc) => {
    setCurrentDoc(doc)
    setDrawerOpen(true)
  }

  const handleComponentClick = (component: string) => {
    message.info(`跳转到组件: ${component}`)
  }

  const currentBusinessLabel = businessOptions.find(o => o.value === defaultBusiness)?.label || defaultBusiness

  const getModuleLabel = (doc: KnowledgeDoc): string => {
    if (doc.subModule) {
      return `${doc.module} / ${doc.subModule}`
    }
    return doc.module
  }

  const treeData = buildModuleTreeData()

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 120px)' }}>
      {/* 左侧功能模块树（仅推栏业务展示） */}
      {defaultBusiness === 'tuijian' && (
        <div style={{ width: 220, borderRight: '1px solid #f0f0f0', paddingRight: 16, marginRight: 16, overflowY: 'auto' }}>
          <div style={{ marginBottom: 12, fontWeight: 'bold', color: '#1890ff' }}>
            📂 功能模块
          </div>
          <Tree
            treeData={treeData}
            defaultSelectedKeys={['all']}
            onSelect={(keys) => setSelectedModule(keys[0] as string)}
            blockNode
            style={{ fontSize: 13 }}
          />
        </div>
      )}

      {/* 右侧内容 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 搜索框 */}
        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="搜索产品文档..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
          />
          <span style={{ marginLeft: 16, color: '#999' }}>
            共 {filteredDocs.length} 个文档
          </span>
        </div>

        {/* 文档列表 */}
        {filteredDocs.length === 0 ? (
          <Empty description="暂无文档" />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
            {filteredDocs.map((doc) => (
              <Card
                key={doc.id}
                hoverable
                onClick={() => handleCardClick(doc)}
                style={{ cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <FileTextOutlined style={{ fontSize: 18, color: '#1890ff' }} />
                  <Tag color={typeColorMap[doc.type]}>{typeMap[doc.type]}</Tag>
                </div>
                <h4 style={{ marginBottom: 8, fontSize: 14 }}>{doc.title}</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                  <Tag
                    icon={<FolderOutlined />}
                    color={moduleColorMap[doc.module] || '#999'}
                    style={{ margin: 0 }}
                  >
                    {getModuleLabel(doc)}
                  </Tag>
                  <span style={{ fontSize: 11, color: '#bbb' }}>v{doc.version}</span>
                </div>
                <p style={{ fontSize: 12, color: '#999', marginTop: 8 }}>{doc.updatedBy} · {doc.updatedAt}</p>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* 文档详情抽屉 */}
      <Drawer
        title={currentDoc?.title}
        placement="right"
        width={520}
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        {currentDoc && (
          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="类型">
              <Tag color={typeColorMap[currentDoc.type]}>{typeMap[currentDoc.type]}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="业务线">{currentBusinessLabel}</Descriptions.Item>
            <Descriptions.Item label="功能模块">
              <Tag icon={<FolderOutlined />} color={moduleColorMap[currentDoc.module] || '#999'}>
                {getModuleLabel(currentDoc)}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="版本">{currentDoc.version}</Descriptions.Item>
            <Descriptions.Item label="更新人">{currentDoc.updatedBy}</Descriptions.Item>
            <Descriptions.Item label="更新时间">{currentDoc.updatedAt}</Descriptions.Item>
            <Descriptions.Item label="关联组件">
              <Space wrap size={[4, 4]}>
                {currentDoc.relatedComponents.map((comp) => (
                  <Button
                    key={comp}
                    size="small"
                    icon={<AppstoreOutlined />}
                    onClick={() => handleComponentClick(comp)}
                  >
                    {comp}
                  </Button>
                ))}
              </Space>
            </Descriptions.Item>
          </Descriptions>
        )}
      </Drawer>
    </div>
  )
}

export default KnowledgeBase
