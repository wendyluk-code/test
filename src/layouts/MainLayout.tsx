import { useState, useEffect } from 'react'
import { Layout, Menu, Select, theme } from 'antd'
import { useNavigate, useLocation, Outlet } from 'react-router-dom'
import {
  BookOutlined,
  AppstoreOutlined,
  RobotOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { useSettingsStore, businessOptions } from '@/stores/settingsStore'

const { Header, Sider, Content } = Layout

const menuItems = [
  {
    key: '/knowledge',
    icon: <BookOutlined />,
    label: '知识库',
  },
  {
    key: '/components',
    icon: <AppstoreOutlined />,
    label: '组件库',
  },
  {
    key: '/ai-workspace',
    icon: <RobotOutlined />,
    label: 'AI工作台',
  },

  {
    key: '/settings',
    icon: <SettingOutlined />,
    label: '设置',
  },
]

const MainLayout = () => {
  const { defaultBusiness, setDefaultBusiness } = useSettingsStore()
  const [selectedBusiness, setSelectedBusiness] = useState(defaultBusiness)
  const navigate = useNavigate()
  const location = useLocation()
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  useEffect(() => {
    setSelectedBusiness(defaultBusiness)
  }, [defaultBusiness])

  const handleBusinessChange = (value: string) => {
    setSelectedBusiness(value as any)
    setDefaultBusiness(value as any)
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', padding: '0 24px', background: colorBgContainer, borderBottom: '1px solid #f0f0f0' }}>
        <div style={{ width: 200, fontSize: 18, fontWeight: 'bold' }}>推栏产品业务管理后台</div>
        <Select
          value={selectedBusiness}
          onChange={handleBusinessChange}
          options={businessOptions}
          style={{ width: 120 }}
        />
      </Header>
      <Layout>
        <Sider width={200} style={{ background: colorBgContainer }}>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={menuItems}
            onClick={({ key }) => navigate(key)}
            style={{ height: '100%', borderRight: 0 }}
          />
        </Sider>
        <Layout style={{ padding: '0 24px 24px' }}>
          <Content
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default MainLayout
