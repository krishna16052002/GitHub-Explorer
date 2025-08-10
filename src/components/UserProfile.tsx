import React from 'react';
import type { GitHubUser } from '../types';

interface UserProfileProps {
  user: GitHubUser;
}

const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  return (
    <div className="user-profile">
      <div className="profile-header">
        <img 
          src={user.avatar_url} 
          alt={`${user.login}'s avatar`} 
          className="avatar"
        />
        <div className="profile-info">
          <h2 className="username">{user.name || user.login}</h2>
          <p className="login">@{user.login}</p>
          {user.bio && <p className="bio">{user.bio}</p>}
          <div className="stats">
            <span className="stat">
              <strong>{user.public_repos}</strong> public repos
            </span>
          </div>
          <a 
            href={user.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="github-link"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserProfile; 