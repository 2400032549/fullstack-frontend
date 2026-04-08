import api from './axios';

export const getMatchedMentors = () => api.get('/matching/mentors');
export const createMatch = (mentorId) => api.post('/matching/create', { mentorId: Number(mentorId) });

export const getMyMatches = () => api.get('/matching/my');

export const getAdminMatches = () => api.get('/administration/matches');
export const updateAdminMatchStatus = (matchId, status) =>
  api.put(`/administration/match/${matchId}/status`, null, { params: { status } });
