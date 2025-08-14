import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { INewsResponse, INewsState } from './types';

const initialState: INewsState = {
  news: [],
  loading: false,
  error: null,
  skip: 0,
  limit: 10,
  total: 0,
  hasMore: true,
};

export const fetchNews = createAsyncThunk(
  'news/fetchNews',
  async (_, { getState }) => {
    const { news } = getState() as { news: INewsState };
    const response = await axios.get<INewsResponse>(
      `https://dummyjson.com/posts?limit=${news.limit}&skip=${news.skip}`
    );
    return response.data;
  }
);

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;
        // Фильтруем дубликаты на случай, если API возвращает одинаковые данные
        const newPosts = action.payload.posts.filter(
          post => !state.news.some(existing => existing.id === post.id)
        );
        state.news = [...state.news, ...newPosts];
        state.total = action.payload.total;
        state.skip = state.skip + state.limit;
        state.hasMore = state.news.length < action.payload.total;
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch news';
      });
  },
});

export default newsSlice.reducer;