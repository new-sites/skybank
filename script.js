
(() => {
  'use strict';

  const session = window.meridianSession;
  const signedInProfile = session?.getProfile();
  if (!signedInProfile){
    location.replace('index.html');
    return;
  }
  window.addEventListener('pageshow', () => {
    if (!session.isSignedIn()) location.replace('index.html');
  });
  const loader = window.meridianLoader;

  const ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/><rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/><rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/><rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="2"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 7a2 2 0 012-2h13a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="currentColor" stroke-width="2"/><path d="M16 12h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    savings: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 13c0-3.6 3.2-6 7.5-6H14l3.5-2v3.5l2 1.5H22v5h-2.5L18 17l-1 3h-2.5v-2h-4v2H8l-1.5-3A5.2 5.2 0 0 1 4 13Zm0 0H3a2 2 0 0 1-2-2m9-1h3m4 2h.01" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" stroke-width="2"/><path d="M2 10h20" stroke="currentColor" stroke-width="2"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    droplet: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3C10 6.5 6 10 6 14.5a6 6 0 0012 0C18 10 14 6.5 12 3z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 9a15 15 0 0118 0M6 12.5a10 10 0 0112 0M9 16a5 5 0 016 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="19" r="1" fill="currentColor"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3c1 4-2 6-2 9a3 3 0 003 3c2 0 3-2 3-4a6 6 0 013 5 6 6 0 01-6.5 6A7.5 7.5 0 015 14c0-4 3-7 7-11z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    coins: '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="9" cy="7" rx="6" ry="3" stroke="currentColor" stroke-width="2"/><path d="M3 7v5c0 1.7 2.7 3 6 3a9 9 0 006-1.6M3 12v4c0 1.7 2.7 3 6 3 1 0 2-.1 2.8-.4" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="16.5" r="4.5" stroke="currentColor" stroke-width="2"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 20V10M12 20V4M20 20v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/><path d="M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1 1.55V21a2 2 0 01-4 0v-.09A1.7 1.7 0 009 19.4a1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.7 1.7 0 004.6 15a1.7 1.7 0 00-1.55-1H3a2 2 0 010-4h.09A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.34-1.87l-.06-.06a2 2 0 112.83-2.83l.06.06A1.7 1.7 0 009 4.6a1.7 1.7 0 001-1.55V3a2 2 0 014 0v.09a1.7 1.7 0 001 1.55 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06A1.7 1.7 0 0019.4 9c.14.32.44.55 1.55.55H21a2 2 0 010 4h-.09a1.7 1.7 0 00-1.51 1z" stroke="currentColor" stroke-width="1.4"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.3 1.8-2.5 3.5M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v13M6 11l6 6 6-6M4 20h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21V8M6 13l6-6 6 6M4 3h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 9V3h12v6M6 18H4a1 1 0 01-1-1v-5a1 1 0 011-1h16a1 1 0 011 1v5a1 1 0 01-1 1h-2M6 14h12v7H6z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  };
  function paintIcons(scope = document){
    scope.querySelectorAll('i[data-ic]').forEach(el => {
      const key = el.getAttribute('data-ic');
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
  }

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(value){
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value).replace(/[&<>"']/g, character => entities[character]);
  }

  const usdFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const transactionDateFormatter = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  function fmtMoney(n){ return usdFormatter.format(n); }
  function transactionDate(transaction){
    const date = new Date(transaction.dateKey ? transaction.dateKey + 'T12:00:00' : transaction.date);
    return Number.isNaN(date.getTime()) ? 'Invalid Date' : transactionDateFormatter.format(date);
  }
  function transactionDay(transaction){
    return transaction.dateKey || transaction.date.slice(0, 10);
  }
  const stateKey = `sky_bank_state:${signedInProfile.username}`;
  function save(){
    try { localStorage.setItem(stateKey, JSON.stringify(state)); }
    catch { /* The ledger is still available in Sheets. */ }
  }
  function load(){
    try {
      const raw = localStorage.getItem(stateKey);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function defaultState(){
    return {
      accounts: null,
      ledgerInitialized: false,
      cards: [
        { id: 'debit1', type: 'debit', number: '4291 88** **** 3345', expiry: '09/29', frozen: false },
        { id: 'credit1', type: 'credit', number: '5312 71** **** 9082', expiry: '03/28', limit: 250000, available: 168400, frozen: false }
      ],
      transactions: [],
      notifications: [
        { id: 'n1', type: 'credit', icon: 'wallet', title: 'Salary Credited', body: '$92,000 credited to your Savings account.', time: '2h ago', unread: true },
        { id: 'n2', type: 'alert', icon: 'bolt', title: 'Electricity Bill Due', body: 'Your electricity bill of $1,840 is due in 3 days.', time: '5h ago', unread: true },
        { id: 'n3', type: 'credit', icon: 'coins', title: 'Cashback Received', body: '$150 cashback credited from Sky Bank Rewards.', time: '1d ago', unread: true },
        { id: 'n5', type: 'info', icon: 'card', title: 'Credit Card Payment Reminder', body: 'Your credit card bill is due on the 5th of next month.', time: '3d ago', unread: false }
      ],
      settings: { darkMode: true }
    };
  }

  function makeCustomerId(fullName){
    const year = 2000 + Math.floor(Math.random() * (new Date().getFullYear() - 1999));
    const number = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
    return `${initials(fullName)}-${year}-${number}`;
  }

  const defaults = defaultState();
  const saved = load() || {};
  const state = {
    ...defaults,
    customerId: saved.customerId || makeCustomerId(signedInProfile.name),
    avatarName: saved.avatarName || '',
    accounts: saved.accounts ?? null,
    ledgerInitialized: saved.ledgerInitialized === true,
    transactions: saved.ledgerInitialized ? saved.transactions ?? [] : [],
    cards: saved.cards ?? defaults.cards,
    notifications: saved.notifications ?? defaults.notifications,
    settings: { darkMode: saved.settings?.darkMode ?? defaults.settings.darkMode }
  };
  const legacyBalances = !state.ledgerInitialized && Number.isFinite(saved.accounts?.savings) &&
    Number.isFinite(saved.accounts?.current)
    ? { savings: saved.accounts.savings, current: saved.accounts.current }
    : undefined;
  let ledgerReady = false;
  let ledgerRequest = null;
  let postingMoney = false;
  const retrySubmissions = new Map();
  if (!saved.customerId) save();

  // Update seeded notifications saved by older versions.
  state.notifications = state.notifications.filter(notification => notification.id !== 'n4');
  state.notifications.forEach(notification => {
    const seed = defaults.notifications.find(item => item.id === notification.id);
    if (!seed) return;
    notification.icon = seed.icon;
    notification.body = notification.body.replaceAll('₹', '$');
  });

  function applyTheme(){
    document.documentElement.setAttribute('data-theme', state.settings.darkMode ? 'dark' : 'light');
    $('#themeIconSun').style.display = state.settings.darkMode ? 'none' : 'block';
    $('#themeIconMoon').style.display = state.settings.darkMode ? 'block' : 'none';
    $('#settingsDarkToggle').checked = state.settings.darkMode;
  }
  $('#themeToggle').addEventListener('click', () => {
    state.settings.darkMode = !state.settings.darkMode;
    applyTheme(); save();
  });
  $('#settingsDarkToggle').addEventListener('change', e => {
    state.settings.darkMode = e.target.checked; applyTheme(); save();
  });

  const TITLES = {
    dashboard: 'Dashboard', accounts: 'My Accounts', transactions: 'Transactions', cards: 'Cards',
    payments: 'Payments', transfer: 'Transfer Money', analytics: 'Analytics', notifications: 'Notifications',
    settings: 'Settings', help: 'Help & Support'
  };
  function goToSection(name){
    if (!TITLES[name]) return;
    $$('.page-section').forEach(s => s.classList.remove('active'));
    const target = $(`#section-${name}`);
    if (target) target.classList.add('active');
    $$('.nav-link[data-section]').forEach(l => l.classList.toggle('active', l.dataset.section === name));
    $('#pageTitle').textContent = TITLES[name];
    closeNotifPanel();
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'analytics') renderAnalyticsCharts();
    if (['dashboard', 'accounts', 'transactions', 'analytics'].includes(name)) void refreshLedger();
  }
  $$('[data-section]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault(); goToSection(el.dataset.section);
  }));
  $$('[data-section-link]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault(); goToSection(el.dataset.sectionLink);
  }));
  window.addEventListener('hashchange', () => {
    const name = location.hash.replace('#','');
    if (TITLES[name]) goToSection(name);
  });

  $('#collapseBtn').addEventListener('click', () => $('#sidebar').classList.toggle('collapsed'));
  const mobileNavToggle = $('#mobileNavToggle');
  mobileNavToggle.addEventListener('click', () => {
    closeNotifPanel();
    $('#sidebar').classList.add('mobile-open'); $('#sidebarScrim').classList.add('show');
    mobileNavToggle.setAttribute('aria-expanded', 'true');
  });
  function closeMobileSidebar(){
    $('#sidebar').classList.remove('mobile-open'); $('#sidebarScrim').classList.remove('show');
    mobileNavToggle.setAttribute('aria-expanded', 'false');
  }
  $('#sidebarScrim').addEventListener('click', closeMobileSidebar);
  $('#logoutBtn').addEventListener('click', e => {
    e.preventDefault();
    loader.navigate('index.html', 'Signing out…', session.signOut);
  });

  const mobileHeader = window.matchMedia('(max-width: 860px)');
  const mobileDateFormat = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short', day: '2-digit', month: 'short'
  });
  const mobileTimeFormat = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true
  });
  function tickClock(){
    const now = new Date();
    const clock = $('#pageDateTime');
    if (mobileHeader.matches){
      const { weekday, day, month } = Object.fromEntries(
        mobileDateFormat.formatToParts(now).map(({ type, value }) => [type, value])
      );
      clock.textContent = `${weekday}, ${day} ${month}. ${mobileTimeFormat.format(now)}`;
      return;
    }
    clock.textContent = now.toLocaleString('en-IN', {
      weekday: 'short', year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }
  tickClock(); setInterval(tickClock, 1000);

  function showToast(title, body, type = 'success'){
    const el = document.createElement('div');
    el.className = `toast ${type === 'success' ? '' : type}`;
    el.innerHTML = `<strong>${escapeHtml(title)}</strong><p>${escapeHtml(body)}</p>`;
    $('#toastContainer').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(30px)'; setTimeout(() => el.remove(), 300); }, 4200);
  }

  function showLedgerStatus(message){
    for (const id of ['dashboardLedgerStatus', 'txLedgerStatus']){
      const element = $('#' + id);
      element.textContent = message;
      element.hidden = !message;
    }
  }

  function renderAccountStatus(status){
    const indicator = $('#accountStatusValue');
    indicator.textContent = status === 'blocked' ? 'Blocked' : status === 'unblocked' ? 'Unblocked' : '—';
    indicator.classList.toggle('failed', status === 'blocked');
    indicator.classList.toggle('success', status === 'unblocked');
  }

  function applyLedger(ledger){
    const accounts = ledger?.accounts;
    if (!Number.isFinite(accounts?.savings) || !Number.isFinite(accounts?.current) ||
        !Array.isArray(ledger.transactions)){
      throw new Error('Invalid transaction ledger.');
    }
    state.accounts = accounts;
    state.transactions = ledger.transactions;
    state.ledgerInitialized = true;
    ledgerReady = true;
    renderAccountStatus(ledger.accountStatus);
    save();
  }

  function showExpiredSession(){
    closeModals();
    loader.navigate('index.html', 'Session expired', session.signOut);
  }

  function refreshLedger(){
    if (ledgerRequest) return ledgerRequest;
    if (postingMoney) return Promise.resolve(ledgerReady);
    const button = $('#txRefreshBtn');
    button.disabled = true;
    showLedgerStatus('Syncing transactions…');
    ledgerRequest = (async () => {
      try {
        const result = await session.getTransactions(state.ledgerInitialized ? undefined : legacyBalances);
        if (result.error === 'session_expired'){
          showExpiredSession();
          return false;
        }
        if (!result.ok) throw new Error('Could not load transactions.');
        applyLedger(result.ledger);
        showLedgerStatus('');
        renderLedger();
        return true;
      } catch {
        ledgerReady = false;
        showLedgerStatus(state.ledgerInitialized
          ? 'Could not sync. Showing your last saved balances and transactions.'
          : 'Could not load balances and transactions. Try refreshing.');
        renderFullTransactions();
        return false;
      } finally {
        button.disabled = false;
        ledgerRequest = null;
      }
    })();
    return ledgerRequest;
  }

  function checkLedger(){
    if (ledgerReady) return true;
    void refreshLedger();
    showToast('Balance unavailable', 'Wait for your balance to sync, then try again.', 'info');
    return false;
  }

  function totalBalance(){ return state.accounts ? state.accounts.savings + state.accounts.current : null; }

  function animateCounter(el, target){
    const duration = 900; const start = performance.now(); const from = 0;
    function step(now){
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = from + (target - from) * eased;
      el.textContent = fmtMoney(val);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderSummaryCards(){
    const cards = [
      { type: 'total', title: 'Total Balance', amount: totalBalance(), icon: 'wallet' },
      { type: 'savings', title: 'Savings Account', amount: state.accounts?.savings, icon: 'savings' },
      { type: 'current', title: 'Current Account', amount: state.accounts?.current, icon: 'card' },
    ];
    $('#summaryGrid').innerHTML = cards.map((c, i) => `
      <div class="summary-card summary-card-${c.type}">
        <div class="summary-card-top">
          <div class="summary-icon" aria-hidden="true"><i data-ic="${c.icon}"></i></div>
          <span class="summary-title">${c.title}</span>
        </div>
        <div class="summary-amount" id="counter-${i}">${state.ledgerInitialized ? fmtMoney(c.amount) : '—'}</div>
        ${state.ledgerInitialized ? summaryTrend(c.type, c.amount) : ''}
      </div>
    `).join('');
    paintIcons($('#summaryGrid'));
    if (state.ledgerInitialized) cards.forEach((c, i) => animateCounter($(`#counter-${i}`), c.amount));
  }

  function cardHTML(c){
    const type = c.type === 'debit' ? 'debit' : 'credit';
    const limit = type === 'credit' ? `
      <div><span class="bank-card-meta-label">AVAILABLE LIMIT</span><span>${fmtMoney(c.available)} / ${fmtMoney(c.limit)}</span></div>` : '';
    return `
      <div class="bank-card-wrap">
        <div class="bank-card ${type} ${c.frozen ? 'frozen' : ''}" data-card="${escapeHtml(c.id)}">
          <div class="bank-card-top"><span>SKY BANK</span><span>${type.toUpperCase()}</span></div>
          <div class="bank-card-chip"></div>
          <div class="bank-card-number">${escapeHtml(c.number)}</div>
          <div class="bank-card-bottom">
            <div class="bank-card-details">
              <div><span class="bank-card-meta-label">CARD HOLDER</span><span class="bank-card-holder">${escapeHtml(signedInProfile.name)}</span></div>
              ${limit}
            </div>
            <div class="bank-card-expiry"><span class="bank-card-meta-label">EXPIRES</span><span>${escapeHtml(c.expiry)}</span></div>
          </div>
        </div>
        <div class="bank-card-actions">
          <button class="btn-ghost" data-freeze="${escapeHtml(c.id)}">${c.frozen ? 'Unfreeze Card' : 'Freeze Card'}</button>
        </div>
      </div>`;
  }
  function renderCards(){
    const html = state.cards.map(cardHTML).join('');
    $('#bankCardsRow').innerHTML = html;
    $('#bankCardsRowFull').innerHTML = html;
    paintIcons();
    $$('[data-freeze]').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.freeze;
      const card = state.cards.find(c => c.id === id);
      card.frozen = !card.frozen;
      save(); renderCards();
      showToast(card.frozen ? 'Card frozen' : 'Card unfrozen', `Your ${card.type} card ending ${card.number.slice(-4)} is now ${card.frozen ? 'frozen' : 'active'}.`, card.frozen ? 'info' : 'success');
    }));
  }

  const overlay = $('#modalOverlay');
  const appShell = $('.app-shell');
  const passcodeForm = $('#passcodeForm');
  const passcodeDigits = $$('.passcode-digits input', passcodeForm);
  const passcodeStatus = $('#passcodeStatus');
  const passcodeSubmit = $('#passcodeSubmit');
  const passwordForm = $('#passwordForm');
  const passwordError = $('#passwordError');
  const moneyOperations = { depositModal: 'deposit', withdrawModal: 'withdrawal', billPayModal: 'bill' };
  let modalTrigger = null;
  let pendingAction = null;
  let authorizedMoneyModal = null;

  function openModal(id, trigger = document.activeElement){
    const modal = $('#' + id);
    if (!modal) return;
    modalTrigger ??= trigger;
    $$('.modal').forEach(m => m.classList.remove('show'));
    modal.classList.add('show');
    overlay.classList.add('show');
    appShell.inert = true;
    (modal.querySelector('form input:not([readonly]), form select') || modal.querySelector('[data-close]')).focus();
  }

  function closeModals(){
    if (postingMoney) return;
    resetPasscode();
    passwordForm.reset();
    passwordError.textContent = '';
    authorizedMoneyModal = null;
    $$('.modal').forEach(m => m.classList.remove('show'));
    overlay.classList.remove('show');
    appShell.inert = false;
    if (modalTrigger?.isConnected) modalTrigger.focus();
    modalTrigger = null;
  }

  overlay.addEventListener('click', closeModals);
  $$('[data-close]').forEach(btn => btn.addEventListener('click', closeModals));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

  function showPasscodeStatus(message, invalid = false){
    passcodeStatus.textContent = message;
    passcodeStatus.classList.toggle('error', invalid);
  }

  function resetPasscode(){
    pendingAction = null;
    passcodeForm.reset();
    passcodeForm.classList.remove('is-checking');
    passcodeDigits.forEach(input => { input.disabled = false; });
    passcodeSubmit.disabled = false;
    showPasscodeStatus('');
  }

  function requestPasscode(action, trigger, purpose = 'quickActions', operation){
    resetPasscode();
    authorizedMoneyModal = null;
    pendingAction = { action, purpose, operation };
    openModal('passcodeModal', trigger);
  }

  function showTransferDenied(trigger){
    renderAccountStatus('blocked');
    openModal('transferDeniedModal', trigger);
  }

  passcodeDigits.forEach((input, index) => {
    input.addEventListener('focus', () => input.select());
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, 1);
      showPasscodeStatus('');
      if (input.value) passcodeDigits[index + 1]?.focus();
    });
    input.addEventListener('keydown', e => {
      const previous = passcodeDigits[index - 1];
      if (e.key !== 'Backspace' || input.value || !previous) return;
      e.preventDefault();
      previous.value = '';
      previous.focus();
      showPasscodeStatus('');
    });
    input.addEventListener('paste', e => {
      e.preventDefault();
      const digits = e.clipboardData.getData('text').trim();
      const start = index + digits.length <= passcodeDigits.length ? index : 0;
      if (!/^\d{1,4}$/.test(digits)){
        showPasscodeStatus('Enter up to four digits.', true);
        return;
      }
      passcodeDigits.slice(start).forEach((field, offset) => {
        field.value = digits[offset] || '';
      });
      showPasscodeStatus('');
      passcodeDigits[Math.min(start + digits.length, passcodeDigits.length - 1)].focus();
    });
  });

  passcodeForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!pendingAction || passcodeSubmit.disabled) return;
    const digits = passcodeDigits.map(input => input.value);
    if (!/^\d{1,4}$/.test(digits.join('')) || !digits[0] ||
        digits.some((digit, index) => digit && index > 0 && !digits[index - 1])){
      showPasscodeStatus('Enter your passcode starting in the first box.', true);
      passcodeDigits[0].focus();
      return;
    }

    const challenge = pendingAction;
    passcodeForm.classList.add('is-checking');
    passcodeDigits.forEach(input => { input.disabled = true; });
    passcodeSubmit.disabled = true;
    showPasscodeStatus('Verifying passcode…');

    let result;
    try {
      result = await session.verifyPasscode(digits.join(''), challenge.purpose, challenge.operation);
    } catch {
      result = { ok: false, error: 'unavailable' };
    }
    if (pendingAction !== challenge) return;

    resetPasscode();
    if (result.ok && (!challenge.operation || result.grant)){
      challenge.action(result.grant);
      return;
    }
    if (result.error === 'session_expired'){
      showExpiredSession();
      return;
    }
    if (challenge.operation === 'transfer' && result.error === 'account_blocked'){
      showTransferDenied();
      return;
    }

    pendingAction = challenge;
    const messages = {
      incorrect_passcode: 'Incorrect passcode. Try again.',
      try_again_later: 'Too many attempts. Try again in a few minutes.'
    };
    showPasscodeStatus(messages[result.error] || 'Could not verify the passcode. Please try again.', true);
    passcodeDigits[0].focus();
  });

  function requestMoneyModal(id, trigger, biller = ''){
    if (!checkLedger()) return;
    if (id === 'billPayModal'){
      $('#billPayForm').reset();
      $('#billPayBiller').value = biller;
    }
    authorizeMoneyModal(id, trigger);
  }

  function authorizeMoneyModal(id, trigger){
    requestPasscode(grant => {
      authorizedMoneyModal = { id, grant };
      openModal(id);
    }, trigger, 'quickActions', moneyOperations[id]);
  }

  $$('[data-money-modal]').forEach(button => button.addEventListener('click', () => {
    requestMoneyModal(button.dataset.moneyModal, button);
  }));

  $('#depositForm').addEventListener('submit', e => {
    e.preventDefault();
    if (authorizedMoneyModal?.id !== 'depositModal') return;
    const amount = Number($('#depositAmount').value);
    const remarks = $('#depositRemarks').value.trim() || 'Deposit';
    if (!Number.isFinite(amount) || amount <= 0) return;
    const notification = {
      type: 'credit', icon: 'download', title: 'Deposit successful',
      body: `${fmtMoney(amount)} added to your Savings account.`
    };
    void submitMoney(e.currentTarget, { type: 'deposit', amount, description: remarks },
      authorizedMoneyModal.grant, notification);
  });

  $('#withdrawForm').addEventListener('submit', e => {
    e.preventDefault();
    if (authorizedMoneyModal?.id !== 'withdrawModal') return;
    const amount = Number($('#withdrawAmount').value);
    const remarks = $('#withdrawRemarks').value.trim() || 'Withdrawal';
    if (!Number.isFinite(amount) || amount <= 0) return;
    const notification = {
      type: 'debit', icon: 'upload', title: 'Withdrawal successful',
      body: `${fmtMoney(amount)} withdrawn from your Savings account.`
    };
    void submitMoney(e.currentTarget, { type: 'withdrawal', amount, description: remarks },
      authorizedMoneyModal.grant, notification);
  });

  $('#changePassBtn').addEventListener('click', e => openModal('passwordModal', e.currentTarget));
  passwordForm.addEventListener('submit', e => {
    e.preventDefault();
    const confirmation = $('#confirmPassword');
    if ($('#newPassword').value !== confirmation.value){
      passwordError.textContent = 'The new passwords must match.';
      confirmation.focus();
      return;
    }
    passwordForm.reset();
    passwordError.textContent = '';
    requestPasscode(() => {
      closeModals();
      showToast('Request confirmed', 'Your password change request has been confirmed.');
    }, $('#changePassBtn'));
  });

  function transactionId(){
    if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const id = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
    return [id.slice(0, 8), id.slice(8, 12), id.slice(12, 16), id.slice(16, 20), id.slice(20)].join('-');
  }

  async function submitMoney(form, entry, grant, notification){
    if (postingMoney) return;
    const key = JSON.stringify(entry);
    const id = retrySubmissions.get(key) || transactionId();
    retrySubmissions.set(key, id);
    const authorization = authorizedMoneyModal;
    const isTransfer = entry.type === 'transfer';
    const button = isTransfer ? passcodeSubmit : form.querySelector('button[type="submit"]');
    const oldLabel = button.textContent;
    postingMoney = true;
    button.disabled = true;
    button.textContent = 'Saving…';
    form.setAttribute('aria-busy', 'true');
    if (isTransfer){
      button.classList.add('is-transfer-busy');
      passcodeDigits.forEach(input => { input.disabled = true; });
      showPasscodeStatus('Saving your transfer…');
    }

    let result;
    try {
      if (ledgerRequest) await ledgerRequest;
      result = await session.postTransaction({ ...entry, id }, grant);
      if (result.ok){
        if (!result.transaction?.id || !result.transaction.date) throw new Error('Missing posted transaction.');
        applyLedger(result.ledger);
      }
    } catch {
      result = { ok: false, error: 'unavailable' };
    } finally {
      postingMoney = false;
      button.disabled = false;
      button.textContent = oldLabel;
      if (isTransfer) button.classList.remove('is-transfer-busy');
      form.removeAttribute('aria-busy');
    }

    if (result.ok){
      retrySubmissions.delete(key);
      const { id: postedId, date } = result.transaction;
      const noticeId = `N-${postedId}`;
      if (!state.notifications.some(item => item.id === noticeId)){
        state.notifications.unshift({ ...notification, id: noticeId, date, unread: true });
        save();
      }
      showLedgerStatus('');
      closeModals();
      form.reset();
      renderLedger();
      renderNotifications();
      showToast(notification.title, notification.body);
      if (isTransfer) goToSection('transactions');
      return;
    }
    if (result.error === 'session_expired'){
      showExpiredSession();
      return;
    }
    if (isTransfer && result.error === 'account_blocked'){
      retrySubmissions.delete(key);
      resetPasscode();
      showTransferDenied();
      return;
    }
    if (result.error === 'authorization_required'){
      if (isTransfer){
        requestPasscode(newGrant => void submitMoney(form, entry, newGrant, notification),
          modalTrigger, 'transfer', 'transfer');
      } else {
        authorizeMoneyModal(authorization.id, modalTrigger);
      }
      showPasscodeStatus('Confirm your passcode again to save this transaction.', true);
      return;
    }
    if (isTransfer) closeModals();
    if (result.error === 'insufficient_funds'){
      retrySubmissions.delete(key);
      if (isTransfer){
        $('#err-tfAmount').textContent = 'Amount exceeds available balance.';
        $('#tfAmount').focus();
      } else {
        showToast('Insufficient balance', 'Check the available balance in your Savings account.', 'error');
      }
      void refreshLedger();
      return;
    }
    if (result.error === 'invalid_request'){
      retrySubmissions.delete(key);
      showToast('Check transaction details', 'Review the amount and details, then try again.', 'error');
      return;
    }
    showToast('Transaction not confirmed', 'Retry with the same details to check whether it was saved.', 'error');
  }

  function statusPill(status){
    const key = String(status).toLowerCase();
    const styles = { success: 'Success', pending: 'Pending', failed: 'Failed' };
    const safeKey = Object.hasOwn(styles, key) ? key : 'pending';
    return `<span class="status-pill ${safeKey}">${styles[safeKey]}</span>`;
  }

  function renderRecentTransactions(){
    const rows = state.transactions.slice(0, 6).map(t => `
      <tr>
        <td>${transactionDate(t)}</td>
        <td>${escapeHtml(t.description)}</td>
        <td>${escapeHtml(t.category)}</td>
        <td class="num ${t.credit ? 'amt-credit' : 'amt-debit'}">${t.credit ? '+' : '-'}${fmtMoney(t.credit || t.debit)}</td>
        <td>${statusPill(t.status)}</td>
      </tr>`).join('');
    $('#recentTxTable tbody').innerHTML = rows;
  }

  function getFilteredTransactions(){
    const q = $('#txSearch').value.trim().toLowerCase();
    const type = $('#txTypeFilter').value;
    const sort = $('#txSort').value;
    let list = state.transactions.filter(t => {
      const matchType = type === 'all' || (type === 'credit' ? t.credit > 0 : t.debit > 0);
      if (!q || !matchType) return matchType;
      const day = transactionDay(t);
      const [year, month, dayOfMonth] = day.split('-');
      const searchFields = [t.description, t.category, t.id, day, `${month}/${dayOfMonth}/${year}`];
      return searchFields.some(value => value.toLowerCase().includes(q)) || transactionDate(t).toLowerCase().includes(q);
    });
    list.sort((a, b) => {
      if (sort === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sort === 'date-asc') return new Date(a.date) - new Date(b.date);
      const amtA = a.credit || a.debit, amtB = b.credit || b.debit;
      if (sort === 'amount-desc') return amtB - amtA;
      if (sort === 'amount-asc') return amtA - amtB;
      return 0;
    });
    return list;
  }

  function renderFullTransactions(){
    const list = getFilteredTransactions();
    $('#txEmptyMsg').style.display = !state.ledgerInitialized || list.length ? 'none' : 'block';
    $('#fullTxTable tbody').innerHTML = list.map(t => `
      <tr>
        <td>${transactionDate(t)}</td>
        <td>${escapeHtml(t.description)}</td>
        <td class="num">${escapeHtml(t.id)}</td>
        <td>${escapeHtml(t.category)}</td>
        <td class="num amt-credit">${t.credit ? fmtMoney(t.credit) : '—'}</td>
        <td class="num amt-debit">${t.debit ? fmtMoney(t.debit) : '—'}</td>
        <td class="num">${fmtMoney(t.balance)}</td>
        <td>${statusPill(t.status)}</td>
      </tr>`).join('');
  }
  ['txSearch','txTypeFilter','txSort'].forEach(id => {
    $('#' + id).addEventListener('input', renderFullTransactions);
    $('#' + id).addEventListener('change', renderFullTransactions);
  });
  $('#txRefreshBtn').addEventListener('click', () => void refreshLedger());
  window.addEventListener('focus', () => void refreshLedger());

  $('#txExportBtn').addEventListener('click', () => exportCSV(getFilteredTransactions(), 'sky_transactions.csv'));
  $('#reportPrintBtn').addEventListener('click', () => window.print());
  $('#reportCsvBtn').addEventListener('click', () => exportCSV(state.transactions, 'sky_statement.csv'));

  function exportCSV(rows, filename){
    const header = ['Date','Description','Transaction ID','Category','Credit','Debit','Balance','Status'];
    const csvRows = [header.join(',')];
    rows.forEach(t => {
      csvRows.push([
        csvText(transactionDate(t)), csvText(t.description), csvText(t.id), csvText(t.category),
        t.credit || 0, t.debit || 0, t.balance, csvText(t.status)
      ].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
    showToast('Export ready', `${filename} has been downloaded.`);
  }

  function csvText(value){
    const text = String(value);
    const cell = /^[\s]*[=+@-]|^[\t\r\n]/.test(text) ? "'" + text : text;
    return '"' + cell.replaceAll('"', '""') + '"';
  }

  function renderAccounts(){
    const money = value => state.ledgerInitialized ? fmtMoney(value) : '—';
    $('#accountsGrid').innerHTML = `
      <div class="account-tile"><h4>Savings Account</h4><div class="acc-num">•••• •••• 4471</div><div class="acc-bal">${money(state.accounts?.savings)}</div></div>
      <div class="account-tile"><h4>Current Account</h4><div class="acc-num">•••• •••• 8820</div><div class="acc-bal">${money(state.accounts?.current)}</div></div>
      <div class="account-tile"><h4>Total Balance</h4><div class="acc-num">Combined across accounts</div><div class="acc-bal">${money(totalBalance())}</div></div>
    `;
  }
  function initials(name){
    const words = name.trim().split(/\s+/u);
    const first = Array.from(words[0])[0] || '';
    const last = words.length > 1 ? Array.from(words.at(-1))[0] || '' : '';
    return (first + last).toUpperCase();
  }

  function renderProfile(){
    const p = signedInProfile;
    const displayName = state.avatarName || p.name.trim().split(/\s+/u)[0];
    $('#profileFields').innerHTML = `
      <div><strong>Full Name</strong>${escapeHtml(p.name)}</div>
      <div><strong>Customer ID</strong>${escapeHtml(state.customerId)}</div>
      <div><strong>Email</strong>${escapeHtml(p.email)}</div>
      <div><strong>Phone</strong>${escapeHtml(p.phone)}</div>
      <div style="grid-column:1/-1"><strong>Address</strong>${escapeHtml(p.address)}</div>
    `;
    $('#userNameTop').textContent = displayName;
    $('#userAvatar').textContent = initials(displayName);
    $('#profileAvatarLg').textContent = initials(p.name);
    $('#editName').value = displayName;
  }

  let avatarNoticeTimer;
  $('#editProfileForm').addEventListener('submit', e => {
    e.preventDefault();
    state.avatarName = $('#editName').value.trim();
    save();
    renderProfile();
    $('#profileFormMsg').textContent = 'Saved ✓';
    clearTimeout(avatarNoticeTimer);
    avatarNoticeTimer = setTimeout(() => $('#profileFormMsg').textContent = '', 2200);
  });

  const BILLERS = [
    { name: 'Electricity Bill', icon: 'bolt' },
    { name: 'Water Bill', icon: 'droplet' },
    { name: 'Internet Bill', icon: 'wifi' },
    { name: 'Gas Bill', icon: 'flame' },
    { name: 'Credit Card Bill', icon: 'card' }
  ];
  $('#billPayBiller').innerHTML = '<option value="">Select a biller</option>' + BILLERS.map(biller =>
    `<option value="${biller.name}">${biller.name}</option>`).join('');

  function renderPayments(){
    $('#paymentsGrid').innerHTML = BILLERS.map(b => `
      <button class="payment-card" data-bill="${b.name}">
        <div class="payment-icon" aria-hidden="true"><i data-ic="${b.icon}"></i></div>
        <h4>${b.name}</h4><p>Pay instantly, get an e-receipt.</p>
      </button>`).join('');
    paintIcons($('#paymentsGrid'));
    $$('[data-bill]', $('#paymentsGrid')).forEach(btn => btn.addEventListener('click', () => {
      requestMoneyModal('billPayModal', btn, btn.dataset.bill);
    }));
  }
  $('#billPayForm').addEventListener('submit', e => {
    e.preventDefault();
    if (authorizedMoneyModal?.id !== 'billPayModal') return;
    const biller = BILLERS.find(option => option.name === $('#billPayBiller').value);
    const amount = Number($('#billPayAmount').value);
    if (!biller || !Number.isFinite(amount) || amount <= 0) return;
    const notification = {
      type: 'payment', icon: biller.icon, title: 'Payment successful',
      body: `${fmtMoney(amount)} paid towards ${biller.name}.`
    };
    void submitMoney(e.currentTarget, { type: 'bill', amount, biller: biller.name },
      authorizedMoneyModal.grant, notification);
  });

  $('#transferForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const button = form.querySelector('button[type="submit"]');
    if (postingMoney || button.disabled) return;

    const label = button.textContent;
    button.disabled = true;
    button.classList.add('is-transfer-busy');
    button.textContent = 'Transferring…';
    form.setAttribute('aria-busy', 'true');
    let availability;
    try {
      availability = await session.getTransferAvailability();
    } catch {
      availability = { ok: false, error: 'unavailable' };
    } finally {
      button.disabled = false;
      button.classList.remove('is-transfer-busy');
      button.textContent = label;
      form.removeAttribute('aria-busy');
    }

    if (availability.error === 'session_expired'){
      showExpiredSession();
      return;
    }
    if (!$('#section-transfer').classList.contains('active')) return;
    if (availability.accountStatus === 'blocked'){
      showTransferDenied(button);
      return;
    }
    if (!availability.ok || availability.accountStatus !== 'unblocked'){
      showToast('Could not check your account', 'Please try again in a moment.', 'error');
      return;
    }
    renderAccountStatus('unblocked');
    if (!checkLedger()) return;
    const name = $('#tfName').value.trim();
    const account = $('#tfAccount').value.trim();
    const routingNumber = $('#tfRoutingNumber').value;
    const amount = Number($('#tfAmount').value);
    const remarks = $('#tfRemarks').value.trim();
    let valid = true;
    const setErr = (id, msg) => { $('#err-' + id).textContent = msg; if (msg) valid = false; };
    setErr('tfName', name.length < 2 ? 'Enter the recipient\'s full name.' : '');
    setErr('tfAccount', !/^\d{9,18}$/.test(account) ? 'Enter a valid 9–18 digit account number.' : '');
    setErr('tfAmount', (!Number.isFinite(amount) || amount <= 0) ? 'Enter a valid amount.' : '');
    if (!valid || !form.reportValidity()) return;

    const entry = {
      type: 'transfer', amount, description: remarks, recipientName: name,
      recipientAccount: account, routingNumber
    };
    const notification = {
      type: 'info', icon: 'send', title: 'Transfer successful',
      body: `${fmtMoney(amount)} sent to ${name}.`
    };
    requestPasscode(grant => void submitMoney(form, entry, grant, notification),
      button, 'transfer', 'transfer');
  });

  function unreadCount(){ return state.notifications.filter(n => n.unread).length; }
  function notifIconType(type){
    return {
      credit: 'type-credit', debit: 'type-debit', alert: 'type-alert', payment: 'type-alert',
      warn: 'type-debit', info: 'type-info'
    }[type] || 'type-info';
  }
  function renderNotifications(){
    const count = unreadCount();
    $('#bellBadge').textContent = count;
    $('#bellBadge').style.display = count ? 'flex' : 'none';
    $('#navNotifBadge').textContent = count;
    $('#navNotifBadge').style.display = count ? 'inline-block' : 'none';
    const itemHTML = notice => {
      const icon = Object.hasOwn(ICONS, notice.icon) ? notice.icon : 'bell';
      const time = notice.date
        ? new Date(notice.date).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
        : notice.time;
      return `
      <div class="notif-item ${notice.unread ? 'unread' : ''}" data-notif="${escapeHtml(notice.id)}">
        <div class="notif-icon ${notifIconType(notice.type)}" aria-hidden="true"><i data-ic="${icon}"></i></div>
        <div class="notif-body"><strong>${escapeHtml(notice.title)}</strong><p>${escapeHtml(notice.body)}</p><span class="notif-time">${escapeHtml(time)}</span></div>
      </div>`;
    };
    $('#notifList').innerHTML = state.notifications.map(itemHTML).join('');
    $('#notifListPage').innerHTML = state.notifications.map(itemHTML).join('');
    paintIcons($('#notifList')); paintIcons($('#notifListPage'));
    $$('[data-notif]').forEach(el => el.addEventListener('click', () => {
      const n = state.notifications.find(x => x.id === el.dataset.notif);
      n.unread = false; save(); renderNotifications();
    }));
  }
  function markAllRead(){ state.notifications.forEach(n => n.unread = false); save(); renderNotifications(); }
  $('#markAllRead').addEventListener('click', markAllRead);
  $('#markAllReadPage').addEventListener('click', markAllRead);

  function closeNotifPanel(){ $('#notifPanel').classList.remove('show'); }
  $('#notifBellBtn').addEventListener('click', e => {
    e.stopPropagation(); $('#notifPanel').classList.toggle('show');
  });
  document.addEventListener('click', e => {
    if (!$('#notifPanel').contains(e.target) && e.target !== $('#notifBellBtn')) closeNotifPanel();
  });

  let chartInstances = {};
  function destroyChart(key){ if (chartInstances[key]){ chartInstances[key].destroy(); delete chartInstances[key]; } }

  function chartColors(){
    const dark = state.settings.darkMode;
    return {
      grid: dark ? 'rgba(255,255,255,0.06)' : 'rgba(10,20,40,0.08)',
      text: dark ? '#8B93A7' : '#5B6478',
      mint: '#3ECF8E', amber: '#F2A93B', blue: '#4CA3F5', red: '#F2545B'
    };
  }

  function renderDashboardCharts(){
    if (typeof Chart !== 'function') return;
    const c = chartColors();
    const monthly = monthlyLedger();
    destroyChart('balanceGrowth');
    const ctx1 = $('#balanceGrowthChart');
    if (ctx1){
      chartInstances['balanceGrowth'] = new Chart(ctx1, {
        type: 'line',
        data: {
          labels: monthly.map(month => month.label),
          datasets: [{
            label: 'Balance', data: monthly.map(month => month.balance),
            borderColor: c.mint, backgroundColor: 'rgba(62,207,142,0.12)', fill: true, tension: 0.35, pointRadius: 3
          }]
        },
        options: baseChartOptions(c)
      });
    }
    destroyChart('spendingDonut');
    const ctx2 = $('#spendingDonutChart');
    if (ctx2){
      const { labels, data } = spendingByCategory();
      chartInstances['spendingDonut'] = new Chart(ctx2, {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: [c.mint, c.amber, c.blue, c.red, '#9b8cf2', '#f28cd0'], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: c.text, boxWidth: 10, font: { size: 11 } } } } }
      });
    }
  }
  function renderAnalyticsCharts(){
    const monthly = monthlyLedger();
    if (typeof Chart !== 'function'){
      renderReports(monthly);
      return;
    }
    const c = chartColors();
    destroyChart('incomeBar');
    const i1 = $('#incomeBarChart');
    if (i1) chartInstances['incomeBar'] = new Chart(i1, {
      type: 'bar', data: { labels: monthly.map(month => month.label), datasets: [{ label: 'Income', data: monthly.map(month => month.income), backgroundColor: c.mint, borderRadius: 6 }] },
      options: baseChartOptions(c)
    });
    destroyChart('expenseBar');
    const i2 = $('#expenseBarChart');
    if (i2) chartInstances['expenseBar'] = new Chart(i2, {
      type: 'bar', data: { labels: monthly.map(month => month.label), datasets: [{ label: 'Expenses', data: monthly.map(month => month.expense), backgroundColor: c.red, borderRadius: 6 }] },
      options: baseChartOptions(c)
    });
    destroyChart('spendingDonut2');
    const i3 = $('#spendingDonutChart2');
    if (i3){
      const { labels, data } = spendingByCategory();
      chartInstances['spendingDonut2'] = new Chart(i3, {
        type: 'doughnut', data: { labels, datasets: [{ data, backgroundColor: [c.mint, c.amber, c.blue, c.red, '#9b8cf2', '#f28cd0'], borderWidth: 0 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: c.text, boxWidth: 10, font: { size: 11 } } } } }
      });
    }
    destroyChart('balanceGrowth2');
    const i4 = $('#balanceGrowthChart2');
    if (i4) chartInstances['balanceGrowth2'] = new Chart(i4, {
      type: 'line', data: { labels: monthly.map(month => month.label), datasets: [{ label: 'Balance', data: monthly.map(month => month.balance), borderColor: c.blue, backgroundColor: 'rgba(76,163,245,0.12)', fill: true, tension: 0.35, pointRadius: 3 }] },
      options: baseChartOptions(c)
    });
    renderReports(monthly);
  }
  function baseChartOptions(c){
    return {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } } },
        y: { grid: { color: c.grid }, ticks: { color: c.text, font: { size: 11 } } }
      }
    };
  }
  function isCashActivity(transaction){
    return !['opening balance', 'balance adjustment'].includes(transaction.category.toLowerCase());
  }

  function summaryTrend(account, balance){
    const monthKey = new Date().toISOString().slice(0, 7);
    const thisMonth = state.transactions.filter(t => t.status === 'success' &&
      transactionDay(t).startsWith(monthKey) && (account === 'total' || t.account.toLowerCase() === account));
    const latestChange = thisMonth.reduce((sum, t) => sum + t.credit - t.debit, 0);
    const priorBalance = balance - latestChange;
    if (priorBalance <= 0 || !thisMonth.length) return '';
    const up = latestChange >= 0;
    const percent = (100 * Math.abs(latestChange) / priorBalance).toFixed(1);
    return `<div class="summary-trend ${up ? 'up' : 'down'}">
      ${up ? '▲' : '▼'} ${percent}% <span class="trend-label">vs last month</span>
    </div>`;
  }

  function monthlyLedger(){
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, index) => {
      const month = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5 + index, 1));
      return {
        key: month.toISOString().slice(0, 7),
        label: month.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
        income: 0, expense: 0, change: 0, balance: null
      };
    });
    const records = new Map(months.map(month => [month.key, month]));
    for (const transaction of state.transactions){
      const period = records.get(transactionDay(transaction).slice(0, 7));
      if (!period || transaction.status !== 'success') continue;
      period.change += transaction.credit - transaction.debit;
      if (isCashActivity(transaction)){
        period.income += transaction.credit;
        period.expense += transaction.debit;
      }
    }

    if (state.ledgerInitialized){
      let closingBalance = totalBalance();
      for (const month of months.slice().reverse()){
        month.balance = Math.round(closingBalance * 100) / 100;
        closingBalance -= month.change;
      }
    }
    return months;
  }
  function spendingByCategory(){
    const monthKey = new Date().toISOString().slice(0, 7);
    const totals = new Map();
    state.transactions.forEach(t => {
      if (t.debit > 0 && t.status === 'success' && transactionDay(t).startsWith(monthKey) && isCashActivity(t)){
        totals.set(t.category, (totals.get(t.category) || 0) + t.debit);
      }
    });
    const sorted = [...totals].sort((a,b) => b[1]-a[1]).slice(0,6);
    return { labels: sorted.map(s => s[0]), data: sorted.map(s => s[1]) };
  }

  function renderReports(monthly){
    const income = monthly.reduce((sum, month) => sum + month.income, 0);
    const expense = monthly.reduce((sum, month) => sum + month.expense, 0);
    $('#reportsGrid').innerHTML = `
      <div class="report-tile"><h4>Monthly Statement</h4><div class="report-value">${state.transactions.length} entries</div></div>
      <div class="report-tile"><h4>Income Summary (6mo)</h4><div class="report-value">${fmtMoney(income)}</div></div>
      <div class="report-tile"><h4>Expense Summary (6mo)</h4><div class="report-value">${fmtMoney(expense)}</div></div>
      <div class="report-tile"><h4>Net Savings (6mo)</h4><div class="report-value">${fmtMoney(income - expense)}</div></div>
    `;
  }

  const searchInput = $('#globalSearch');
  const desktopSearchPlaceholder = searchInput.placeholder;
  function updateSearchPlaceholder(){
    searchInput.placeholder = mobileHeader.matches ? 'Search transactions…' : desktopSearchPlaceholder;
  }
  updateSearchPlaceholder();
  mobileHeader.addEventListener?.('change', updateSearchPlaceholder);
  const suggestBox = $('#searchSuggestions');
  const SEARCHABLE_SECTIONS = Object.entries(TITLES).map(([key, label]) => ({ key, label }));
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q){ suggestBox.classList.remove('show'); return; }
    const sectionMatches = SEARCHABLE_SECTIONS.filter(s => s.label.toLowerCase().includes(q)).map(s => ({ label: s.label, type: 'Section', action: () => goToSection(s.key) }));
    const txMatches = state.transactions.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)).slice(0,5)
      .map(t => ({ label: `${t.description} — ${fmtMoney(t.credit || t.debit)}`, type: 'Transaction', action: () => { goToSection('transactions'); $('#txSearch').value = t.description; renderFullTransactions(); } }));
    const results = [...sectionMatches, ...txMatches].slice(0,8);
    suggestBox.innerHTML = results.length
      ? results.map((r,i) => `<div class="sugg-item" data-idx="${i}"><span>${escapeHtml(r.label)}</span><span style="color:var(--text-faint)">${r.type}</span></div>`).join('')
      : `<div class="sugg-empty">No matches for "${escapeHtml(searchInput.value)}"</div>`;
    suggestBox.classList.add('show');
    $$('.sugg-item', suggestBox).forEach((el, i) => el.addEventListener('click', () => { results[i].action(); suggestBox.classList.remove('show'); searchInput.value = ''; }));
  });
  document.addEventListener('click', e => { if (!$('.topbar-search').contains(e.target)) suggestBox.classList.remove('show'); });

  const backToTop = $('#backToTop');
  $('.content').addEventListener('scroll', () => {});
  window.addEventListener('scroll', () => backToTop.classList.toggle('show', window.scrollY > 400));
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  function renderLedger(){
    renderSummaryCards();
    renderRecentTransactions();
    renderFullTransactions();
    renderAccounts();
    renderDashboardCharts();
    if ($('#section-analytics').classList.contains('active')) renderAnalyticsCharts();
  }

  function renderAll(){
    renderLedger();
    renderCards();
    renderProfile();
    renderPayments();
    renderNotifications();
    paintIcons();
  }

  applyTheme();
  renderAll();
  if (location.hash) goToSection(location.hash.slice(1));
  void refreshLedger();
  loader.reveal(240);

})();
