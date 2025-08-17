import React, { useState } from 'react';
import { Card, Tag, Button, Input, Select, Row, Col, Timeline, List, Avatar } from 'antd';
import {
    SearchOutlined,
    CalendarOutlined,
    UserOutlined,
    EyeOutlined,
    LikeOutlined,
    ShareAltOutlined,
    BookOutlined,
    BarChartOutlined,
    GlobalOutlined,
    BankOutlined
} from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;

const FundamentalOther = () => {
    const [searchText, setSearchText] = useState('');
    const [filterType, setFilterType] = useState('all');

    const otherNews = [
        {
            id: 1,
            title: '全球宏观经济数据解读：通胀、就业与GDP',
            type: '宏观分析',
            author: '宏观分析师',
            publishTime: '2024-01-15',
            summary: '分析全球主要经济体的通胀数据、就业市场状况和GDP增长趋势，评估对大宗商品市场的影响...',
            tags: ['宏观', '通胀', '就业', 'GDP'],
            views: 2345,
            likes: 156,
            isHot: true,
            content: '本报告分析了美国、欧元区、中国等主要经济体的最新经济数据...'
        },
        {
            id: 2,
            title: '地缘政治风险对大宗商品市场的影响分析',
            type: '地缘政治',
            author: '政治分析师',
            publishTime: '2024-01-14',
            summary: '中东局势、俄乌冲突等地缘政治事件对能源、贵金属等大宗商品价格的影响分析...',
            tags: ['地缘政治', '中东', '俄乌冲突', '风险'],
            views: 1897,
            likes: 134,
            isHot: true,
            content: '地缘政治风险是影响大宗商品价格的重要因素...'
        },
        {
            id: 3,
            title: '央行货币政策对期货市场的影响机制',
            type: '货币政策',
            author: '金融分析师',
            publishTime: '2024-01-13',
            summary: '美联储、欧洲央行等主要央行的货币政策变化如何影响期货市场的价格走势...',
            tags: ['货币政策', '美联储', '欧洲央行', '利率'],
            views: 1654,
            likes: 98,
            isHot: false,
            content: '央行的货币政策决策直接影响市场流动性和投资者预期...'
        },
        {
            id: 4,
            title: '季节性因素对农产品期货的影响规律',
            type: '季节性分析',
            author: '农产品分析师',
            publishTime: '2024-01-12',
            summary: '不同农产品在不同季节的供需变化规律，以及如何在期货交易中利用季节性因素...',
            tags: ['季节性', '农产品', '供需', '规律'],
            views: 1432,
            likes: 87,
            isHot: false,
            content: '农产品市场具有明显的季节性特征...'
        },
        {
            id: 5,
            title: '技术面与基本面分析的结合应用',
            type: '分析方法',
            author: '技术分析师',
            publishTime: '2024-01-11',
            summary: '如何将技术面分析与基本面分析相结合，提高期货交易的胜率和风险控制能力...',
            tags: ['技术面', '基本面', '分析方法', '交易策略'],
            views: 1234,
            likes: 76,
            isHot: false,
            content: '技术面和基本面分析各有优势，结合使用效果更佳...'
        },
        {
            id: 6,
            title: '期货市场资金流向分析报告',
            type: '资金流向',
            author: '资金分析师',
            publishTime: '2024-01-10',
            summary: '分析期货市场的资金流向变化，识别主力资金的动向和意图...',
            tags: ['资金流向', '主力资金', '市场情绪', '资金面'],
            views: 1098,
            likes: 65,
            isHot: false,
            content: '资金流向是判断市场趋势的重要指标...'
        }
    ];

    const newsTypes = [
        { value: 'all', label: '全部类型' },
        { value: '宏观分析', label: '宏观分析' },
        { value: '地缘政治', label: '地缘政治' },
        { value: '货币政策', label: '货币政策' },
        { value: '季节性分析', label: '季节性分析' },
        { value: '分析方法', label: '分析方法' },
        { value: '资金流向', label: '资金流向' }
    ];

    const filteredNews = otherNews.filter(news => {
        const matchesSearch = news.title.toLowerCase().includes(searchText.toLowerCase()) ||
            news.summary.toLowerCase().includes(searchText.toLowerCase());
        const matchesType = filterType === 'all' || news.type === filterType;
        return matchesSearch && matchesType;
    });

    const marketEvents = [
        {
            date: '2024-01-20',
            event: '美联储FOMC会议',
            impact: '高',
            description: '市场关注利率政策走向'
        },
        {
            date: '2024-01-22',
            event: 'OPEC+部长级会议',
            impact: '高',
            description: '讨论减产协议执行情况'
        },
        {
            date: '2024-01-25',
            event: '美国非农就业数据',
            impact: '中',
            description: '影响美元指数和贵金属'
        },
        {
            date: '2024-01-28',
            event: '中国PMI数据',
            impact: '中',
            description: '反映中国经济复苏状况'
        }
    ];

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">其他基本面资讯</h1>
                <p className="page-subtitle">宏观经济、政策分析、市场动态等综合基本面信息</p>
            </div>

            <div className="content-section">
                <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                    <Col xs={24} md={16}>
                        <Search
                            placeholder="搜索基本面资讯..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </Col>
                    <Col xs={24} md={8}>
                        <Select
                            value={filterType}
                            onChange={setFilterType}
                            placeholder="选择资讯类型"
                            style={{ width: '100%' }}
                        >
                            {newsTypes.map(type => (
                                <Option key={type.value} value={type.value}>{type.label}</Option>
                            ))}
                        </Select>
                    </Col>
                </Row>

                <div className="product-grid">
                    {filteredNews.map(news => (
                        <Card
                            key={news.id}
                            className="product-card"
                            hoverable
                            actions={[
                                <span key="views"><EyeOutlined /> {news.views}</span>,
                                <span key="likes"><LikeOutlined /> {news.likes}</span>,
                                <span key="share"><ShareAltOutlined /> 分享</span>
                            ]}
                        >
                            <div style={{ marginBottom: '15px' }}>
                                {news.isHot && <Tag color="red">热门</Tag>}
                                <Tag color="blue">{news.type}</Tag>
                                <Tag color="green" icon={<UserOutlined />}>{news.author}</Tag>
                            </div>

                            <h3 className="product-name">{news.title}</h3>
                            <p className="product-description">{news.summary}</p>

                            <div style={{ marginBottom: '15px' }}>
                                {news.tags.map(tag => (
                                    <Tag key={tag} color="default">{tag}</Tag>
                                ))}
                            </div>

                            <div className="product-meta">
                                <span><CalendarOutlined /> {news.publishTime}</span>
                                <span>阅读 {news.views}</span>
                            </div>

                            <Button type="primary" style={{ marginTop: '15px', width: '100%' }}>
                                阅读全文
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} md={12}>
                    <div className="content-section">
                        <h2 className="section-title">重要事件日历</h2>
                        <Timeline>
                            {marketEvents.map((event, index) => (
                                <Timeline.Item
                                    key={index}
                                    color={event.impact === '高' ? 'red' : event.impact === '中' ? 'orange' : 'blue'}
                                >
                                    <div style={{ marginBottom: '10px' }}>
                                        <strong>{event.date}</strong>
                                        <Tag
                                            color={event.impact === '高' ? 'red' : event.impact === '中' ? 'orange' : 'blue'}
                                            style={{ marginLeft: '10px' }}
                                        >
                                            {event.impact}影响
                                        </Tag>
                                    </div>
                                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                                        {event.event}
                                    </div>
                                    <div style={{ color: '#666' }}>
                                        {event.description}
                                    </div>
                                </Timeline.Item>
                            ))}
                        </Timeline>
                    </div>
                </Col>

                <Col xs={24} md={12}>
                    <div className="content-section">
                        <h2 className="section-title">热门话题</h2>
                        <List
                            dataSource={[
                                '美联储货币政策转向',
                                '全球通胀趋势分析',
                                '地缘政治风险升级',
                                '新能源转型影响',
                                '供应链重构趋势',
                                '数字货币发展'
                            ]}
                            renderItem={(item, index) => (
                                <List.Item>
                                    <List.Item.Meta
                                        avatar={<Avatar icon={<GlobalOutlined />} style={{ backgroundColor: '#1890ff' }} />}
                                        title={
                                            <a href="#" style={{ color: '#1890ff' }}>
                                                {item}
                                            </a>
                                        }
                                        description={`热度指数: ${95 - index * 5}`}
                                    />
                                </List.Item>
                            )}
                        />
                    </div>
                </Col>
            </Row>

            <div className="content-section">
                <h2 className="section-title">分析工具</h2>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <BookOutlined style={{ fontSize: '2rem', color: '#1890ff', marginBottom: '15px' }} />
                            <h3>基本面数据</h3>
                            <p>提供全面的基本面数据查询和分析工具</p>
                            <Button type="primary">立即使用</Button>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <BarChartOutlined style={{ fontSize: '2rem', color: '#52c41a', marginBottom: '15px' }} />
                            <h3>市场分析</h3>
                            <p>专业的市场分析和趋势预测工具</p>
                            <Button type="primary">立即使用</Button>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <BankOutlined style={{ fontSize: '2rem', color: '#fa8c16', marginBottom: '15px' }} />
                            <h3>政策解读</h3>
                            <p>及时的政策解读和影响分析</p>
                            <Button type="primary">立即使用</Button>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default FundamentalOther;