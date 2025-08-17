import React, { useState } from 'react';
import {
    Card,
    Tag,
    Button,
    Row,
    Col,
    Tabs,
    List,
    Collapse,
    Steps,
    Typography,
    Divider,
    Space,
    Alert
} from 'antd';
import {
    BookOutlined,
    CodeOutlined,
    PlayCircleOutlined,
    DownloadOutlined,
    EyeOutlined,
    TrophyOutlined,
    WarningOutlined,
    CheckCircleOutlined
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;
const { Step } = Steps;

const StrategyDocs = () => {
    const [activeTab, setActiveTab] = useState('basics');

    const strategyBasics = [
        {
            title: '策略基本概念',
            content: '期货交易策略是系统性的交易方法，包括入场条件、出场条件、仓位管理和风险控制等要素。',
            key: 'concept'
        },
        {
            title: '策略类型分类',
            content: '策略可分为趋势跟踪、均值回归、套利、事件驱动等类型，每种类型适用于不同的市场环境。',
            key: 'types'
        },
        {
            title: '策略评估指标',
            content: '胜率、盈亏比、最大回撤、夏普比率等指标用于评估策略的有效性和风险收益特征。',
            key: 'metrics'
        }
    ];

    const strategyComponents = [
        {
            title: '入场信号',
            description: '确定何时进入市场的条件，包括技术指标、基本面因素、价格形态等',
            examples: ['价格突破关键阻力位', 'RSI超卖反弹', '基本面数据超预期']
        },
        {
            title: '出场信号',
            description: '确定何时退出市场的条件，包括止盈、止损、技术反转等',
            examples: ['达到目标价位', '跌破支撑位', '技术指标背离']
        },
        {
            title: '仓位管理',
            description: '控制每次交易的资金比例，平衡收益和风险',
            examples: ['固定比例法', '凯利公式', '波动率调整法']
        },
        {
            title: '风险控制',
            description: '设置最大损失限制，保护资金安全',
            examples: ['单笔止损', '总资金止损', '时间止损']
        }
    ];

    const codingExamples = [
        {
            title: '趋势跟踪策略示例',
            language: 'Python',
            code: `# 趋势跟踪策略示例
import pandas as pd
import numpy as np

def trend_following_strategy(data, short_window=20, long_window=50):
    """
    简单的双均线趋势跟踪策略
    """
    # 计算移动平均线
    data['MA_short'] = data['close'].rolling(window=short_window).mean()
    data['MA_long'] = data['close'].rolling(window=long_window).mean()
    
    # 生成交易信号
    data['signal'] = 0
    data.loc[data['MA_short'] > data['MA_long'], 'signal'] = 1  # 买入信号
    data.loc[data['MA_short'] < data['MA_long'], 'signal'] = -1 # 卖出信号
    
    return data

# 使用示例
# strategy_data = trend_following_strategy(price_data)`,
            description: '基于双均线交叉的趋势跟踪策略，当短期均线上穿长期均线时买入，下穿时卖出。'
        },
        {
            title: '均值回归策略示例',
            language: 'Python',
            code: `# 均值回归策略示例
def mean_reversion_strategy(data, window=20, std_threshold=2):
    """
    基于布林带的均值回归策略
    """
    # 计算布林带
    data['MA'] = data['close'].rolling(window=window).mean()
    data['STD'] = data['close'].rolling(window=window).std()
    data['Upper'] = data['MA'] + std_threshold * data['STD']
    data['Lower'] = data['MA'] - std_threshold * data['STD']
    
    # 生成交易信号
    data['signal'] = 0
    data.loc[data['close'] < data['Lower'], 'signal'] = 1   # 超卖买入
    data.loc[data['close'] > data['Upper'], 'signal'] = -1  # 超买卖出
    
    return data`,
            description: '基于布林带的均值回归策略，当价格触及下轨时买入，触及上轨时卖出。'
        },
        {
            title: '风险管理示例',
            language: 'Python',
            code: `# 风险管理示例
def position_sizing(account_value, risk_per_trade, stop_loss_pct):
    """
    基于风险的仓位计算
    """
    # 计算每笔交易的最大损失金额
    max_loss_amount = account_value * risk_per_trade
    
    # 计算仓位大小
    position_size = max_loss_amount / stop_loss_pct
    
    return position_size

def stop_loss_calculation(entry_price, atr, multiplier=2):
    """
    基于ATR的动态止损计算
    """
    stop_loss = entry_price - (atr * multiplier)
    return stop_loss`,
            description: '风险管理函数，包括基于风险的仓位计算和动态止损设置。'
        }
    ];

    const bestPractices = [
        {
            title: '策略设计原则',
            items: [
                '策略应该简单明确，避免过度复杂化',
                '确保策略有逻辑基础，不要盲目跟随',
                '考虑交易成本和滑点的影响',
                '策略应该在不同市场环境下都有适应性'
            ]
        },
        {
            title: '回测注意事项',
            items: [
                '使用足够长的历史数据进行回测',
                '考虑样本内和样本外的表现差异',
                '避免过度拟合历史数据',
                '使用交叉验证等方法验证策略稳定性'
            ]
        },
        {
            title: '实盘交易要点',
            items: [
                '从小仓位开始，逐步增加',
                '严格执行止损，控制风险',
                '保持交易记录，定期分析总结',
                '不要因为短期亏损而改变策略'
            ]
        }
    ];

    const commonMistakes = [
        {
            title: '过度交易',
            description: '频繁交易会增加交易成本，降低整体收益',
            solution: '设定明确的交易条件，避免情绪化交易'
        },
        {
            title: '忽视风险管理',
            description: '没有设置止损或仓位过大，导致大幅亏损',
            solution: '严格执行风险控制，单笔损失不超过总资金的2%'
        },
        {
            title: '追涨杀跌',
            description: '在市场高点买入，低点卖出，违背交易原则',
            solution: '制定明确的入场和出场规则，严格执行'
        },
        {
            title: '过度优化',
            description: '过度拟合历史数据，导致策略在实盘中失效',
            solution: '保持策略的简单性，避免过度参数化'
        }
    ];

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">策略文档</h1>
                <p className="page-subtitle">学习如何设计和编写期货交易策略</p>
            </div>

            <div className="content-section">
                <Alert
                    message="学习提示"
                    description="建议按照文档顺序学习，从基础概念开始，逐步掌握策略设计和编程实现。"
                    type="info"
                    showIcon
                    style={{ marginBottom: '20px' }}
                />

                        <Tabs activeKey={activeTab} onChange={setActiveTab} type="card" items={[
          {
            key: 'basics',
            label: '基础知识',
            children: (
              <Row gutter={[24, 24]}>
                <Col xs={24} md={16}>
                  <Card title="策略基础" className="mb-20">
                    <List
                      dataSource={strategyBasics}
                      renderItem={item => (
                        <List.Item>
                          <List.Item.Meta
                            title={item.title}
                            description={item.content}
                          />
                        </List.Item>
                      )}
                    />
                  </Card>

                  <Card title="策略组成部分" className="mb-20">
                    <Row gutter={[16, 16]}>
                      {strategyComponents.map((component, index) => (
                        <Col xs={24} md={12} key={index}>
                          <Card size="small" title={component.title}>
                            <p style={{ marginBottom: '10px' }}>{component.description}</p>
                            <div>
                              <strong>示例：</strong>
                              <ul style={{ paddingLeft: '20px', margin: '10px 0' }}>
                                {component.examples.map((example, i) => (
                                  <li key={i}>{example}</li>
                                ))}
                              </ul>
                            </div>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Card>
                </Col>

                <Col xs={24} md={8}>
                  <Card title="快速导航" className="mb-20">
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Button 
                        type="primary" 
                        icon={<BookOutlined />} 
                        block
                        onClick={() => setActiveTab('coding')}
                      >
                        编程实现
                      </Button>
                      <Button 
                        icon={<PlayCircleOutlined />} 
                        block
                        onClick={() => setActiveTab('practices')}
                      >
                        最佳实践
                      </Button>
                      <Button 
                        icon={<WarningOutlined />} 
                        block
                        onClick={() => setActiveTab('mistakes')}
                      >
                        常见错误
                      </Button>
                    </Space>
                  </Card>

                  <Card title="学习进度" className="mb-20">
                    <Steps direction="vertical" size="small" current={1}>
                      <Step title="基础知识" description="已完成" />
                      <Step title="编程实现" description="进行中" />
                      <Step title="最佳实践" description="待学习" />
                      <Step title="实盘应用" description="待实践" />
                    </Steps>
                  </Card>
                </Col>
              </Row>
            )
          },
          {
            key: 'coding',
            label: '编程实现',
            children: (
              <>
                <Card title="策略编程指南" className="mb-20">
                  <Paragraph>
                    学习如何使用Python等编程语言实现交易策略。以下是一些常用的策略示例代码：
                  </Paragraph>
                </Card>

                {codingExamples.map((example, index) => (
                  <Card 
                    key={index} 
                    title={example.title} 
                    className="mb-20"
                    extra={
                      <Space>
                        <Tag color="blue">{example.language}</Tag>
                        <Button type="primary" size="small" icon={<PlayCircleOutlined />}>
                          运行示例
                        </Button>
                        <Button size="small" icon={<DownloadOutlined />}>
                          下载代码
                        </Button>
                      </Space>
                    }
                  >
                    <Paragraph style={{ marginBottom: '15px' }}>
                      {example.description}
                    </Paragraph>
                    <pre style={{ 
                      background: '#f6f8fa', 
                      padding: '15px', 
                      borderRadius: '6px',
                      overflow: 'auto'
                    }}>
                      <code>{example.code}</code>
                    </pre>
                  </Card>
                ))}

                <Card title="编程环境搭建" className="mb-20">
                  <Title level={4}>推荐开发环境</Title>
                  <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                      <Card size="small" title="Python环境">
                        <ul>
                          <li>Python 3.8+</li>
                          <li>Jupyter Notebook</li>
                          <li>pandas, numpy</li>
                          <li>matplotlib, seaborn</li>
                        </ul>
                      </Card>
                    </Col>
                    <Col xs={24} md={8}>
                      <Card size="small" title="数据源">
                        <ul>
                          <li>Yahoo Finance</li>
                          <li>Alpha Vantage</li>
                          <li>Quandl</li>
                          <li>专业数据服务</li>
                        </ul>
                      </Card>
                    </Col>
                    <Col xs={24} md={8}>
                      <Card size="small" title="回测框架">
                        <ul>
                          <li>Backtrader</li>
                          <li>Zipline</li>
                          <li>Quantopian</li>
                          <li>自建框架</li>
                        </ul>
                      </Card>
                    </Col>
                  </Row>
                </Card>
              </>
            )
          },
          {
            key: 'practices',
            label: '最佳实践',
            children: (
              <>
                <Card title="策略设计最佳实践" className="mb-20">
                  <Paragraph>
                    遵循这些最佳实践可以帮助您设计出更有效的交易策略：
                  </Paragraph>
                </Card>

                {bestPractices.map((practice, index) => (
                  <Card 
                    key={index} 
                    title={practice.title} 
                    className="mb-20"
                    extra={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
                  >
                    <ul style={{ paddingLeft: '20px' }}>
                      {practice.items.map((item, i) => (
                        <li key={i} style={{ marginBottom: '8px' }}>{item}</li>
                      ))}
                    </ul>
                  </Card>
                ))}

                <Card title="策略优化建议" className="mb-20">
                  <Row gutter={[16, 16]}>
                    <Col xs={24} md={12}>
                      <Card size="small" title="参数优化">
                        <ul>
                          <li>使用网格搜索或遗传算法</li>
                          <li>避免过度优化</li>
                          <li>考虑参数敏感性</li>
                          <li>使用交叉验证</li>
                        </ul>
                      </Card>
                    </Col>
                    <Col xs={24} md={12}>
                      <Card size="small" title="风险控制">
                        <ul>
                          <li>设置最大回撤限制</li>
                          <li>控制单笔交易风险</li>
                          <li>使用动态止损</li>
                          <li>定期评估策略表现</li>
                        </ul>
                      </Card>
                    </Col>
                  </Row>
                </Card>
              </>
            )
          },
          {
            key: 'mistakes',
            label: '常见错误',
            children: (
              <>
                <Card title="避免这些常见错误" className="mb-20">
                  <Paragraph>
                    了解并避免这些常见错误，可以帮助您成为更好的策略开发者：
                  </Paragraph>
                </Card>

                {commonMistakes.map((mistake, index) => (
                  <Card 
                    key={index} 
                    title={mistake.title} 
                    className="mb-20"
                    extra={<WarningOutlined style={{ color: '#faad14' }} />}
                  >
                    <Paragraph>
                      <Text strong>问题描述：</Text> {mistake.description}
                    </Paragraph>
                    <Paragraph>
                      <Text strong>解决方案：</Text> {mistake.solution}
                    </Paragraph>
                  </Card>
                ))}

                <Card title="错误预防清单" className="mb-20">
                  <Row gutter={[16, 16]}>
                    <Col xs={24} md={12}>
                      <Card size="small" title="设计阶段">
                        <ul>
                          <li>策略逻辑是否清晰？</li>
                          <li>是否考虑了市场环境？</li>
                          <li>风险控制是否完善？</li>
                          <li>参数是否合理？</li>
                        </ul>
                      </Card>
                    </Col>
                    <Col xs={24} md={12}>
                      <Card size="small" title="测试阶段">
                        <ul>
                          <li>回测数据是否充分？</li>
                          <li>是否避免了过拟合？</li>
                          <li>样本外测试如何？</li>
                          <li>压力测试是否通过？</li>
                        </ul>
                      </Card>
                    </Col>
                  </Row>
                </Card>
              </>
            )
          }
        ]} />
            </div>

            <div className="content-section">
                <h2 className="section-title">学习资源</h2>
                <Row gutter={[16, 16]}>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <BookOutlined style={{ fontSize: '2rem', color: '#1890ff', marginBottom: '15px' }} />
                            <h3>推荐书籍</h3>
                            <p>《量化交易策略》、《Python量化交易》等经典书籍</p>
                            <Button type="primary">查看书单</Button>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <PlayCircleOutlined style={{ fontSize: '2rem', color: '#52c41a', marginBottom: '15px' }} />
                            <h3>视频教程</h3>
                            <p>系统性的策略开发视频教程，从入门到精通</p>
                            <Button type="primary">观看教程</Button>
                        </Card>
                    </Col>
                    <Col xs={24} md={8}>
                        <Card hoverable className="text-center">
                            <TrophyOutlined style={{ fontSize: '2rem', color: '#fa8c16', marginBottom: '15px' }} />
                            <h3>实战案例</h3>
                            <p>真实的市场案例和策略分析，理论与实践结合</p>
                            <Button type="primary">查看案例</Button>
                        </Card>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default StrategyDocs;