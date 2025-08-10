import React, { useState, useMemo } from 'react';
import type { GitHubRepo, SortOption, SortOrder } from '../types';

interface RepositoryListProps {
  repos: GitHubRepo[];
}

const RepositoryList: React.FC<RepositoryListProps> = ({ repos }) => {
  const [sortBy, setSortBy] = useState<SortOption>('stars');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [filterText, setFilterText] = useState('');

  const filteredAndSortedRepos = useMemo(() => {
    let filtered = repos.filter(repo =>
      repo.name.toLowerCase().includes(filterText.toLowerCase()) ||
      (repo.description && repo.description.toLowerCase().includes(filterText.toLowerCase()))
    );

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'stars') {
        comparison = a.stargazers_count - b.stargazers_count;
      } else if (sortBy === 'name') {
        comparison = a.name.localeCompare(b.name);
      }
      
      return sortOrder === 'desc' ? -comparison : comparison;
    });

    return sorted;
  }, [repos, sortBy, sortOrder, filterText]);

  if (repos.length === 0) {
    return (
      <div className="no-repos">
        <p>No repositories found for this user.</p>
      </div>
    );
  }

  return (
    <div className="repository-list">
      <div className="repo-controls">
        <div className="filter-section">
          <label htmlFor="filter-input" className="filter-label">Filter:</label>
          <input
            id="filter-input"
            type="text"
            placeholder="Filter repositories..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="filter-input"
          />
        </div>
        <div className="sort-section">
          <label htmlFor="sort-select" className="sort-label">Sort by:</label>
          <div className="sort-controls">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="sort-select"
            >
              <option value="stars">Stars</option>
              <option value="name">Name</option>
            </select>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="sort-order-btn"
              title={`Sort ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
            >
              {sortOrder === 'asc' ? '↑' : '↓'}
            </button>
          </div>
        </div>
      </div>

      <div className="repos-grid">
        {filteredAndSortedRepos.map((repo) => (
          <div key={repo.id} className="repo-card">
            <div className="repo-header">
              <h3 className="repo-name">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-link"
                >
                  {repo.name}
                </a>
              </h3>
              <div className="repo-stars">
                ⭐ {repo.stargazers_count}
              </div>
            </div>
            {repo.description && (
              <p className="repo-description">{repo.description}</p>
            )}
          </div>
        ))}
      </div>

      {filteredAndSortedRepos.length === 0 && filterText && (
        <div className="no-results">
          <p>No repositories match your search.</p>
        </div>
      )}
    </div>
  );
};

export default RepositoryList; 