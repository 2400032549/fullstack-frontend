import api from './axios';

export const createProgress = (payload) => api.post('/advancement', payload);

export const updateProgress = (progressId, payload) =>
  api.put(`/advancement/${progressId}`, payload);

export const getProgressByMatch = (matchId) =>
  api.get(`/advancement/match/${matchId}`);
