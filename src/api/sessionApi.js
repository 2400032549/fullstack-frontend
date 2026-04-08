import api from './axios';

export const getMySessions = () => api.get('/meetings/my');
export const getMentorSessions = () => api.get('/meetings/mentor');
export const getAdminSessions = () => api.get('/administration/sessions');
export const bookSession = (payload) => api.post('/meetings/book', payload);

export const updateSessionStatus = (sessionId, status, payload = null) =>
  api.put(`/meetings/${sessionId}/status`, payload, { params: { status } });

export const updateAdminSessionStatus = (sessionId, status) =>
  api.put(`/administration/session/${sessionId}/status`, null, { params: { status } });
