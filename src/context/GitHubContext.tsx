import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { GitHubUser, GitHubRepo, AppState } from '../types';

type GitHubAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: GitHubUser }
  | { type: 'SET_REPOS'; payload: GitHubRepo[] }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_DATA' };

const initialState: AppState = {
  user: null,
  repos: [],
  loading: false,
  error: null,
};

const githubReducer = (state: AppState, action: GitHubAction): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null };
    case 'SET_USER':
      return { ...state, user: action.payload, error: null };
    case 'SET_REPOS':
      return { ...state, repos: action.payload, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'CLEAR_DATA':
      return { ...state, user: null, repos: [], error: null };
    default:
      return state;
  }
};

interface GitHubContextType {
  state: AppState;
  dispatch: React.Dispatch<GitHubAction>;
}

const GitHubContext = createContext<GitHubContextType | undefined>(undefined);

export const GitHubProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(githubReducer, initialState);

  return (
    <GitHubContext.Provider value={{ state, dispatch }}>
      {children}
    </GitHubContext.Provider>
  );
};

export const useGitHub = () => {
  const context = useContext(GitHubContext);
  if (context === undefined) {
    throw new Error('useGitHub must be used within a GitHubProvider');
  }
  return context;
}; 