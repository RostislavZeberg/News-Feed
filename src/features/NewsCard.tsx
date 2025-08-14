import { Card, Tag, Space, Typography } from 'antd';
import type { INews } from './types';

const { Text, Title } = Typography;

const NewsCard = ({ news }: { news: INews }) => {
  return (
    <Card
      title={<Title level={4}>{news.title}</Title>}
      style={{ marginBottom: 16 }}
      hoverable
    >
      <Text
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          marginBottom: 12
        }}
      >
        {news.body}
      </Text>
      <Space size={[0, 8]} wrap>
        {news.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </Space>
      <div style={{ marginTop: 12 }}>
        <Text type="secondary">👍 {news.reactions.likes}</Text>
        <Text type="secondary" style={{ marginLeft: 8 }}>
          👎 {news.reactions.dislikes}
        </Text>
      </div>
    </Card>
  );
};

export default NewsCard;