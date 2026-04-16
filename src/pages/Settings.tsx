import { Form, Select, Button, Card, message } from 'antd'
import { SaveOutlined } from '@ant-design/icons'
import { useSettingsStore, businessOptions, type BusinessType } from '@/stores/settingsStore'

const Settings = () => {
  const [form] = Form.useForm()
  const { defaultBusiness, setDefaultBusiness } = useSettingsStore()

  const handleFinish = (values: { defaultBusiness: BusinessType }) => {
    setDefaultBusiness(values.defaultBusiness)
    const label = businessOptions.find(o => o.value === values.defaultBusiness)?.label
    message.success(`已保存，默认业务已设置为：${label}`)
  }

  return (
    <div style={{ maxWidth: 500 }}>
      <h2 style={{ marginBottom: 24 }}>系统设置</h2>
      <Card>
        <Form
          form={form}
          layout="vertical"
          initialValues={{ defaultBusiness }}
          onFinish={handleFinish}
        >
          <Form.Item
            name="defaultBusiness"
            label="默认业务"
            rules={[{ required: true, message: '请选择默认业务' }]}
          >
            <Select options={businessOptions} placeholder="选择默认业务" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
              保存设置
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Settings
