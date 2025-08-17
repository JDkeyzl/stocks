import React, { useState } from 'react';
import { Card, Tag, Button, Tabs, Row, Col, Progress, Statistic } from 'antd';
import {
    up,
    down,
    InfoCircleOutlined,
    BarChartOutlined,
    CalendarOutlined,
    DollarOutlined
} from '@ant-design/icons';

const FundamentalProducts = () => {
    const [activeTab, setActiveTab] = useState('energy');

    const productCategories = [
        {
            key: 'energy',
            label: '能源化工',
            icon: <up />,
            products: [
                {
                    name: '原油期货',
                    symbol: 'CL',
                    currentPrice: 78.45,
                    change: 2.34,
                    changePercent: 3.07,
                    volume: '1.2M',
                    openInterest: '2.8M',
                    trend: 'up',
                    fundamentals: {
                        supply: 'OPEC+减产协议执行中',
                        demand: '全球经济复苏推动需求',
                        inventory: '商业库存处于5年低位',
                        geopolitical: '中东局势紧张'
                    },
                    news: [
                        'OPEC+减产协议延长至2024年底',
                        '美国原油库存连续下降',
                        '中国原油进口量创历史新高'
                    ]
                },
                {
                    name: '天然气期货',
                    symbol: 'NG',
                    currentPrice: 3.12,
                    change: -0.08,
                    changePercent: -2.50,
                    volume: '856K',
                    openInterest: '1.2M',
                    trend: 'down',
                    fundamentals: {
                        supply: '美国产量创历史新高',
                        demand: '暖冬天气减少供暖需求',
                        inventory: '库存水平高于季节性正常',
                        weather: '厄尔尼诺现象影响'
                    },
                    news: [
                        '美国天然气产量突破100Bcf/d',
                        '欧洲天然气价格跌至疫情前水平',
                        '亚洲LNG需求增长放缓'
                    ]
                }
            ]
        },
        {
            key: 'precious',
            label: '贵金属',
            icon: <up />,
            products: [
                {
                    name: '黄金期货',
                    symbol: 'GC',
                    currentPrice: 2056.80,
                    change: 15.20,
                    changePercent: 0.74,
                    volume: '234K',
                    openInterest: '567K',
                    trend: 'up',
                    fundamentals: {
                        supply: '矿山产量稳定',
                        demand: '央行购金需求强劲',
                        inflation: '通胀预期上升',
                        dollar: '美元指数走弱'
                    },
                    news: [
                        '美联储暗示可能暂停加息',
                        '中国央行连续增持黄金',
                        '地缘政治风险推升避险需求'
                    ]
                },
                {
                    name: '白银期货',
                    symbol: 'SI',
                    currentPrice: 23.45,
                    change: 0.32,
                    changePercent: 1.38,
                    volume: '89K',
                    openInterest: '234K',
                    trend: 'up',
                    fundamentals: {
                        supply: '工业需求增长',
                        demand: '光伏产业需求旺盛',
                        correlation: '与黄金高度相关',
                        volatility: '波动率高于黄金'
                    },
                    news: [
                        '太阳能产业需求增长30%',
                        '白银ETF持仓量创新高',
                        '工业应用领域扩展'
                    ]
                }
            ]
        },
        {
            key: 'nonferrous',
            label: '有色金属',
            icon: <BarChartOutlined />,
            products: [
                {
                    name: '铜期货',
                    symbol: 'HG',
                    currentPrice: 4.23,
                    change: 0.08,
                    changePercent: 1.93,
                    volume: '156K',
                    openInterest: '345K',
                    trend: 'up',
                    fundamentals: {
                        supply: '矿山供应紧张',
                        demand: '新能源需求强劲',
                        inventory: 'LME库存处于低位',
                        china: '中国需求复苏'
                    },
                    news: [
                        '智利铜矿产量下降',
                        '电动汽车需求增长50%',
                        '中国基建投资加大'
                    ]
                },
                {
                    name: '铝期货',
                    symbol: 'AL',
                    currentPrice: 2.34,
                    change: -0.02,
                    changePercent: -0.85,
                    volume: '98K',
                    openInterest: '234K',
                    trend: 'down',
                    fundamentals: {
                        supply: '产能过剩',
                        demand: '建筑需求疲软',
                        energy: '能源成本上升',
                        china: '中国出口增加'
                    },
                    news: [
                        '中国铝产能利用率下降',
                        '欧洲铝厂因能源成本关闭',
                        '建筑行业需求放缓'
                    ]
                }
            ]
        },
        {
            key: 'agricultural',
            label: '农产品',
            icon: <up />,
            products: [
                {
                    name: '大豆期货',
                    symbol: 'ZS',
                    currentPrice: 1256.75,
                    change: 12.50,
                    changePercent: 1.00,
                    volume: '234K',
                    openInterest: '456K',
                    trend: 'up',
                    fundamentals: {
                        supply: '南美天气异常',
                        demand: '中国进口需求稳定',
                        weather: '拉尼娜现象影响',
                        trade: '中美贸易关系改善'
                    },
                    news: [
                        '巴西大豆产区干旱',
                        '阿根廷产量预期下调',
                        '中国采购美国大豆'
                    ]
                },
                {
                    name: '玉米期货',
                    symbol: 'ZC',
                    currentPrice: 456.80,
                    change: -3.20,
                    changePercent: -0.70,
                    volume: '189K',
                    openInterest: '345K',
                    trend: 'down',
                    fundamentals: {
                        supply: '美国产量创纪录',
                        demand: '乙醇需求下降',
                        weather: '种植条件良好',
                        export: '出口竞争激烈'
                    },
                    news: [
                        '美国玉米产量创新高',
                        '乙醇需求因油价下跌',
                        '乌克兰玉米出口恢复'
                    ]
                }
            ]
        }
    ];

    const getTrendIcon = (trend) => {
        return trend === 'up' ?
            <up style={{ color: '#52c41a' }} /> :
            <down style={{ color: '#ff4d4f' }} />;
    };

    const getTrendColor = (trend) => {
        return trend === 'up' ? '#52c41a' : '#ff4d4f';
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">产品基本面</h1>
                <p className="page-subtitle">深入了解各期货产品的基本面信息和市场动态</p>
            </div>

            <div className="content-section">
                <Tabs
                    activeKey={activeTab}
                    onChange={setActiveTab}
                    type="card"
                    size="large"
                    items={productCategories.map(category => ({
                        key: category.key,
                        label: (
                            <span>
                                {category.icon} {category.label}
                            </span>
                        ),
                        children: (
                            <div className="product-grid">
                                {category.products.map(product => (
                                    <Card
                                        key={product.symbol}
                                        className="product-card"
                                        title={
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span>{product.name}</span>
                                                <Tag color="blue">{product.symbol}</Tag>
                                            </div>
                                        }
                                    >
                                        <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                                            <Col span={12}>
                                                <Statistic
                                                    title="当前价格"
                                                    value={product.currentPrice}
                                                    precision={2}
                                                    valueStyle={{ color: getTrendColor(product.trend) }}
                                                    suffix={product.symbol === 'GC' || product.symbol === 'SI' ? 'USD/oz' :
                                                        product.symbol === 'CL' ? 'USD/bbl' :
                                                            product.symbol === 'NG' ? 'USD/MMBtu' : 'USD/bu'}
                                                />
                                            </Col>
                                            <Col span={12}>
                                                <Statistic
                                                    title="涨跌幅"
                                                    value={product.changePercent}
                                                    precision={2}
                                                    valueStyle={{ color: getTrendColor(product.trend) }}
                                                    suffix="%"
                                                    prefix={getTrendIcon(product.trend)}
                                                />
                                            </Col>
                                        </Row>

                                        <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                                            <Col span={12}>
                                                <div>成交量: {product.volume}</div>
                                                <div>持仓量: {product.openInterest}</div>
                                            </Col>
                                            <Col span={12}>
                                                <div>涨跌额: {product.change > 0 ? '+' : ''}{product.change}</div>
                                                <div>趋势: {product.trend === 'up' ? '上涨' : '下跌'}</div>
                                            </Col>
                                        </Row>

                                        <div style={{ marginBottom: '20px' }}>
                                            <h4>基本面分析</h4>
                                            <Row gutter={[8, 8]}>
                                                {Object.entries(product.fundamentals).map(([key, value]) => (
                                                    <Col span={12} key={key}>
                                                        <Tag color="blue" style={{ marginBottom: '5px', width: '100%', textAlign: 'center' }}>
                                                            {key === 'supply' ? '供应' :
                                                                key === 'demand' ? '需求' :
                                                                    key === 'inventory' ? '库存' :
                                                                        key === 'geopolitical' ? '地缘政治' :
                                                                            key === 'weather' ? '天气' :
                                                                                key === 'inflation' ? '通胀' :
                                                                                    key === 'dollar' ? '美元' :
                                                                                        key === 'correlation' ? '相关性' :
                                                                                            key === 'volatility' ? '波动率' :
                                                                                                key === 'china' ? '中国' :
                                                                                                    key === 'energy' ? '能源' :
                                                                                                        key === 'trade' ? '贸易' :
                                                                                                            key === 'export' ? '出口' : key}
                                                        </Tag>
                                                    </Col>
                                                ))}
                                            </Row>
                                        </div>

                                        <div style={{ marginBottom: '20px' }}>
                                            <h4>最新资讯</h4>
                                            <ul style={{ paddingLeft: '20px', margin: 0 }}>
                                                {product.news.map((item, index) => (
                                                    <li key={index} style={{ marginBottom: '5px', color: '#666' }}>
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Row gutter={[8, 8]}>
                                            <Col span={12}>
                                                <Button type="primary" icon={<BarChartOutlined />} block>
                                                    详细分析
                                                </Button>
                                            </Col>
                                            <Col span={12}>
                                                <Button icon={<InfoCircleOutlined />} block>
                                                    历史数据
                                                </Button>
                                            </Col>
                                        </Row>
                                    </Card>
                                ))}
                            </div>
                        )
                    }))}
                />
            </div>

            <div className="content-section">
                <h2 className="section-title">市场概览</h2>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic title="上涨品种" value={8} valueStyle={{ color: '#52c41a' }} />
                        </Card>
                    </Col>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic title="下跌品种" value={4} valueStyle={{ color: '#ff4d4f' }} />
                        </Card>
                    </Col>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic title="平盘品种" value={2} valueStyle={{ color: '#666' }} />
                        </Card>
                    </Col>
                    <Col xs={24} md={6}>
                        <Card size="small" className="text-center">
                            <Statistic title="活跃品种" value={12} valueStyle={{ color: '#1890ff' }} />
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default FundamentalProducts;