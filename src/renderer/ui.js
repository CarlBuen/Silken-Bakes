(() => {
  'use strict';

  const DATE_OPTIONS = { dateStyle: 'medium', timeStyle: 'short' };

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
      element.className = className;
    }
    if (text !== undefined) {
      element.textContent = text;
    }
    return element;
  }

  function createIcon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    svg.classList.add('icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', `#icon-${name}`);
    svg.append(use);
    return svg;
  }

  function formatDate(value) {
    if (!value) {
      return '—';
    }
    const date = new Date(`${value.replace(' ', 'T')}Z`);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return new Intl.DateTimeFormat('en-PH', DATE_OPTIONS).format(date);
  }

  function formatMoney(cents) {
    if (cents === null || cents === undefined) {
      return '—';
    }
    const value = BigInt(cents);
    const absolute = value < 0n ? -value : value;
    const whole = absolute / 100n;
    const fraction = (absolute % 100n).toString().padStart(2, '0');
    const formattedWhole = new Intl.NumberFormat('en-PH', {
      maximumFractionDigits: 0
    }).format(whole);
    return `${value < 0n ? '−' : ''}₱${formattedWhole}.${fraction}`;
  }

  function formatUnitCost(scaled, decimals = 4) {
    const scaledValue = BigInt(scaled);
    const divisor = BigInt(10 ** decimals);
    const whole = scaledValue / divisor;
    const fraction = String(scaledValue % divisor)
      .padStart(decimals, '0')
      .replace(/0+$/, '');
    return fraction ? `${whole}.${fraction}` : String(whole);
  }

  function formatScaledInteger(value, scale, decimalPlaces) {
    const scaledValue = BigInt(value);
    const divisor = BigInt(scale);
    const whole = scaledValue / divisor;
    const fraction = String(scaledValue % divisor)
      .padStart(decimalPlaces, '0')
      .replace(/0+$/, '');
    return fraction ? `${whole}.${fraction}` : String(whole);
  }

  function createStatusPill(status) {
    const active = status === 'active';
    return createElement(
      'span',
      `status-pill ${active ? 'status-pill-active' : 'status-pill-archived'}`,
      active ? 'Active' : 'Archived'
    );
  }

  function createActionButton(action, label, icon, id) {
    const button = createElement('button', 'table-action');
    button.type = 'button';
    button.dataset.action = action;
    button.dataset.id = String(id);
    button.title = label;
    button.setAttribute('aria-label', label);
    button.append(createIcon(icon));
    return button;
  }

  function createSummaryCard(label, value, caption) {
    const card = createElement('article', 'summary-card');
    const summaryValue = createElement('strong', 'summary-value', String(value));
    card.append(
      createElement('span', 'summary-label', label),
      summaryValue,
      createElement('span', 'summary-caption', caption)
    );
    summaryValue.dataset.summaryValue = label;
    return card;
  }

  function showMessage(messageElement, text) {
    messageElement.textContent = text;
    messageElement.hidden = !text;
  }

  function setFormError(errorElement, text) {
    errorElement.textContent = text;
    errorElement.hidden = !text;
  }

  function openDialog(dialog) {
    dialog.showModal();
  }

  function closeDialog(dialog) {
    dialog.close();
  }

  window.silkenUI = Object.freeze({
    createElement,
    createIcon,
    formatDate,
    formatMoney,
    formatUnitCost,
    formatScaledInteger,
    createStatusPill,
    createActionButton,
    createSummaryCard,
    showMessage,
    setFormError,
    openDialog,
    closeDialog
  });
})();
