import React from 'react';
import { Card, Row, Col, Button } from 'antd';
import {
    BarChartOutlined,
    TeamOutlined,
    SettingOutlined,
    ArrowRightOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const stats = [
        { number: '1,234', label: '活跃用户', icon: <TeamOutlined /> },
        { number: '567', label: '策略总数', icon: <SettingOutlined /> },
        { number: '89%', label: '平均胜率', icon: <BarChartOutlined /> },
        { number: '¥2.3M', label: '总交易额', icon: <BarChartOutlined /> }
    ];

    const features = [
        {
            title: '基本面分析',
            description: '专业的期货基本面分析，包含投行研报、产品资讯等',
            icon: <BarChartOutlined style={{ fontSize: '2rem', color: '#667eea' }} />,
            path: '/fundamental/recommend'
        },
        {
            title: '论坛讨论',
            description: '与交易者交流行情，分享交易心得和经验',
            icon: <TeamOutlined style={{ fontSize: '2rem', color: '#52c41a' }} />,
            path: '/forum'
        },
        {
            title: '策略制定与回测',
            description: '专业的策略制定工具和回测系统，验证策略有效性',
            icon: <SettingOutlined style={{ fontSize: '2rem', color: '#fa8c16' }} />,
            path: '/strategy/recommend'
        }
    ];

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">期货交易平台</h1>
                <p className="page-subtitle">专业的期货交易分析、讨论和策略制定平台</p>
            </div>

            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card">
                        <div className="stat-number">{stat.number}</div>
                        <div className="stat-label">{stat.label}</div>
                    </div>
                ))}
            </div>

            <div className="content-section">
                <h2 className="section-title">平台特色</h2>
                <Row gutter={[24, 24]}>
                    {features.map((feature, index) => (
                        <Col xs={24} md={8} key={index}>
                            <Card
                                hoverable
                                className="feature-card"
                                onClick={() => navigate(feature.path)}
                            >
                                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                                    {feature.icon}
                                </div>
                                <h3 style={{ textAlign: 'center', marginBottom: '15px' }}>
                                    {feature.title}
                                </h3>
                                <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
                                    {feature.description}
                                </p>
                                <Button
                                    type="primary"
                                    block
                                    icon={<ArrowRightOutlined />}
                                >
                                    立即体验
                                </Button>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            <div className="content-section">
                <h2 className="section-title">最新动态</h2>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Card size="small" title="基本面更新">
                            <p>新增原油期货基本面分析报告</p>
                            <p style={{ color: '#999', fontSize: '12px' }}>2小时前</p>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card size="small" title="策略推荐">
                            <p>黄金期货突破策略胜率达85%</p>
                            <p style={{ color: '#999', fontSize: '12px' }}>4小时前</p>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card size="small" title="论坛热议">
                            <p>铜期货后市走势讨论热度上升</p>
                            <p style={{ color: '#999', fontSize: '12px' }}>6小时前</p>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default Home;