import React from 'react';
import ReactDOM from 'react-dom';
import { Button, Card, Col, Divider, Row, Space, Statistic, Steps, Tag, Typography, Upload } from 'antd';

const { Title, Paragraph, Text } = Typography;
const { Dragger } = Upload;

const summaryData = [
  { title: '流程复杂度评分', value: 82, suffix: '/ 100' },
  { title: '节点数量', value: 26, suffix: '个' },
  { title: '步骤分类', value: 'Clean 12 / Join 5 / Transform 9', suffix: '' },
];

const modelingLayers = [
  {
    key: 'ODS层（原始数据）',
    points: ['CRM客户信息表', '订单主表', '营销活动日志'],
    color: '#cfe1ff',
  },
  {
    key: 'DWD层（清洗明细层）',
    points: ['主键修复与空值补齐', '维度字段标准化（地区、渠道）', '按客户+订单粒度生成明细'],
    color: '#d9f7e8',
  },
  {
    key: 'DM层（分析层）',
    points: ['客户价值分层主题宽表', '渠道转化漏斗分析表', '月度复购率指标集'],
    color: '#ffeccc',
  },
];

const PrepAssistantPrototype = () => {
  return (
    <div
      style={{
        background: '#f5f7fb',
        minHeight: '100vh',
        padding: 24,
        color: '#1f2a44',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
      }}
    >
      <Card
        bordered={false}
        style={{ borderRadius: 10, boxShadow: '0 8px 24px rgba(15, 35, 95, 0.08)', marginBottom: 16 }}
      >
        <Row align="middle" gutter={16}>
          <Col flex="auto">
            <Title level={4} style={{ marginBottom: 8 }}>
              Prep智能数据建模助手（本地工具）
            </Title>
            <Text type="secondary">上传 Tableau Prep（.tflx）流程文件，自动完成数据流程解析与建模分层建议。</Text>
          </Col>
          <Col>
            <Tag color="processing">本地解析模式</Tag>
          </Col>
        </Row>

        <Divider style={{ margin: '16px 0' }} />

        <Space direction="vertical" style={{ width: '100%' }} size={16}>
          <Dragger accept=".tflx" multiple={false} showUploadList={false} style={{ borderRadius: 8 }}>
            <p style={{ marginBottom: 8, fontWeight: 600 }}>.tflx 文件拖拽上传区</p>
            <p style={{ marginBottom: 0, color: '#6b7280' }}>支持拖拽或点击上传，建议文件大小 &lt; 50MB</p>
          </Dragger>
          <Space>
            <Button type="primary" size="large">
              开始自动分析
            </Button>
            <Tag color="gold">解析中</Tag>
            <Tag color="green">完成：最新建模方案可查看</Tag>
          </Space>
        </Space>
      </Card>

      <Row gutter={16}>
        <Col span={6}>
          <Card title="流程分析面板" bordered={false} style={{ borderRadius: 10, height: '100%' }}>
            <Space direction="vertical" size={14} style={{ width: '100%' }}>
              {summaryData.map((item) => (
                <Card key={item.title} size="small" style={{ borderRadius: 8, background: '#fafbff' }}>
                  <Statistic title={item.title} value={item.value} suffix={item.suffix} valueStyle={{ fontSize: 18 }} />
                </Card>
              ))}

              <div>
                <Text strong>数据源类型</Text>
                <div style={{ marginTop: 8 }}>
                  <Tag color="blue">MySQL</Tag>
                  <Tag color="purple">Excel</Tag>
                  <Tag color="cyan">CSV</Tag>
                </div>
              </div>
            </Space>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="自动建模结果" bordered={false} style={{ borderRadius: 10 }}>
            <Paragraph type="secondary">系统按企业数据分层规范自动输出 ODS / DWD / DM 三层模型建议。</Paragraph>

            <Steps
              size="small"
              current={2}
              items={[{ title: 'ODS 原始接入' }, { title: 'DWD 数据清洗建模' }, { title: 'DM 分析主题输出' }]}
            />

            <Divider />

            <Space direction="vertical" style={{ width: '100%' }} size={12}>
              {modelingLayers.map((layer) => (
                <Card key={layer.key} size="small" style={{ borderRadius: 8, background: layer.color, border: 'none' }}>
                  <Text strong>{layer.key}</Text>
                  <ul style={{ margin: '8px 0 0 18px', padding: 0 }}>
                    {layer.points.map((point) => (
                      <li key={point} style={{ lineHeight: 1.7 }}>
                        {point}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </Space>
          </Card>
        </Col>

        <Col span={6}>
          <Card title="AI规则说明书" bordered={false} style={{ borderRadius: 10, height: '100%' }}>
            <Paragraph>
              本流程用于对<strong>客户交易数据</strong>进行清洗、标准化与分析准备，已自动识别 26
              个处理节点，Join 操作集中在客户主数据与订单事实表之间。
            </Paragraph>
            <Paragraph>
              建议将清洗后的明细结果作为 <Tag color="green">DWD 明细层</Tag>
              数据源，DM 层可直接复用生成客户分群与转化分析主题。
            </Paragraph>
            <Paragraph type="secondary" style={{ marginBottom: 0 }}>
              推荐后续动作：补充业务口径字典、校验关键指标映射、落地到本地调度任务。
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

ReactDOM.render(<PrepAssistantPrototype />, document.getElementById('container'));
