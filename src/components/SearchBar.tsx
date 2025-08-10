import React, { useState } from 'react';
import { useGitHub } from '../context/GitHubContext';
import { githubApi } from '../services/githubApi';

const SearchBar: React.FC = () => {
  const [username, setUsername] = useState('');
  const { dispatch } = useGitHub();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) return;

    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'CLEAR_DATA' });

    try {
      const [user, repos] = await Promise.all([
        githubApi.getUser(username.trim()),
        githubApi.getUserRepos(username.trim())
      ]);

      // Set both user and repos first, then set loading to false
      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_REPOS', payload: repos });
      dispatch({ type: 'SET_LOADING', payload: false });
    } catch (error: any) {
      console.error('Search error:', error);
      if (error.response?.status === 404) {
        dispatch({ type: 'SET_ERROR', payload: 'User not found. Please check the username and try again.' });
      } else if (error.response?.status === 403) {
        dispatch({ type: 'SET_ERROR', payload: 'Rate limit exceeded. Please try again later.' });
      } else {
        dispatch({ type: 'SET_ERROR', payload: 'Network error. Please check your connection and try again.' });
      }
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar; 