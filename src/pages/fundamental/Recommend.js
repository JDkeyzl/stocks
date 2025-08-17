import React, { useState } from 'react';
import { Card, Tag, Button, Input, Select, Row, Col, Avatar } from 'antd';
import {
    SearchOutlined,
    FireOutlined,
    StarOutlined,
    EyeOutlined,
    LikeOutlined,
    MessageOutlined
} from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;

const FundamentalRecommend = () => {
    const [searchText, setSearchText] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    const recommendedNews = [
        {
            id: 1,
            title: '原油期货基本面分析：OPEC+减产协议影响深远',
            summary: 'OPEC+最新减产协议将对全球原油供应产生重大影响，预计油价将在未来几个月内保持上涨趋势...',
            category: '能源',
            author: '分析师张三',
            publishTime: '2024-01-15',
            views: 1234,
            likes: 89,
            comments: 23,
            isHot: true,
            isTop: true,
            tags: ['原油', 'OPEC+', '减产']
        },
        {
            id: 2,
            title: '黄金期货：美联储政策转向下的避险需求分析',
            summary: '随着美联储政策转向鸽派，市场对黄金的避险需求显著增加，技术面和基本面都显示看涨信号...',
            category: '贵金属',
            author: '分析师李四',
            publishTime: '2024-01-14',
            views: 987,
            likes: 67,
            comments: 18,
            isHot: true,
            isTop: false,
            tags: ['黄金', '美联储', '避险']
        },
        {
            id: 3,
            title: '铜期货：新能源需求推动下的供需格局变化',
            summary: '新能源汽车和可再生能源的快速发展，推动铜需求持续增长，供应端面临挑战...',
            category: '有色金属',
            author: '分析师王五',
            publishTime: '2024-01-13',
            views: 756,
            likes: 45,
            comments: 12,
            isHot: false,
            isTop: false,
            tags: ['铜', '新能源', '供需']
        },
        {
            id: 4,
            title: '大豆期货：南美天气影响下的产量预期调整',
            summary: '南美地区天气异常，可能影响大豆产量，市场对供应紧张的担忧加剧...',
            category: '农产品',
            author: '分析师赵六',
            publishTime: '2024-01-12',
            views: 654,
            likes: 34,
            comments: 9,
            isHot: false,
            isTop: false,
            tags: ['大豆', '南美', '天气']
        },
        {
            id: 5,
            title: '铁矿石期货：中国基建投资对需求的影响分析',
            summary: '中国政府加大基建投资力度，铁矿石需求预期改善，但供应端仍面临不确定性...',
            category: '黑色金属',
            author: '分析师钱七',
            publishTime: '2024-01-11',
            views: 543,
            likes: 28,
            comments: 7,
            isHot: false,
            isTop: false,
            tags: ['铁矿石', '基建', '需求']
        }
    ];

    const categories = [
        { value: 'all', label: '全部' },
        { value: 'energy', label: '能源' },
        { value: 'precious', label: '贵金属' },
        { value: 'nonferrous', label: '有色金属' },
        { value: 'agricultural', label: '农产品' },
        { value: 'black', label: '黑色金属' }
    ];

    const filteredNews = recommendedNews.filter(news => {
        const matchesSearch = news.title.toLowerCase().includes(searchText.toLowerCase()) ||
            news.summary.toLowerCase().includes(searchText.toLowerCase());
        const matchesCategory = filterCategory === 'all' ||
            news.category.toLowerCase().includes(filterCategory);
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">基本面推荐</h1>
                <p className="page-subtitle">精选值得关注的期货产品基本面资讯</p>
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
                            value={filterCategory}
                            onChange={setFilterCategory}
                            style={{ width: '100%' }}
                        >
                            {categories.map(cat => (
                                <Option key={cat.value} value={cat.value}>{cat.label}</Option>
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
                                <span key="comments"><MessageOutlined /> {news.comments}</span>
                            ]}
                        >
                            <div style={{ marginBottom: '15px' }}>
                                {news.isTop && <Tag color="red" icon={<StarOutlined />}>置顶</Tag>}
                                {news.isHot && <Tag color="orange" icon={<FireOutlined />}>热门</Tag>}
                                <Tag color="blue">{news.category}</Tag>
                            </div>

                            <h3 className="product-name">{news.title}</h3>
                            <p className="product-description">{news.summary}</p>

                            <div style={{ marginBottom: '15px' }}>
                                {news.tags.map(tag => (
                                    <Tag key={tag} color="default">{tag}</Tag>
                                ))}
                            </div>

                            <div className="product-meta">
                                <span>作者: {news.author}</span>
                                <span>{news.publishTime}</span>
                            </div>

                            <Button type="primary" style={{ marginTop: '15px', width: '100%' }}>
                                阅读全文
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="content-section">
                <h2 className="section-title">热门标签</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {['原油', '黄金', '铜', '大豆', '铁矿石', 'OPEC+', '美联储', '新能源', '基建', '天气'].map(tag => (
                        <Tag key={tag} color="blue" style={{ cursor: 'pointer' }}>
                            {tag}
                        </Tag>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FundamentalRecommend; 