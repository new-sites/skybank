(() => {
  'use strict';

  const signInUrl = 'https://script.google.com/macros/s/AKfycbyJUbZUT5nSF2AYHAO7vYjIhpMmdbxDAjSC1Q_kR9r7DlwcHdhYj0WZWAF5gM_asiZyZg/exec';
  const signedInKey = 'sky_bank_sheet_session';
  const signedOutNoticeKey = 'meridian_signed_out_notice';

  function getSession() {
    try {
      const current = JSON.parse(window.sessionStorage.getItem(signedInKey));
      return current?.expiresAt > Date.now() ? current : null;
    } catch {
      return null;
    }
  }

  function isSignedIn() {
    return Boolean(getSession());
  }

  async function request(data, keepalive = false) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(signInUrl, {
        method: 'POST',
        credentials: 'omit',
        body: JSON.stringify(data),
        signal: controller.signal,
        keepalive
      });
      if (!response.ok) throw new Error('Sky Bank sign-in service is unavailable.');
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function signIn(username, password) {
    const result = await request({ action: 'signIn', username, password });
    if (!result.ok) return result;
    if (!result.token || !result.profile?.username || !result.profile.name?.trim()) {
      throw new Error('Missing sign-in data.');
    }

    window.sessionStorage.setItem(signedInKey, JSON.stringify({
      token: result.token,
      profile: result.profile,
      expiresAt: Date.now() + 60 * 60 * 1000
    }));
    window.sessionStorage.removeItem(signedOutNoticeKey);
    return result;
  }

  async function requestForSession(data) {
    const current = getSession();
    if (!current) return { ok: false, error: 'session_expired' };
    return request({ ...data, token: current.token });
  }

  function verifyPasscode(passcode, purpose, operation) {
    return requestForSession({ action: 'verifyPasscode', passcode, purpose, operation });
  }

  function getTransactions(legacyBalances) {
    return requestForSession({ action: 'transactions', legacyBalances });
  }

  function getTransferAvailability() {
    return requestForSession({ action: 'transferAvailability' });
  }

  function postTransaction(entry, grant) {
    return requestForSession({ action: 'postTransaction', entry, grant });
  }

  function signOut() {
    const current = getSession();
    try {
      window.sessionStorage.removeItem(signedInKey);
      window.sessionStorage.setItem(signedOutNoticeKey, '1');
    } catch {
      // The sign-in page can still open if browser storage is unavailable.
    }
    if (current) void request({ action: 'signOut', token: current.token }, true).catch(() => {});
  }

  function consumeSignedOutNotice() {
    try {
      if (window.sessionStorage.getItem(signedOutNoticeKey) !== '1') {
        return false;
      }

      window.sessionStorage.removeItem(signedOutNoticeKey);
      return true;
    } catch {
      return false;
    }
  }

  window.meridianSession = Object.freeze({
    isSignedIn,
    signIn,
    signOut,
    getProfile: () => getSession()?.profile ?? null,
    verifyPasscode,
    getTransactions,
    getTransferAvailability,
    postTransaction,
    consumeSignedOutNotice
  });
})();
