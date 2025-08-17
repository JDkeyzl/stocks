import React, { useState } from 'react';
import {
    Card,
    Button,
    Input,
    Avatar,
    Tag,
    Row,
    Col,
    Modal,
    Form,
    Select,
    Divider,
    List,
    Space,
    Tooltip
} from 'antd';
import {
    PlusOutlined,
    LikeOutlined,
    DislikeOutlined,
    MessageOutlined,
    ShareAltOutlined,
    UserOutlined,
    FireOutlined,
    StarOutlined,
    EyeOutlined
} from '@ant-design/icons';

const { TextArea } = Input;
const { Option } = Select;

const Forum = () => {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [posts, setPosts] = useState([
        {
            id: 1,
            title: '原油期货后市走势分析，大家怎么看？',
            content: '最近OPEC+减产协议执行情况良好，但美国页岩油产量也在增加。从技术面看，油价在78美元附近有强支撑，但上方82美元阻力较大。大家觉得后市会怎么走？',
            author: '原油分析师',
            authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
            publishTime: '2024-01-15 14:30',
            category: '能源',
            tags: ['原油', 'OPEC+', '技术分析'],
            likes: 45,
            dislikes: 3,
            comments: 23,
            views: 567,
            isHot: true,
            isTop: false,
            commentsList: [
                {
                    id: 1,
                    author: '交易员小王',
                    content: '我觉得油价会突破82美元，OPEC+减产效果明显',
                    time: '2024-01-15 15:00',
                    likes: 12
                },
                {
                    id: 2,
                    author: '分析师老李',
                    content: '技术面看确实有突破可能，但要注意库存数据',
                    time: '2024-01-15 15:30',
                    likes: 8
                }
            ]
        },
        {
            id: 2,
            title: '黄金突破2050美元，牛市来了吗？',
            content: '黄金今天突破2050美元关口，创下近期新高。美联储政策转向鸽派，地缘政治风险上升，这些因素都支撑金价。大家认为黄金会继续上涨吗？',
            author: '贵金属专家',
            authorAvatar: 'https://api.dicebear.com/7/x/avataaars/svg?seed=2',
            publishTime: '2024-01-15 13:45',
            category: '贵金属',
            tags: ['黄金', '美联储', '地缘政治'],
            likes: 67,
            dislikes: 5,
            comments: 34,
            views: 892,
            isHot: true,
            isTop: true,
            commentsList: [
                {
                    id: 1,
                    author: '投资顾问',
                    content: '黄金牛市确认，目标2200美元',
                    time: '2024-01-15 14:00',
                    likes: 25
                }
            ]
        },
        {
            id: 3,
            title: '铜期货：新能源需求推动下的投资机会',
            content: '新能源汽车和可再生能源发展迅速，铜需求持续增长。从基本面看，供应端面临挑战，需求端保持强劲。大家觉得铜价还有上涨空间吗？',
            author: '有色金属分析师',
            authorAvatar: 'https://api.dicebear.com/7/x/avataaars/svg?seed=3',
            publishTime: '2024-01-15 12:20',
            category: '有色金属',
            tags: ['铜', '新能源', '供需分析'],
            likes: 34,
            dislikes: 2,
            comments: 18,
            views: 456,
            isHot: false,
            isTop: false,
            commentsList: []
        },
        {
            id: 4,
            title: '大豆期货：南美天气影响分析',
            content: '南美地区天气异常，可能影响大豆产量。从历史数据看，天气因素对农产品价格影响显著。大家如何看待大豆后市？',
            author: '农产品专家',
            authorAvatar: 'https://api.dicebear.com/7/x/avataaars/svg?seed=4',
            publishTime: '2024-01-15 11:15',
            category: '农产品',
            tags: ['大豆', '南美', '天气'],
            likes: 28,
            dislikes: 1,
            comments: 15,
            views: 345,
            isHot: false,
            isTop: false,
            commentsList: []
        }
    ]);

    const [form] = Form.useForm();

    const categories = [
        { value: 'energy', label: '能源' },
        { value: 'precious', label: '贵金属' },
        { value: 'nonferrous', label: '有色金属' },
        { value: 'agricultural', label: '农产品' },
        { value: 'black', label: '黑色金属' },
        { value: 'other', label: '其他' }
    ];

    const handleCreatePost = (values) => {
        const newPost = {
            id: posts.length + 1,
            title: values.title,
            content: values.content,
            author: '当前用户',
            authorAvatar: 'https://api.dicebear.com/7/x/avataaars/svg?seed=current',
            publishTime: new Date().toLocaleString(),
            category: values.category,
            tags: values.tags || [],
            likes: 0,
            dislikes: 0,
            comments: 0,
            views: 0,
            isHot: false,
            isTop: false,
            commentsList: []
        };

        setPosts([newPost, ...posts]);
        setIsModalVisible(false);
        form.resetFields();
    };

    const handleLike = (postId) => {
        setPosts(posts.map(post =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
        ));
    };

    const handleDislike = (postId) => {
        setPosts(posts.map(post =>
            post.id === postId ? { ...post, dislikes: post.dislikes + 1 } : post
        ));
    };

    const handleView = (postId) => {
        setPosts(posts.map(post =>
            post.id === postId ? { ...post, views: post.views + 1 } : post
        ));
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">交易论坛</h1>
                <p className="page-subtitle">与交易者交流行情，分享交易心得和经验</p>
            </div>

            <div className="content-section">
                <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
                    <Col span={24}>
                        <Button
                            type="primary"
                            icon={<PlusOutlined />}
                            size="large"
                            onClick={() => setIsModalVisible(true)}
                        >
                            发布新帖子
                        </Button>
                    </Col>
                </Row>

                <div className="forum-posts">
                    {posts.map(post => (
                        <Card
                            key={post.id}
                            className="forum-post"
                            hoverable
                        >
                            <div style={{ marginBottom: '15px' }}>
                                {post.isTop && <Tag color="red" icon={<StarOutlined />}>置顶</Tag>}
                                {post.isHot && <Tag color="orange" icon={<FireOutlined />}>热门</Tag>}
                                <Tag color="blue">{post.category}</Tag>
                                {post.tags.map(tag => (
                                    <Tag key={tag} color="default">{tag}</Tag>
                                ))}
                            </div>

                            <div className="post-header">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Avatar src={post.authorAvatar} icon={<UserOutlined />} />
                                    <span className="post-author">{post.author}</span>
                                    <span className="post-time">{post.publishTime}</span>
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.3rem', marginBottom: '15px', color: '#333' }}>
                                {post.title}
                            </h3>

                            <p className="post-content">{post.content}</p>

                            <div className="post-actions">
                                <Space>
                                    <Tooltip title="点赞">
                                        <Button
                                            type="text"
                                            icon={<LikeOutlined />}
                                            onClick={() => handleLike(post.id)}
                                        >
                                            {post.likes}
                                        </Button>
                                    </Tooltip>
                                    <Tooltip title="点踩">
                                        <Button
                                            type="text"
                                            icon={<DislikeOutlined />}
                                            onClick={() => handleDislike(post.id)}
                                        >
                                            {post.dislikes}
                                        </Button>
                                    </Tooltip>
                                    <Tooltip title="评论">
                                        <Button type="text" icon={<MessageOutlined />}>
                                            {post.comments}
                                        </Button>
                                    </Tooltip>
                                    <Tooltip title="分享">
                                        <Button type="text" icon={<ShareAltOutlined />}>
                                            分享
                                        </Button>
                                    </Tooltip>
                                    <Tooltip title="查看">
                                        <Button
                                            type="text"
                                            icon={<EyeOutlined />}
                                            onClick={() => handleView(post.id)}
                                        >
                                            {post.views}
                                        </Button>
                                    </Tooltip>
                                </Space>
                            </div>

                            {post.commentsList.length > 0 && (
                                <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #f0f0f0' }}>
                                    <h4 style={{ marginBottom: '15px' }}>热门评论</h4>
                                    {post.commentsList.map(comment => (
                                        <div key={comment.id} style={{ marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '6px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                                <span style={{ fontWeight: 'bold' }}>{comment.author}</span>
                                                <span style={{ color: '#999', fontSize: '12px' }}>{comment.time}</span>
                                            </div>
                                            <p style={{ margin: 0, color: '#666' }}>{comment.content}</p>
                                            <div style={{ marginTop: '5px' }}>
                                                <Button type="text" size="small" icon={<LikeOutlined />}>
                                                    {comment.likes}
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </div>

            <Modal
                title="发布新帖子"
                visible={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreatePost}
                >
                    <Form.Item
                        name="title"
                        label="标题"
                        rules={[{ required: true, message: '请输入帖子标题' }]}
                    >
                        <Input placeholder="请输入帖子标题" />
                    </Form.Item>

                    <Form.Item
                        name="category"
                        label="分类"
                        rules={[{ required: true, message: '请选择分类' }]}
                    >
                        <Select placeholder="请选择分类">
                            {categories.map(cat => (
                                <Option key={cat.value} value={cat.label}>{cat.label}</Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="tags"
                        label="标签"
                    >
                        <Select
                            mode="tags"
                            placeholder="请输入标签，按回车确认"
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="content"
                        label="内容"
                        rules={[{ required: true, message: '请输入帖子内容' }]}
                    >
                        <TextArea
                            rows={6}
                            placeholder="请输入帖子内容..."
                            showCount
                            maxLength={1000}
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            发布帖子
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Forum;