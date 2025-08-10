import React from 'react';
import { GitHubProvider, useGitHub } from './context/GitHubContext';
import SearchBar from './components/SearchBar';
import UserProfile from './components/UserProfile';
import RepositoryList from './components/RepositoryList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

const GitHubExplorer: React.FC = () => {
  const { state } = useGitHub();

  return (
    <div className="app">
      <header className="app-header">
        <h1>GitHub Explorer</h1>
        <p>Search for GitHub users and explore their repositories</p>
      </header>

      <main className="app-main">
        <SearchBar />
        
        {state.loading && <LoadingSpinner />}
        
        {state.error && <ErrorMessage message={state.error} />}
        
        {state.user && !state.loading && (
          <div className="user-section">
            <UserProfile user={state.user} />
            <RepositoryList repos={state.repos} />
          </div>
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <GitHubProvider>
      <GitHubExplorer />
    </GitHubProvider>
  );
}

export default App;
