/**
 * Fetches starred repositories from events.json and renders them
 */
async function loadRepositories() {
  const container = document.querySelector('.repositories');
  
  try {
    // Show loading state
    container.innerHTML = '<div class="loading">Loading repositories...</div>';
    
    // Fetch the events.json file
    const response = await fetch('./events.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const repositories = await response.json();
    
    // Clear loading state
    container.innerHTML = '';
    
    // Render each repository
    repositories.forEach(repo => {
      const card = createRepositoryCard(repo);
      container.appendChild(card);
    });
    
  } catch (error) {
    container.innerHTML = `<div class="error">Error loading repositories: ${error.message}</div>`;
    console.error('Error fetching repositories:', error);
  }
}

/**
 * Creates a DOM element for a repository card
 * @param {Object} repo - Repository data
 * @returns {HTMLElement} Repository card element
 */
function createRepositoryCard(repo) {
  const card = document.createElement('div');
  card.className = 'repo-card';
  
  const starredDate = new Date(repo.starredAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  card.innerHTML = `
    <h2>${repo.name}</h2>
    <a href="${repo.url}" target="_blank" rel="noopener noreferrer">${repo.url}</a>
    <p class="repo-description">${repo.description}</p>
    <div class="repo-meta">
      <span class="repo-stars">${repo.stars.toLocaleString()}</span>
      <span class="repo-language">${repo.language}</span>
      <span class="repo-date">Starred ${starredDate}</span>
    </div>
  `;
  
  return card;
}

// Load repositories when the DOM is ready
document.addEventListener('DOMContentLoaded', loadRepositories);
