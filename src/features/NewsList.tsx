import { useEffect } from 'react';
import { fetchNews } from './newsSlice';
import NewsCard from './NewsCard';
import { Spin, Alert } from 'antd';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import type { INews } from './types';

const NewsList = () => {
  const dispatch = useAppDispatch();
  const { news, loading, error, hasMore, skip } = useAppSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchNews());
  }, [dispatch]);

  useInfiniteScroll(() => {
    if (hasMore && !loading) {
      dispatch(fetchNews());
    }
  });

  if (error) {
    return <Alert message="Error" description={error} type="error" showIcon />;
  }

  return (
    <div style={{ padding: 24 }}>
      {news.map((item: INews) => (
        <NewsCard 
          key={`${item.id}-${skip}`} // Уникальный ключ с учетом смещения
          news={item} 
        />
      ))}
      {loading && <Spin size="large" style={{ display: 'block', margin: '20px auto' }} />}
      {!hasMore && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <p>No more news to load</p>
        </div>
      )}
    </div>
  );
};

export default NewsList;