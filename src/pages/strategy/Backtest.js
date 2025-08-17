import React, { useState } from 'react';
import {
    Card,
    Form,
    Input,
    Select,
    Button,
    Row,
    Col,
    DatePicker,
    InputNumber,
    Table,
    Progress,
    Statistic,
    Tabs,
    Upload,
    message,
    Space,
    Divider,
    Alert
} from 'antd';
import {
    PlayCircleOutlined,
    UploadOutlined,
    DownloadOutlined,
    EyeOutlined,
    BarChartOutlined,
    LineChartOutlined,
    PieChartOutlined,
    SettingOutlined
} from '@ant-design/icons';

const { TextArea } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

const Backtest = () => {
    const [form] = Form.useForm();
    const [isRunning, setIsRunning] = useState(false);
    const [backtestResults, setBacktestResults] = useState(null);
    const [activeTab, setActiveTab] = useState('form');

    const products = [
        { value: 'CL', label: '原油期货 (CL)' },
        { value: 'GC', label: '黄金期货 (GC)' },
        { value: 'SI', label: '白银期货 (SI)' },
        { value: 'HG', label: '铜期货 (HG)' },
        { value: 'ZS', label: '大豆期货 (ZS)' },
        { value: 'ZC', label: '玉米期货 (ZC)' },
        { value: 'ZF', label: '铁矿石期货 (ZF)' }
    ];

    const strategies = [
        { value: 'trend_following', label: '趋势跟踪策略' },
        { value: 'mean_reversion', label: '均值回归策略' },
        { value: 'breakout', label: '突破策略' },
        { value: 'custom', label: '自定义策略' }
    ];

    const handleBacktest = async (values) => {
        setIsRunning(true);

        // 模拟回测过程
        setTimeout(() => {
            const mockResults = {
                summary: {
                    totalReturn: 23.45,
                    annualReturn: 18.67,
                    maxDrawdown: 12.34,
                    sharpeRatio: 1.56,
                    winRate: 68.5,
                    profitFactor: 2.34,
                    totalTrades: 156,
                    avgTrade: 0.15
                },
                trades: [
                    {
                        id: 1,
                        date: '2024-01-15',
                        type: '买入',
                        price: 78.50,
                        quantity: 100,
                        pnl: 2.50,
                        cumulative: 2.50
                    },
                    {
                        id: 2,
                        date: '2024-01-16',
                        type: '卖出',
                        price: 81.00,
                        quantity: 100,
                        pnl: 2.50,
                        cumulative: 5.00
                    },
                    {
                        id: 3,
                        date: '2024-01-17',
                        type: '买入',
                        price: 79.20,
                        quantity: 100,
                        pnl: -1.30,
                        cumulative: 3.70
                    }
                ],
                equity: [
                    { date: '2024-01-01', value: 100000 },
                    { date: '2024-01-02', value: 101200 },
                    { date: '2024-01-03', value: 102500 },
                    { date: '2024-01-04', value: 101800 },
                    { date: '2024-01-05', value: 103400 }
                ],
                monthly: [
                    { month: '2024-01', return: 3.4, trades: 45 },
                    { month: '2024-02', return: 2.8, trades: 38 },
                    { month: '2024-03', return: 4.2, trades: 52 },
                    { month: '2024-04', return: 1.9, trades: 41 }
                ]
            };

            setBacktestResults(mockResults);
            setIsRunning(false);
            message.success('回测完成！');
        }, 3000);
    };

    const summaryColumns = [
        {
            title: '指标',
            dataIndex: 'metric',
            key: 'metric',
            width: '50%'
        },
        {
            title: '数值',
            dataIndex: 'value',
            key: 'value',
            width: '50%',
            render: (value, record) => {
                if (record.type === 'percentage') {
                    return `${value}%`;
                } else if (record.type === 'currency') {
                    return `$${value}`;
                } else if (record.type === 'ratio') {
                    return value;
                } else {
                    return value;
                }
            }
        }
    ];

    const tradeColumns = [
        {
            title: '日期',
            dataIndex: 'date',
            key: 'date',
            width: '15%'
        },
        {
            title: '类型',
            dataIndex: 'type',
            key: 'type',
            width: '10%',
            render: (type) => (
                <span style={{ color: type === '买入' ? '#52c41a' : '#ff4d4f' }}>
                    {type}
                </span>
            )
        },
        {
            title: '价格',
            dataIndex: 'price',
            key: 'price',
            width: '15%',
            render: (price) => `$${price}`
        },
        {
            title: '数量',
            dataIndex: 'quantity',
            key: 'quantity',
            width: '15%'
        },
        {
            title: '盈亏',
            dataIndex: 'pnl',
            key: 'pnl',
            width: '15%',
            render: (pnl) => (
                <span style={{ color: pnl >= 0 ? '#52c41a' : '#ff4d4f' }}>
                    ${pnl}
                </span>
            )
        },
        {
            title: '累计盈亏',
            dataIndex: 'cumulative',
            key: 'cumulative',
            width: '15%',
            render: (cumulative) => (
                <span style={{ color: cumulative >= 0 ? '#52c41a' : '#ff4d4f' }}>
                    ${cumulative}
                </span>
            )
        }
    ];

    const monthlyColumns = [
        {
            title: '月份',
            dataIndex: 'month',
            key: 'month',
            width: '25%'
        },
        {
            title: '收益率',
            dataIndex: 'return',
            key: 'return',
            width: '25%',
            render: (value) => (
                <span style={{ color: value >= 0 ? '#52c41a' : '#ff4d4f' }}>
                    {value}%
                </span>
            )
        },
        {
            title: '交易次数',
            dataIndex: 'trades',
            key: 'trades',
            width: '25%'
        },
        {
            title: '表现',
            key: 'performance',
            width: '25%',
            render: (_, record) => (
                <Progress
                    percent={Math.abs(record.return) * 10}
                    size="small"
                    showInfo={false}
                    strokeColor={record.return >= 0 ? '#52c41a' : '#ff4d4f'}
                />
            )
        }
    ];

    const summaryData = backtestResults ? [
        { metric: '总收益率', value: backtestResults.summary.totalReturn, type: 'percentage' },
        { metric: '年化收益率', value: backtestResults.summary.annualReturn, type: 'percentage' },
        { metric: '最大回撤', value: backtestResults.summary.maxDrawdown, type: 'percentage' },
        { metric: '夏普比率', value: backtestResults.summary.sharpeRatio, type: 'ratio' },
        { metric: '胜率', value: backtestResults.summary.winRate, type: 'percentage' },
        { metric: '盈亏比', value: backtestResults.summary.profitFactor, type: 'ratio' },
        { metric: '总交易次数', value: backtestResults.summary.totalTrades, type: 'number' },
        { metric: '平均每笔收益', value: backtestResults.summary.avgTrade, type: 'percentage' }
    ] : [];

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">策略回测</h1>
                <p className="page-subtitle">测试您的交易策略在不同市场环境下的表现</p>
            </div>

            <div className="content-section">
                        <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
          {
            key: 'form',
            label: '回测设置',
            children: (
              <Card title="回测参数配置" className="mb-20">
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleBacktest}
                  initialValues={{
                    product: 'CL',
                    strategy: 'trend_following',
                    initialCapital: 100000,
                    commission: 0.001,
                    slippage: 0.0005
                  }}
                >
                  <Row gutter={[24, 16]}>
                    <Col xs={24} md={12}>
                      <Form.Item
                        name="product"
                        label="交易产品"
                        rules={[{ required: true, message: '请选择交易产品' }]}
                      >
                        <Select placeholder="选择期货产品">
                          {products.map(product => (
                            <Option key={product.value} value={product.value}>
                              {product.label}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item
                        name="strategy"
                        label="策略类型"
                        rules={[{ required: true, message: '请选择策略类型' }]}
                      >
                        <Select placeholder="选择策略类型">
                          {strategies.map(strategy => (
                            <Option key={strategy.value} value={strategy.value}>
                              {strategy.label}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={[24, 16]}>
                    <Col xs={24} md={12}>
                      <Form.Item
                        name="startDate"
                        label="回测开始日期"
                        rules={[{ required: true, message: '请选择开始日期' }]}
                      >
                        <DatePicker style={{ width: '100%' }} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item
                        name="endDate"
                        label="回测结束日期"
                        rules={[{ required: true, message: '请选择结束日期' }]}
                      >
                        <DatePicker style={{ width: '100%' }} />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={[24, 16]}>
                    <Col xs={24} md={8}>
                      <Form.Item
                        name="initialCapital"
                        label="初始资金"
                        rules={[{ required: true, message: '请输入初始资金' }]}
                      >
                        <InputNumber
                          style={{ width: '100%' }}
                          formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                          parser={value => value.replace(/\$\s?|(,*)/g, '')}
                          min={1000}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={8}>
                      <Form.Item
                        name="commission"
                        label="手续费率"
                        rules={[{ required: true, message: '请输入手续费率' }]}
                      >
                        <InputNumber
                          style={{ width: '100%' }}
                          min={0}
                          max={0.01}
                          step={0.0001}
                          formatter={value => `${(value * 100).toFixed(2)}%`}
                          parser={value => value.replace('%', '') / 100}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} md={8}>
                      <Form.Item
                        name="slippage"
                        label="滑点"
                        rules={[{ required: true, message: '请输入滑点' }]}
                      >
                        <InputNumber
                          style={{ width: '100%' }}
                          min={0}
                          max={0.01}
                          step={0.0001}
                          formatter={value => `${(value * 100).toFixed(2)}%`}
                          parser={value => value.replace('%', '') / 100}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    name="strategyCode"
                    label="策略代码"
                    rules={[{ required: true, message: '请输入策略代码' }]}
                  >
                    <TextArea
                      rows={8}
                      placeholder="请输入您的策略代码..."
                      showCount
                      maxLength={2000}
                    />
                  </Form.Item>

                  <Form.Item
                    name="strategyFile"
                    label="上传策略文件"
                  >
                    <Upload
                      name="file"
                      beforeUpload={() => false}
                      accept=".py,.txt,.json"
                    >
                      <Button icon={<UploadOutlined />}>选择文件</Button>
                    </Upload>
                  </Form.Item>

                  <Form.Item>
                    <Space>
                      <Button 
                        type="primary" 
                        htmlType="submit" 
                        icon={<PlayCircleOutlined />}
                        loading={isRunning}
                        size="large"
                      >
                        {isRunning ? '回测中...' : '开始回测'}
                      </Button>
                      <Button icon={<SettingOutlined />} size="large">
                        高级设置
                      </Button>
                    </Space>
                  </Form.Item>
                </Form>
              </Card>
            )
          },
          {
            key: 'results',
            label: '回测结果',
            disabled: !backtestResults,
            children: backtestResults ? (
              <>
                <Card title="回测摘要" className="mb-20">
                  <Row gutter={[16, 16]}>
                    <Col xs={12} md={6}>
                      <Statistic
                        title="总收益率"
                        value={backtestResults.summary.totalReturn}
                        suffix="%"
                        valueStyle={{ color: '#52c41a' }}
                      />
                    </Col>
                    <Col xs={12} md={6}>
                      <Statistic
                        title="年化收益率"
                        value={backtestResults.summary.annualReturn}
                        suffix="%"
                        valueStyle={{ color: '#1890ff' }}
                      />
                    </Col>
                    <Col xs={12} md={6}>
                      <Statistic
                        title="最大回撤"
                        value={backtestResults.summary.maxDrawdown}
                        suffix="%"
                        valueStyle={{ color: '#ff4d4f' }}
                      />
                    </Col>
                    <Col xs={12} md={6}>
                      <Statistic
                        title="夏普比率"
                        value={backtestResults.summary.sharpeRatio}
                        valueStyle={{ color: '#fa8c16' }}
                      />
                    </Col>
                  </Row>
                </Card>

                <Row gutter={[24, 24]}>
                  <Col xs={24} md={12}>
                    <Card title="详细指标" className="mb-20">
                      <Table
                        columns={summaryColumns}
                        dataSource={summaryData}
                        pagination={false}
                        size="small"
                      />
                    </Card>
                  </Col>
                  <Col xs={24} md={12}>
                    <Card title="月度表现" className="mb-20">
                      <Table
                        columns={monthlyColumns}
                        dataSource={backtestResults.monthly}
                        pagination={false}
                        size="small"
                      />
                    </Card>
                  </Col>
                </Row>

                <Card title="交易记录" className="mb-20">
                  <Table
                    columns={tradeColumns}
                    dataSource={backtestResults.trades}
                    pagination={{ pageSize: 10 }}
                    size="small"
                  />
                </Card>

                <Card title="操作" className="mb-20">
                  <Space>
                    <Button type="primary" icon={<BarChartOutlined />}>
                      生成图表
                    </Button>
                    <Button icon={<DownloadOutlined />}>
                      导出报告
                    </Button>
                    <Button icon={<EyeOutlined />}>
                      详细分析
                    </Button>
                  </Space>
                </Card>
              </>
            ) : null
          }
        ]} />
            </div>

            {!backtestResults && (
                <div className="content-section">
                    <Alert
                        message="回测说明"
                        description="回测可以帮助您验证策略的有效性，但请注意：历史表现不代表未来结果，建议结合其他分析方法使用。"
                        type="info"
                        showIcon
                    />
                </div>
            )}

            <div className="content-section">
                <h2 className="section-title">回测工具</h2>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <BarChartOutlined style={{ fontSize: '2rem', color: '#1890ff', marginBottom: '15px' }} />
                            <h3>性能分析</h3>
                            <p>详细的策略性能指标分析</p>
                            <Button type="primary">立即使用</Button>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <LineChartOutlined style={{ fontSize: '2rem', color: '#52c41a', marginBottom: '15px' }} />
                            <h3>图表展示</h3>
                            <p>直观的收益曲线和交易图表</p>
                            <Button type="primary">立即使用</Button>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <PieChartOutlined style={{ fontSize: '2rem', color: '#fa8c16', marginBottom: '15px' }} />
                            <h3>风险分析</h3>
                            <p>全面的风险指标和分布分析</p>
                            <Button type="primary">立即使用</Button>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default Backtest;