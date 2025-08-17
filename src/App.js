import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import {
    HomeOutlined,
    BarChartOutlined,
    TeamOutlined,
    SettingOutlined,
    FileTextOutlined,
    TrophyOutlined,
    BookOutlined,
    LineChartOutlined
} from '@ant-design/icons';
import './App.css';

// 导入页面组件
import Home from './pages/Home';
import FundamentalRecommend from './pages/fundamental/Recommend';
import FundamentalReports from './pages/fundamental/Reports';
import FundamentalProducts from './pages/fundamental/Products';
import FundamentalOther from './pages/fundamental/Other';
import Forum from './pages/Forum';
import StrategyRecommend from './pages/strategy/Recommend';
import StrategyDocs from './pages/strategy/Docs';
import Backtest from './pages/strategy/Backtest';

const { Header, Content, Footer } = Layout;

function App() {
    const menuItems = [
        {
            key: 'fundamental',
            label: '基本面',
            icon: <BarChartOutlined />,
            children: [
                {
                    key: '/fundamental/recommend',
                    label: '推荐',
                    icon: <TrophyOutlined />
                },
                {
                    key: '/fundamental/reports',
                    label: '投行研报',
                    icon: <FileTextOutlined />
                },
                {
                    key: '/fundamental/products',
                    label: '产品类',
                    icon: <BookOutlined />
                },
                {
                    key: '/fundamental/other',
                    label: '其他资讯',
                    icon: <BarChartOutlined />
                }
            ]
        },
        {
            key: 'forum',
            label: '论坛',
            icon: <TeamOutlined />,
            children: [
                {
                    key: '/forum',
                    label: '行情讨论',
                    icon: <TeamOutlined />
                }
            ]
        },
        {
            key: 'strategy',
            label: '策略制定与回测',
            icon: <SettingOutlined />,
            children: [
                {
                    key: '/strategy/recommend',
                    label: '策略推荐',
                    icon: <TrophyOutlined />
                },
                {
                    key: '/strategy/docs',
                    label: '策略文档',
                    icon: <BookOutlined />
                },
                {
                    key: '/strategy/backtest',
                    label: '回测',
                    icon: <LineChartOutlined />
                }
            ]
        }
    ];

    return (
        <Router>
            <Layout className="layout">
                <Header className="header">
                    <div className="logo">
                        <HomeOutlined /> 期货交易平台
                    </div>
                    <Menu
                        theme="dark"
                        mode="horizontal"
                        defaultSelectedKeys={['fundamental']}
                        items={menuItems}
                        onClick={({ key }) => {
                            if (key.startsWith('/')) {
                                window.location.href = key;
                            }
                        }}
                    />
                </Header>

                <Content className="content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/fundamental/recommend" element={<FundamentalRecommend />} />
                        <Route path="/fundamental/reports" element={<FundamentalReports />} />
                        <Route path="/fundamental/products" element={<FundamentalProducts />} />
                        <Route path="/fundamental/other" element={<FundamentalOther />} />
                        <Route path="/forum" element={<Forum />} />
                        <Route path="/strategy/recommend" element={<StrategyRecommend />} />
                        <Route path="/strategy/docs" element={<StrategyDocs />} />
                        <Route path="/strategy/backtest" element={<Backtest />} />
                    </Routes>
                </Content>

                <Footer className="footer">
                    期货交易平台 ©2024 Created by React
                </Footer>
            </Layout>
        </Router>
    );
}

export default App;