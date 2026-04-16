import { Button, Space } from 'antd'
import { BellOutlined, QuestionCircleOutlined } from '@ant-design/icons'

const Header = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16 }}>
      <Space>
        <Button type="text" icon={<BellOutlined />} />
        <Button type="text" icon={<QuestionCircleOutlined />} />
      </Space>
    </div>
  )
}

export default Header
