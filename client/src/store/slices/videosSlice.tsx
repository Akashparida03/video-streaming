import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../utils/api';
export const fetchVideos = createAsyncThunk('videos/fetch', async (params) => { const res = await API.get('/videos', { params }); return res.data; });
export const fetchVideo = createAsyncThunk('videos/fetchOne', async (id) => { const res = await API.get(`/videos/${id}`); return res.data; });
const videosSlice = createSlice({ name: 'videos', initialState: { videos: [], video: null, total: 0, loading: false }, reducers: { clearVideo: s => { s.video = null; } }, extraReducers: (builder) => { builder.addCase(fetchVideos.pending, s => { s.loading = true; }).addCase(fetchVideos.fulfilled, (s, a) => { s.loading = false; s.videos = a.payload.videos; s.total = a.payload.total; }).addCase(fetchVideos.rejected, s => { s.loading = false; }).addCase(fetchVideo.fulfilled, (s, a) => { s.video = a.payload; }); } });
export const { clearVideo } = videosSlice.actions;
export default videosSlice.reducer;
