import React, { useState } from 'react';
import { Card, Tag, Button, Input, Select, Row, Col, Avatar, Rate } from 'antd';
import {
    SearchOutlined,
    DownloadOutlined,
    EyeOutlined,
    LikeOutlined,
    StarOutlined,
    BankOutlined
} from '@ant-design/icons';

const { Search } = Input;
const { Option } = Select;

const FundamentalReports = () => {
    const [searchText, setSearchText] = useState('');
    const [filterBank, setFilterBank] = useState('all');
    const [filterRating, setFilterRating] = useState('all');

    const bankReports = [
        {
            id: 1,
            title: '2024年原油市场展望：供需平衡与地缘政治风险',
            bank: '高盛',
            author: 'Jeffrey Currie',
            publishDate: '2024-01-15',
            rating: 5,
            summary: '本报告分析了2024年原油市场的供需格局，重点关注OPEC+减产政策、美国页岩油产量变化以及地缘政治风险对油价的影响...',
            category: '能源',
            pages: 45,
            downloads: 1234,
            views: 5678,
            likes: 234,
            tags: ['原油', 'OPEC+', '地缘政治', '供需分析'],
            isNew: true,
            isPremium: true
        },
        {
            id: 2,
            title: '黄金投资策略：通胀预期下的避险资产配置',
            bank: '摩根大通',
            author: 'Marko Kolanovic',
            publishDate: '2024-01-14',
            rating: 4,
            summary: '随着通胀预期的变化，黄金作为避险资产的重要性日益凸显。本报告提供了详细的投资策略建议...',
            category: '贵金属',
            pages: 38,
            downloads: 987,
            views: 4321,
            likes: 189,
            tags: ['黄金', '通胀', '避险', '投资策略'],
            isNew: true,
            isPremium: false
        },
        {
            id: 3,
            title: '铜市场深度分析：新能源转型下的结构性机会',
            bank: '花旗银行',
            author: 'Max Layton',
            publishDate: '2024-01-13',
            rating: 5,
            summary: '新能源汽车和可再生能源的快速发展为铜市场带来结构性机会，本报告深入分析了供需格局变化...',
            category: '有色金属',
            pages: 52,
            downloads: 756,
            views: 3456,
            likes: 156,
            tags: ['铜', '新能源', '供需分析', '结构性机会'],
            isNew: false,
            isPremium: true
        },
        {
            id: 4,
            title: '农产品市场季度报告：天气与政策影响分析',
            bank: '瑞银集团',
            author: 'Andrew Stott',
            publishDate: '2024-01-12',
            rating: 4,
            summary: '本季度报告分析了天气异常和政策变化对主要农产品市场的影响，包括大豆、玉米、小麦等...',
            category: '农产品',
            pages: 41,
            downloads: 654,
            views: 2987,
            likes: 134,
            tags: ['农产品', '天气', '政策', '供需'],
            isNew: false,
            isPremium: false
        },
        {
            id: 5,
            title: '铁矿石市场展望：中国需求与全球供应格局',
            bank: '德意志银行',
            author: 'Paul Young',
            publishDate: '2024-01-11',
            rating: 3,
            summary: '分析了中国基建投资对铁矿石需求的影响，以及全球主要矿山的供应情况...',
            category: '黑色金属',
            pages: 35,
            downloads: 543,
            views: 2345,
            likes: 98,
            tags: ['铁矿石', '中国需求', '基建', '供应分析'],
            isNew: false,
            isPremium: false
        },
        {
            id: 6,
            title: '天然气市场分析：欧洲能源转型与价格波动',
            bank: '巴克莱银行',
            author: 'Michael Cohen',
            publishDate: '2024-01-10',
            rating: 4,
            summary: '欧洲能源转型政策对天然气市场产生深远影响，本报告分析了价格波动的原因和未来趋势...',
            category: '能源',
            pages: 48,
            downloads: 432,
            views: 1987,
            likes: 87,
            tags: ['天然气', '欧洲', '能源转型', '价格波动'],
            isNew: false,
            isPremium: true
        }
    ];

    const banks = [
        { value: 'all', label: '全部投行' },
        { value: '高盛', label: '高盛' },
        { value: '摩根大通', label: '摩根大通' },
        { value: '花旗银行', label: '花旗银行' },
        { value: '瑞银集团', label: '瑞银集团' },
        { value: '德意志银行', label: '德意志银行' },
        { value: '巴克莱银行', label: '巴克莱银行' }
    ];

    const ratings = [
        { value: 'all', label: '全部评级' },
        { value: '5', label: '5星' },
        { value: '4', label: '4星及以上' },
        { value: '3', label: '3星及以上' }
    ];

    const filteredReports = bankReports.filter(report => {
        const matchesSearch = report.title.toLowerCase().includes(searchText.toLowerCase()) ||
            report.summary.toLowerCase().includes(searchText.toLowerCase());
        const matchesBank = filterBank === 'all' || report.bank === filterBank;
        const matchesRating = filterRating === 'all' || report.rating >= parseInt(filterRating);
        return matchesSearch && matchesBank && matchesRating;
    });

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">投行研报</h1>
                <p className="page-subtitle">来自全球顶级投行的专业期货市场分析报告</p>
            </div>

            <div className="content-section">
                <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                    <Col xs={24} md={12}>
                        <Search
                            placeholder="搜索研报内容..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </Col>
                    <Col xs={24} md={6}>
                        <Select
                            value={filterBank}
                            onChange={setFilterBank}
                            placeholder="选择投行"
                            style={{ width: '100%' }}
                        >
                            {banks.map(bank => (
                                <Option key={bank.value} value={bank.value}>{bank.label}</Option>
                            ))}
                        </Select>
                    </Col>
                    <Col xs={24} md={6}>
                        <Select
                            value={filterRating}
                            onChange={setFilterRating}
                            placeholder="选择评级"
                            style={{ width: '100%' }}
                        >
                            {ratings.map(rating => (
                                <Option key={rating.value} value={rating.value}>{rating.label}</Option>
                            ))}
                        </Select>
                    </Col>
                </Row>

                <div className="product-grid">
                    {filteredReports.map(report => (
                        <Card
                            key={report.id}
                            className="product-card"
                            hoverable
                            actions={[
                                <span key="views"><EyeOutlined /> {report.views}</span>,
                                <span key="downloads"><DownloadOutlined /> {report.downloads}</span>,
                                <span key="likes"><LikeOutlined /> {report.likes}</span>
                            ]}
                        >
                            <div style={{ marginBottom: '15px' }}>
                                {report.isNew && <Tag color="green">最新</Tag>}
                                {report.isPremium && <Tag color="gold">精品</Tag>}
                                <Tag color="blue">{report.category}</Tag>
                                <Tag color="purple" icon={<BankOutlined />}>{report.bank}</Tag>
                            </div>

                            <h3 className="product-name">{report.title}</h3>
                            <p className="product-description">{report.summary}</p>

                            <div style={{ marginBottom: '15px' }}>
                                <Rate disabled defaultValue={report.rating} />
                                <span style={{ marginLeft: '10px', color: '#666' }}>
                                    {report.rating}.0 分
                                </span>
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                {report.tags.map(tag => (
                                    <Tag key={tag} color="default">{tag}</Tag>
                                ))}
                            </div>

                            <div className="product-meta">
                                <span>作者: {report.author}</span>
                                <span>{report.publishDate}</span>
                            </div>

                            <div className="product-meta">
                                <span>页数: {report.pages}页</span>
                                <span>下载: {report.downloads}次</span>
                            </div>

                            <Row gutter={[8, 8]} style={{ marginTop: '15px' }}>
                                <Col span={12}>
                                    <Button type="primary" icon={<DownloadOutlined />} block>
                                        下载研报
                                    </Button>
                                </Col>
                                <Col span={12}>
                                    <Button icon={<EyeOutlined />} block>
                                        在线预览
                                    </Button>
                                </Col>
                            </Row>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="content-section">
                <h2 className="section-title">投行排名</h2>
                <Row gutter={[16, 16]}>
                    {['高盛', '摩根大通', '花旗银行', '瑞银集团', '德意志银行', '巴克莱银行'].map((bank, index) => (
                        <Col xs={12} md={4} key={bank}>
                            <Card size="small" className="text-center">
                                <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
                                    {index + 1}
                                </div>
                                <div style={{ fontWeight: 'bold' }}>{bank}</div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    );
};

export default FundamentalReports;