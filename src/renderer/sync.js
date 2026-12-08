function createSyncField(labelText, name, type, autocomplete = 'off') {
  const wrapper = document.createElement('label');
  wrapper.className = 'sync-field';
  const label = document.createElement('span');
  label.textContent = labelText;
  const input = document.createElement('input');
  input.name = name;
  input.type = type;
  input.autocomplete = autocomplete;
  input.required = true;
  wrapper.append(label, input);
  return { wrapper, input };
}

function createSyncPage() {
  let refreshTimer = null;
  let busy = false;

  function mount(container) {
    const page = document.createElement('div');
    page.className = 'sync-page';

    const header = document.createElement('section');
    header.className = 'page-heading';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = 'PRIVATE, OPTIONAL CLOUD SYNC';
    const title = document.createElement('h1');
    title.textContent = 'Use your records across devices';
    const description = document.createElement('p');
    description.className = 'page-description';
    description.textContent =
      'Each device keeps its own SQLite copy and works offline. When sync is enabled, changes sync securely through your Supabase account.';
    header.append(eyebrow, title, description);
    page.append(header);

    const guidePanel = document.createElement('section');
    guidePanel.className = 'sync-panel sync-guide';
    const guideTitle = document.createElement('h2');
    guideTitle.textContent = 'First-time setup';
    const guideSteps = document.createElement('ol');
    [
      'Create your Supabase project and private owner account.',
      'In Supabase SQL Editor, run the supplied supabase/migrations/001_sync_records.sql file once.',
      'On your main device, enter the project URL and publishable key, sign in, enable sync, then review and confirm Sync now.',
      'On another device, use the same project and owner account. Start with an empty local database; reconcile any existing records first to avoid duplicates.'
    ].forEach((text) => {
      const step = document.createElement('li');
      step.textContent = text;
      guideSteps.append(step);
    });
    const guideNote = document.createElement('p');
    guideNote.textContent =
      'Pick the correct project and owner account before enabling sync: this device stays linked to them. Never enter a service-role key.';
    guidePanel.append(guideTitle, guideSteps, guideNote);
    page.append(guidePanel);

    const statusPanel = document.createElement('section');
    statusPanel.className = 'sync-status-panel';
    statusPanel.setAttribute('aria-labelledby', 'sync-status-title');
    const statusTitle = document.createElement('h2');
    statusTitle.id = 'sync-status-title';
    statusTitle.textContent = 'Sync status';
    const statusMessage = document.createElement('p');
    statusMessage.setAttribute('role', 'status');
    const statusCounts = document.createElement('p');
    statusCounts.className = 'sync-status-counts';
    statusPanel.append(statusTitle, statusMessage, statusCounts);
    page.append(statusPanel);

    const setupGrid = document.createElement('div');
    setupGrid.className = 'sync-setup-grid';

    const projectPanel = document.createElement('section');
    projectPanel.className = 'sync-panel';
    const projectTitle = document.createElement('h2');
    projectTitle.textContent = 'Connect your private project';
    const projectDescription = document.createElement('p');
    projectDescription.textContent =
      'Enter the project URL and publishable key from your Supabase project. Never use a service-role key here.';
    const projectForm = document.createElement('form');
    projectForm.className = 'sync-form';
    const projectUrl = createSyncField('Supabase project URL', 'projectUrl', 'url');
    projectUrl.input.placeholder = 'https://your-project.supabase.co';
    const publishableKey = createSyncField('Publishable key', 'publishableKey', 'password');
    publishableKey.input.autocomplete = 'new-password';
    const saveProject = document.createElement('button');
    saveProject.type = 'submit';
    saveProject.className = 'button button-primary';
    saveProject.textContent = 'Save project settings';
    projectForm.append(projectUrl.wrapper, publishableKey.wrapper, saveProject);
    projectPanel.append(projectTitle, projectDescription, projectForm);
    setupGrid.append(projectPanel);

    const accountPanel = document.createElement('section');
    accountPanel.className = 'sync-panel';
    const accountTitle = document.createElement('h2');
    accountTitle.textContent = 'Sign in to your owner account';
    const accountDescription = document.createElement('p');
    accountDescription.textContent =
      'Create your private account with Supabase first. Your password is sent directly to Supabase over HTTPS and is not saved by this app.';
    const accountForm = document.createElement('form');
    accountForm.className = 'sync-form';
    const email = createSyncField('Account email', 'email', 'email', 'username');
    const password = createSyncField('Account password', 'password', 'password', 'current-password');
    const signIn = document.createElement('button');
    signIn.type = 'submit';
    signIn.className = 'button button-secondary';
    signIn.textContent = 'Sign in';
    accountForm.append(email.wrapper, password.wrapper, signIn);
    accountPanel.append(accountTitle, accountDescription, accountForm);
    setupGrid.append(accountPanel);
    page.append(setupGrid);

    const controlsPanel = document.createElement('section');
    controlsPanel.className = 'sync-panel sync-controls';
    const controlsTitle = document.createElement('h2');
    controlsTitle.textContent = 'Sync controls';
    const controlsDescription = document.createElement('p');
    controlsDescription.textContent =
      'Enabling sync only prepares the local queue. Your existing records are not sent until you choose Sync now and confirm the first transfer.';
    const controls = document.createElement('div');
    controls.className = 'sync-actions';
    const enable = document.createElement('button');
    enable.type = 'button';
    enable.className = 'button button-primary';
    enable.textContent = 'Enable sync';
    const syncNow = document.createElement('button');
    syncNow.type = 'button';
    syncNow.className = 'button button-secondary';
    syncNow.textContent = 'Sync now';
    const disable = document.createElement('button');
    disable.type = 'button';
    disable.className = 'button button-quiet';
    disable.textContent = 'Pause sync';
    const signOut = document.createElement('button');
    signOut.type = 'button';
    signOut.className = 'button button-quiet';
    signOut.textContent = 'Sign out';
    controls.append(enable, syncNow, disable, signOut);
    controlsPanel.append(controlsTitle, controlsDescription, controls);
    page.append(controlsPanel);

    const message = document.createElement('p');
    message.className = 'sync-message';
    message.setAttribute('role', 'alert');
    page.append(message);

    const conflictsPanel = document.createElement('section');
    conflictsPanel.className = 'sync-panel sync-conflicts';
    const conflictsTitle = document.createElement('h2');
    conflictsTitle.textContent = 'Changes needing your review';
    const conflictsDescription = document.createElement('p');
    conflictsDescription.textContent =
      'If the same record changed on two devices while offline, choose which version to keep. The other version is retained in local conflict history.';
    const conflictList = document.createElement('div');
    conflictList.className = 'sync-conflict-list';
    conflictsPanel.append(conflictsTitle, conflictsDescription, conflictList);
    page.append(conflictsPanel);
    container.append(page);

    function setMessage(text, isError = false) {
      message.textContent = text;
      message.classList.toggle('is-error', isError);
    }

    function setBusyState() {
      page.querySelectorAll('button').forEach((button) => {
        button.disabled = busy;
      });
    }

    async function runAction(action, successMessage) {
      if (busy) {
        return;
      }
      busy = true;
      setBusyState();
      setMessage('');
      try {
        await action();
        if (successMessage) {
          setMessage(successMessage);
        }
        await refreshStatus();
      } catch (error) {
        setMessage(error.message || 'The sync action failed.', true);
      } finally {
        busy = false;
        setBusyState();
        await refreshStatus();
      }
    }

    function renderConflicts(conflicts) {
      conflictList.replaceChildren();
      if (conflicts.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'sync-empty';
        empty.textContent = 'No conflicting edits.';
        conflictList.append(empty);
        return;
      }

      conflicts.forEach((conflict) => {
        const card = document.createElement('article');
        card.className = 'sync-conflict-card';
        const heading = document.createElement('h3');
        heading.textContent = conflict.entityType.replaceAll('_', ' ');
        const comparison = document.createElement('p');
        comparison.textContent =
          `This device: ${conflict.localSummary} · Cloud: ${conflict.remoteSummary}`;
        const actions = document.createElement('div');
        actions.className = 'sync-actions';
        const keepLocal = document.createElement('button');
        keepLocal.type = 'button';
        keepLocal.className = 'button button-secondary';
        keepLocal.textContent = conflict.localDeleted
          ? 'Keep this device’s deletion'
          : 'Keep this device’s version';
        const useRemote = document.createElement('button');
        useRemote.type = 'button';
        useRemote.className = 'button button-quiet';
        useRemote.textContent = conflict.remoteDeleted
          ? 'Accept cloud deletion'
          : 'Use cloud version';
        keepLocal.addEventListener('click', () => {
          const confirmed = window.confirm(
            'Keep this device’s version? The cloud version will be saved in local conflict history.'
          );
          if (confirmed) {
            runAction(
              () => window.businessManager.resolveSyncConflict({
                entityType: conflict.entityType,
                syncId: conflict.syncId,
                choice: 'local'
              }),
              'Conflict resolved. The selected version will sync on the next sync.'
            );
          }
        });
        useRemote.addEventListener('click', () => {
          const confirmed = window.confirm(
            'Use the cloud version? This device’s version will be saved in local conflict history.'
          );
          if (confirmed) {
            runAction(
              () => window.businessManager.resolveSyncConflict({
                entityType: conflict.entityType,
                syncId: conflict.syncId,
                choice: 'remote'
              }),
              'Conflict resolved using the cloud version.'
            );
          }
        });
        actions.append(keepLocal, useRemote);
        card.append(heading, comparison, actions);
        conflictList.append(card);
      });
    }

    async function refreshStatus() {
      try {
        const [status, conflicts] = await Promise.all([
          window.businessManager.getSyncStatus(),
          window.businessManager.listSyncConflicts()
        ]);
        if (!projectUrl.input.value) {
          projectUrl.input.value = status.projectUrl || '';
        }
        if (!publishableKey.input.value) {
          publishableKey.input.value = status.publishableKey || '';
        }
        if (!status.configured) {
          statusMessage.textContent = 'Not connected. All records remain local on this device.';
        } else if (status.lastError) {
          statusMessage.textContent = `Sync needs attention: ${status.lastError}`;
        } else if (!status.signedIn) {
          statusMessage.textContent = 'Project configured; sign in to continue.';
        } else if (!status.enabled) {
          statusMessage.textContent = 'Signed in. Sync is paused.';
        } else if (!status.initialSyncComplete) {
          statusMessage.textContent = 'Sync is enabled; the first transfer is waiting for your confirmation.';
        } else {
          statusMessage.textContent = 'Private sync is active. This device remains usable offline.';
        }
        const lastSynced = status.lastSyncedAt
          ? `Last record sync: ${status.lastSyncedAt}`
          : 'No records synced yet.';
        statusCounts.textContent =
          `${status.pendingCount} pending · ${status.conflictCount} need review · ${lastSynced}`;
        renderConflicts(conflicts);

        enable.disabled = !status.configured || !status.signedIn || busy || status.enabled;
        syncNow.disabled = !status.configured || !status.signedIn || !status.enabled || busy;
        disable.disabled = !status.enabled || busy;
        signOut.disabled = !status.signedIn || busy;
      } catch (error) {
        statusMessage.textContent = `Unable to read sync status: ${error.message}`;
      }
    }

    projectForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runAction(
        () => window.businessManager.configureSync({
          projectUrl: projectUrl.input.value,
          publishableKey: publishableKey.input.value
        }),
        'Project settings saved on this device. No records have been sent.'
      );
    });

    accountForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runAction(async () => {
        const result = await window.businessManager.signInToSync({
          email: email.input.value,
          password: password.input.value
        });
        password.input.value = '';
        setMessage(`Signed in as ${result.email || 'your owner account'}.`);
      });
    });

    enable.addEventListener('click', () => {
      if (!window.confirm(
        'Enable private sync on this device? This only queues local changes; no records are sent until you press Sync now.'
      )) {
        return;
      }
      runAction(
        () => window.businessManager.enableSync(),
        'Sync enabled. Review the pending count, then choose Sync now to transfer records.'
      );
    });

    syncNow.addEventListener('click', () => {
      if (!window.confirm(
        'Sync this device with your configured Supabase account? Pending business records will be sent securely and cloud changes will be downloaded.'
      )) {
        return;
      }
      runAction(
        () => window.businessManager.syncNow(),
        'Sync completed.'
      );
    });

    disable.addEventListener('click', () => {
      if (!window.confirm('Pause sync on this device? Your local records will remain available.')) {
        return;
      }
      runAction(
        () => window.businessManager.disableSync(),
        'Sync paused. Local changes will not be sent while sync is paused.'
      );
    });

    signOut.addEventListener('click', () => {
      if (!window.confirm('Sign out of the private sync account on this device?')) {
        return;
      }
      runAction(
        () => window.businessManager.signOutOfSync(),
        'Signed out. Local records remain on this device.'
      );
    });

    refreshStatus();
    refreshTimer = setInterval(refreshStatus, 10_000);
    return () => {
      if (refreshTimer) {
        clearInterval(refreshTimer);
        refreshTimer = null;
      }
    };
  }

  return { mount };
}

window.syncPage = createSyncPage();
