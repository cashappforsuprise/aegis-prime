// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  console.log('Aegis Prime initialized');
  
  // Check API health
  checkApiHealth();
  
  // Setup navigation
  setupNavigation();
  
  // Initialize modules
  initializeModules();
});

// Check API health status
async function checkApiHealth() {
  try {
    const response = await fetch('/api/health');
    const data = await response.json();
    
    console.log('API Status:', data);
    
    // Display status in UI
    const statusDiv = document.querySelector('.status') || createStatusElement();
    statusDiv.innerHTML = `
      <div class="status-indicator"></div>
      <span>API Status: ${data.status.toUpperCase()} (${data.environment})</span>
    `;
  } catch (error) {
    console.error('API Health Check Failed:', error);
    const statusDiv = document.querySelector('.status') || createStatusElement();
    statusDiv.innerHTML = `
      <div class="status-indicator" style="background: #f44336;"></div>
      <span>API Status: OFFLINE</span>
    `;
  }
}

// Create status element if it doesn't exist
function createStatusElement() {
  const div = document.createElement('div');
  div.className = 'status';
  document.querySelector('.container').appendChild(div);
  return div;
}

// Setup navigation
function setupNavigation() {
  const navItems = [
    { text: 'Dashboard', href: '#dashboard' },
    { text: 'Users', href: '#users' },
    { text: 'Monitoring', href: '#monitoring' },
    { text: 'Settings', href: '#settings' }
  ];
  
  const nav = document.querySelector('.nav') || createNavElement();
  const ul = nav.querySelector('ul') || document.createElement('ul');
  
  navItems.forEach(item => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = item.href;
    a.textContent = item.text;
    li.appendChild(a);
    ul.appendChild(li);
  });
  
  if (!nav.querySelector('ul')) {
    nav.appendChild(ul);
  }
}

// Create nav element if it doesn't exist
function createNavElement() {
  const nav = document.createElement('div');
  nav.className = 'nav';
  document.querySelector('.container').appendChild(nav);
  return nav;
}

// Initialize application modules
function initializeModules() {
  console.log('Initializing modules...');
  
  // Add module initialization logic here
  // Example: Authentication, Monitoring, etc.
}

// Utility: Make API calls
async function apiCall(endpoint, options = {}) {
  const defaultOptions = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  };
  
  const finalOptions = { ...defaultOptions, ...options };
  
  try {
    const response = await fetch(`/api${endpoint}`, finalOptions);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(`API call failed: ${endpoint}`, error);
    throw error;
  }
}

// Utility: Format timestamps
function formatTime(timestamp) {
  return new Date(timestamp).toLocaleString();
}

// Utility: Show notifications
function showNotification(message, type = 'info') {
  console.log(`[${type.toUpperCase()}] ${message}`);
  // Can be extended with UI notifications
}
