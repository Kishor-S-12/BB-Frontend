import axios from 'axios';

export const getTeams = () => axios.get('/api/teams');
export const getPlayers = () => axios.get('/api/players');
export const getMatches = () => axios.get('/api/matches');
