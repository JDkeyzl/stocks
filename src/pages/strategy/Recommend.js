import React, { useState } from 'react';
import {
    Card,
    Tag,
    Button,
    Row,
    Col,
    Progress,
    Statistic,
    Select,
    Tabs,
    Table,
    Space,
    Tooltip
} from 'antd';
import {
    TrophyOutlined,
    AlipayCircleOutlined,
    StarOutlined,
    FireOutlined,
    EyeOutlined,
    DownloadOutlined,
    PlayCircleOutlined
} from '@ant-design/icons';

const { Option } = Select;
const { TabPane } = Tabs;

const StrategyRecommend = () => {
    const [selectedProduct, setSelectedProduct] = useState('all');

    const products = [
        { value: 'all', label: '全部产品' },
        { value: '原油', label: '原油期货' },
        { value: '黄金', label: '黄金期货' },
        { value: '铜', label: '铜期货' },
        { value: '大豆', label: '大豆期货' },
        { value: '铁矿石', label: '铁矿石期货' }
    ];

    const recommendedStrategies = [
        {
            id: 1,
            name: '原油突破策略',
            product: '原油期货',
            type: '趋势跟踪',
            winRate: 85.6,
            profitFactor: 2.8,
            maxDrawdown: 12.5,
            sharpeRatio: 1.6,
            description: '基于OPEC+减产协议和地缘政治风险的突破策略，在关键阻力位突破时入场',
            entryRules: '价格突破82美元阻力位，成交量放大',
            exitRules: '跌破78美元支撑位或达到目标价位',
            riskLevel: '中等',
            isHot: true,
            isTop: true,
            tags: ['突破', '趋势跟踪', '技术分析'],
            performance: {
                totalTrades: 156,
                winningTrades: 134,
                losingTrades: 22,
                avgWin: 2.5,
                avgLoss: 1.2,
                totalReturn: 45.8
            }
        },
        {
            id: 2,
            name: '黄金避险策略',
            product: '黄金期货',
            type: '均值回归',
            winRate: 78.9,
            profitFactor: 2.3,
            maxDrawdown: 8.7,
            sharpeRatio: 1.4,
            description: '利用黄金避险属性，在风险事件发生时进行反向操作',
            entryRules: 'VIX指数突破30，黄金价格回调至支撑位',
            exitRules: '风险事件平息或达到止盈目标',
            riskLevel: '低',
            isHot: true,
            isTop: false,
            tags: ['避险', '均值回归', '基本面'],
            performance: {
                totalTrades: 89,
                winningTrades: 70,
                losingTrades: 19,
                avgWin: 1.8,
                avgLoss: 0.9,
                totalReturn: 32.1
            }
        },
        {
            id: 3,
            name: '铜供需策略',
            product: '铜期货',
            type: '基本面驱动',
            winRate: 82.3,
            profitFactor: 2.6,
            maxDrawdown: 15.2,
            sharpeRatio: 1.5,
            description: '基于新能源需求增长和供应紧张的供需失衡策略',
            entryRules: '库存下降，需求数据超预期',
            exitRules: '供需平衡或达到目标价位',
            riskLevel: '中等',
            isHot: false,
            isTop: false,
            tags: ['供需', '基本面', '长期持有'],
            performance: {
                totalTrades: 67,
                winningTrades: 55,
                losingTrades: 12,
                avgWin: 3.2,
                avgLoss: 1.5,
                totalReturn: 28.7
            }
        },
        {
            id: 4,
            name: '大豆天气策略',
            product: '大豆期货',
            type: '事件驱动',
            winRate: 75.4,
            profitFactor: 2.1,
            maxDrawdown: 18.9,
            sharpeRatio: 1.2,
            description: '利用天气异常对农产品产量的影响进行交易',
            entryRules: '关键产区天气异常，产量预期下调',
            exitRules: '天气恢复正常或达到目标价位',
            riskLevel: '高',
            isHot: false,
            isTop: false,
            tags: ['天气', '事件驱动', '季节性'],
            performance: {
                totalTrades: 45,
                winningTrades: 34,
                losingTrades: 11,
                avgWin: 4.1,
                avgLoss: 2.3,
                totalReturn: 22.3
            }
        },
        {
            id: 5,
            name: '铁矿石基建策略',
            product: '铁矿石期货',
            type: '政策驱动',
            winRate: 79.8,
            profitFactor: 2.4,
            maxDrawdown: 14.6,
            sharpeRatio: 1.3,
            description: '基于中国基建投资政策变化的策略',
            entryRules: '基建投资政策出台，需求预期改善',
            exitRules: '政策效果显现或达到目标价位',
            riskLevel: '中等',
            isHot: false,
            isTop: false,
            tags: ['政策', '基建', '需求驱动'],
            performance: {
                totalTrades: 78,
                winningTrades: 62,
                losingTrades: 16,
                avgWin: 2.8,
                avgLoss: 1.4,
                totalReturn: 35.6
            }
        }
    ];

    const filteredStrategies = selectedProduct === 'all'
        ? recommendedStrategies
        : recommendedStrategies.filter(strategy => strategy.product === selectedProduct);

    const getRiskColor = (level) => {
        switch (level) {
            case '低': return 'green';
            case '中等': return 'orange';
            case '高': return 'red';
            default: return 'default';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case '趋势跟踪': return 'blue';
            case '均值回归': return 'green';
            case '基本面驱动': return 'purple';
            case '事件驱动': return 'orange';
            case '政策驱动': return 'red';
            default: return 'default';
        }
    };

    const columns = [
        {
            title: '策略名称',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => (
                <div>
                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{text}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{record.product}</div>
                </div>
            )
        },
        {
            title: '类型',
            dataIndex: 'type',
            key: 'type',
            render: (type) => <Tag color={getTypeColor(type)}>{type}</Tag>
        },
        {
            title: '胜率',
            dataIndex: 'winRate',
            key: 'winRate',
            render: (rate) => (
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#52c41a' }}>
                        {rate}%
                    </div>
                    <Progress percent={rate} size="small" showInfo={false} />
                </div>
            )
        },
        {
            title: '盈亏比',
            dataIndex: 'profitFactor',
            key: 'profitFactor',
            render: (factor) => (
                <div style={{ textAlign: 'center', fontSize: '16px', fontWeight: 'bold' }}>
                    {factor}
                </div>
            )
        },
        {
            title: '最大回撤',
            dataIndex: 'maxDrawdown',
            key: 'maxDrawdown',
            render: (drawdown) => (
                <div style={{ textAlign: 'center', color: '#ff4d4f' }}>
                    {drawdown}%
                </div>
            )
        },
        {
            title: '夏普比率',
            dataIndex: 'sharpeRatio',
            key: 'sharpeRatio',
            render: (ratio) => (
                <div style={{ textAlign: 'center', color: '#52c41a' }}>
                    {ratio}
                </div>
            )
        },
        {
            title: '操作',
            key: 'action',
            render: (_, record) => (
                <Space>
                    <Tooltip title="查看详情">
                        <Button type="primary" size="small" icon={<EyeOutlined />}>
                            详情
                        </Button>
                    </Tooltip>
                    <Tooltip title="下载策略">
                        <Button size="small" icon={<DownloadOutlined />}>
                            下载
                        </Button>
                    </Tooltip>
                    <Tooltip title="回测策略">
                        <Button size="small" icon={<PlayCircleOutlined />}>
                            回测
                        </Button>
                    </Tooltip>
                </Space>
            )
        }
    ];

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">策略推荐</h1>
                <p className="page-subtitle">精选胜率较高的期货交易策略，助您提升交易成功率</p>
            </div>

            <div className="content-section">
                <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                    <Col span={24}>
                        <Select
                            value={selectedProduct}
                            onChange={setSelectedProduct}
                            style={{ width: 200 }}
                            placeholder="选择产品"
                        >
                            {products.map(product => (
                                <Option key={product.value} value={product.value}>{product.label}</Option>
                            ))}
                        </Select>
                    </Col>
                </Row>

                        <Tabs defaultActiveKey="card" type="card" items={[
          {
            key: 'card',
            label: '卡片视图',
            children: (
              <div className="product-grid">
                {filteredStrategies.map(strategy => (
                  <Card 
                    key={strategy.id} 
                    className="strategy-card"
                    hoverable
                    title={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>{strategy.name}</span>
                        <div>
                          {strategy.isTop && <Tag color="red" icon={<StarOutlined />}>置顶</Tag>}
                          {strategy.isHot && <Tag color="orange" icon={<FireOutlined />}>热门</Tag>}
                        </div>
                      </div>
                    }
                  >
                    <div style={{ marginBottom: '15px' }}>
                      <Tag color="blue">{strategy.product}</Tag>
                      <Tag color={getTypeColor(strategy.type)}>{strategy.type}</Tag>
                      <Tag color={getRiskColor(strategy.riskLevel)}>风险: {strategy.riskLevel}</Tag>
                    </div>

                    <p style={{ color: '#666', marginBottom: '20px' }}>{strategy.description}</p>

                    <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                      <Col span={12}>
                        <Statistic
                          title="胜率"
                          value={strategy.winRate}
                          suffix="%"
                          valueStyle={{ color: '#52c41a' }}
                        />
                      </Col>
                      <Col span={12}>
                        <Statistic
                          title="盈亏比"
                          value={strategy.profitFactor}
                          valueStyle={{ color: '#1890ff' }}
                        />
                      </Col>
                    </Row>

                    <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                      <Col span={12}>
                        <Statistic
                          title="最大回撤"
                          value={strategy.maxDrawdown}
                          suffix="%"
                          valueStyle={{ color: '#ff4d4f' }}
                        />
                      </Col>
                      <Col span={12}>
                        <Statistic
                          title="夏普比率"
                          value={strategy.sharpeRatio}
                          valueStyle={{ color: '#52c41a' }}
                        />
                      </Col>
                    </Row>

                    <div style={{ marginBottom: '15px' }}>
                      {strategy.tags.map(tag => (
                        <Tag key={tag} color="default">{tag}</Tag>
                      ))}
                    </div>

                    <Row gutter={[8, 8]}>
                      <Col span={8}>
                        <Button type="primary" icon={<EyeOutlined />} size="small" block>
                          详情
                        </Button>
                      </Col>
                      <Col span={8}>
                        <Button icon={<DownloadOutlined />} size="small" block>
                          下载
                        </Button>
                      </Col>
                      <Col span={8}>
                        <Button icon={<PlayCircleOutlined />} size="small" block>
                          回测
                        </Button>
                      </Col>
                    </Row>
                  </Card>
                ))}
              </div>
            )
          },
          {
            key: 'table',
            label: '表格视图',
            children: (
              <Table
                columns={columns}
                dataSource={filteredStrategies}
                rowKey="id"
                pagination={false}
                scroll={{ x: 1000 }}
              />
            )
          }
        ]} />
            </div>

            <div className="content-section">
                <h2 className="section-title">策略统计</h2>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic
                                title="总策略数"
                                value={filteredStrategies.length}
                                valueStyle={{ color: '#1890ff' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic
                                title="平均胜率"
                                value={filteredStrategies.reduce((acc, s) => acc + s.winRate, 0) / filteredStrategies.length}
                                precision={1}
                                suffix="%"
                                valueStyle={{ color: '#52c41a' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic
                                title="平均盈亏比"
                                value={filteredStrategies.reduce((acc, s) => acc + s.profitFactor, 0) / filteredStrategies.length}
                                precision={1}
                                valueStyle={{ color: '#fa8c16' }}
                            />
                        </Card>
                    </Col>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic
                                title="平均夏普比率"
                                value={filteredStrategies.reduce((acc, s) => acc + s.sharpeRatio, 0) / filteredStrategies.length}
                                precision={1}
                                valueStyle={{ color: '#52c41a' }}
                            />
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default StrategyRecommend;