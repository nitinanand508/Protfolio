import axios from 'axios';

const BASE = 'https://api.github.com';
const USER = 'nitinanand508';

export async function fetchRepos() {
  try {
    const token = import.meta.env.VITE_GITHUB_TOKEN;
    const headers = token ? { Authorization: `token ${token}` } : {};
    const res = await axios.get(`${BASE}/users/${USER}/repos?per_page=100`, { headers });
    return res.data;
  } catch (err) {
    console.error('GitHub fetch error', err);
    return [];
  }
}
