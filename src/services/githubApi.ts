import axios from 'axios';
import type { GitHubUser, GitHubRepo } from '../types';

const BASE_URL = 'https://api.github.com';

export const githubApi = {
  async getUser(username: string): Promise<GitHubUser> {
    const response = await axios.get(`${BASE_URL}/users/${username}`);
    return response.data;
  },

  async getUserRepos(username: string): Promise<GitHubRepo[]> {
    const response = await axios.get(`${BASE_URL}/users/${username}/repos`);
    return response.data;
  },
}; 