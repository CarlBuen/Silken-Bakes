const navigationItems = [
  { label: 'Dashboard', icon: 'grid', group: 'overview' },
  { label: 'Ingredients', icon: 'carrot', group: 'operations' },
  { label: 'Products & Recipes', icon: 'cake', group: 'operations' },
  { label: 'Costing', icon: 'coins', group: 'operations' },
  { label: 'Orders', icon: 'clipboard', group: 'operations' },
  { label: 'Production', icon: 'calendar', group: 'operations' },
  { label: 'Inventory', icon: 'box', group: 'operations' },
  { label: 'Expenses & Finance', icon: 'wallet', group: 'business' },
  { label: 'Reports', icon: 'chart', group: 'business' },
  { label: 'Settings', icon: 'settings', group: 'settings' }
];

const navigation = document.querySelector('#primary-navigation');
const pageContent = document.querySelector('#page-content');
const currentPageLabel = document.querySelector('#current-page');
const databaseStatus = document.querySelector('#database-status');
let unmountCurrentPage = null;

function desktopBridgeAvailable() {
  return Boolean(
    window.businessManager &&
    typeof window.businessManager.getStartupStatus === 'function'
  );
}

function showDesktopBridgeUnavailable() {
  databaseStatus.textContent = 'App runtime unavailable';
  databaseStatus.closest('.topbar-status').classList.add('is-error');

  const notice = document.createElement('section');
  notice.className = 'module-placeholder';
  const heading = document.createElement('h2');
  heading.textContent = 'Open Silken Bakes from its app server';
  const description = document.createElement('p');
  description.textContent =
    'The local database and offline features need the app runtime. From the project folder, run npm run start:pwa, or host the built app over HTTPS. Do not open the HTML file directly or use a static file preview.';
  notice.append(heading, description);
  pageContent.replaceChildren(notice);
}

function createNavigation() {
  let currentGroup = '';

  navigationItems.forEach((item) => {
    if (item.group !== currentGroup) {
      currentGroup = item.group;
      if (currentGroup !== 'overview') {
        const groupLabel = document.createElement('span');
        groupLabel.className = 'navigation-group-label';
        groupLabel.textContent = {
          operations: 'OPERATIONS',
          business: 'BUSINESS',
          settings: 'PREFERENCES'
        }[currentGroup];
        navigation.append(groupLabel);
      }
    }

    const link = document.createElement('a');
    link.className = 'navigation-link';
    link.href = '#';
    link.dataset.page = item.label;
    link.setAttribute('aria-current', item.label === 'Dashboard' ? 'page' : 'false');
    link.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#icon-${item.icon}"></use></svg><span></span>`;
    link.querySelector('span').textContent = item.label;

    if (item.label === 'Dashboard') {
      link.classList.add('is-active');
    }

    link.addEventListener('click', (event) => {
      event.preventDefault();
      showPage(item.label);
    });

    navigation.append(link);
  });

  document.querySelector('.brand').addEventListener('click', (event) => {
    event.preventDefault();
    showPage('Dashboard');
  });
}

function showPage(pageName) {
  if (unmountCurrentPage) {
    unmountCurrentPage();
    unmountCurrentPage = null;
  }
  const isDashboard = pageName === 'Dashboard';
  currentPageLabel.textContent = pageName;
  pageContent.replaceChildren();

  document.querySelectorAll('.navigation-link').forEach((link) => {
    const isActive = link.dataset.page === pageName;
    link.classList.toggle('is-active', isActive);
    link.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  if (!desktopBridgeAvailable()) {
    showDesktopBridgeUnavailable();
    return;
  }

  if (pageName === 'Ingredients') {
    window.ingredientPage.mount(pageContent);
    return;
  }

  if (pageName === 'Products & Recipes') {
    window.productPage.mount(pageContent);
    return;
  }

  if (pageName === 'Costing') {
    window.costingPage.mount(pageContent);
    return;
  }

  if (pageName === 'Orders') {
    window.orderPage.mount(pageContent);
    return;
  }

  if (pageName === 'Settings') {
    unmountCurrentPage = window.syncPage.mount(pageContent);
    return;
  }

  const pageHeader = document.createElement('section');
  pageHeader.className = 'page-heading';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = isDashboard ? 'YOUR BUSINESS AT A GLANCE' : 'WORKSPACE MODULE';

  const heading = document.createElement('h1');
  heading.textContent = isDashboard ? 'Good things are taking shape.' : pageName;

  const description = document.createElement('p');
  description.className = 'page-description';
  description.textContent = isDashboard
    ? 'A calm, clear home for the day-to-day of Silken Bakes.'
    : `${pageName} will be available as this workspace is built.`;

  pageHeader.append(eyebrow, heading, description);
  pageContent.append(pageHeader);

  if (isDashboard) {
    const welcomePanel = document.createElement('section');
    welcomePanel.className = 'welcome-panel';
    welcomePanel.setAttribute('aria-labelledby', 'welcome-title');
    welcomePanel.innerHTML = `
      <div class="welcome-copy">
        <span class="welcome-icon" aria-hidden="true">
          <svg class="icon"><use href="#icon-sparkle"></use></svg>
        </span>
        <div>
          <p class="eyebrow">A FRESH START</p>
          <h2 id="welcome-title">Your workspace is ready.</h2>
          <p>Review saved customer orders, upcoming pickups and deliveries, and payment status. Records are stored locally; private cross-device sync is optional.</p>
        </div>
      </div>
      <span class="local-badge"><span class="status-dot"></span> Local workspace</span>
    `;
    pageContent.append(welcomePanel);

    window.orderPage.renderDashboard(pageContent);
  } else {
    const placeholder = document.createElement('section');
    placeholder.className = 'module-placeholder';
    placeholder.innerHTML = `
      <span class="placeholder-icon" aria-hidden="true">
        <svg class="icon"><use href="#icon-sparkle"></use></svg>
      </span>
      <h2>This module is not set up yet</h2>
      <p>This navigation entry is a placeholder. No ${pageName.toLowerCase()} features are available in this phase.</p>
    `;
    pageContent.append(placeholder);
  }
}

async function showDatabaseStatus() {
  if (!desktopBridgeAvailable()) {
    showDesktopBridgeUnavailable();
    return;
  }
  try {
    const status = await window.businessManager.getStartupStatus();
    const isReady = status.database === 'ready';
    databaseStatus.textContent = status.persistenceError
      ? 'Local storage unavailable'
      : isReady
        ? 'Local database ready'
        : 'Local database unavailable';
    databaseStatus.closest('.topbar-status').classList.toggle(
      'is-error',
      !isReady || Boolean(status.persistenceError)
    );
  } catch (error) {
    databaseStatus.textContent = 'Local database unavailable';
    databaseStatus.closest('.topbar-status').classList.add('is-error');
    console.error('Unable to read local database status:', error);
  }
}

window.addEventListener('business-manager-storage-error', () => {
  databaseStatus.textContent = 'Local storage unavailable';
  databaseStatus.closest('.topbar-status').classList.add('is-error');
});

createNavigation();
showPage('Dashboard');
showDatabaseStatus();
