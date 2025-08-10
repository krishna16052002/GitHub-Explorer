export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  html_url: string;
  name: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  html_url: string;
  full_name: string;
}

export interface AppState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

export type SortOption = 'name' | 'stars';
export type SortOrder = 'asc' | 'desc'; 