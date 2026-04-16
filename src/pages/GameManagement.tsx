import { Table, Button, Tag, Space } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { PlusOutlined } from '@ant-design/icons'
import { useGameStore } from '@/stores/gameStore'

interface GameRecord {
  id: string
  name: string
  type: string
  status: 'online' | 'offline' | 'maintenance'
  players: number
  updateTime: string
}

const GameManagement = () => {
  const { games } = useGameStore()

  const columns: ColumnsType<GameRecord> = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '游戏名称', dataIndex: 'name', key: 'name' },
    { title: '类型', dataIndex: 'type', key: 'type' },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colorMap: Record<string, string> = {
          online: 'green',
          offline: 'red',
          maintenance: 'orange',
        }
        const textMap: Record<string, string> = {
          online: '在线',
          offline: '下线',
          maintenance: '维护中',
        }
        return <Tag color={colorMap[status]}>{textMap[status]}</Tag>
      },
    },
    { title: '在线人数', dataIndex: 'players', key: 'players' },
    { title: '更新时间', dataIndex: 'updateTime', key: 'updateTime' },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link" size="small">编辑</Button>
          <Button type="link" size="small" danger>删除</Button>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>游戏管理</h2>
        <Button type="primary" icon={<PlusOutlined />}>添加游戏</Button>
      </div>
      <Table columns={columns} dataSource={games} rowKey="id" />
    </div>
  )
}

export default GameManagement
