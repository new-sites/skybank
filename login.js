(() => {
  'use strict';

  const session = window.meridianSession;
  const loader = window.meridianLoader;
  if (session.isSignedIn()) {
    window.location.replace('dashboard.html');
    return;
  }

  const form = document.getElementById('signInForm');
  const username = document.getElementById('signInUsername');
  const password = document.getElementById('signInPassword');
  const button = document.getElementById('signInButton');
  const status = document.getElementById('signInStatus');
  const error = document.getElementById('signInError');
  const signedOut = session.consumeSignedOutNotice();
  let noticeTimer;

  function clearStatus() {
    clearTimeout(noticeTimer);
    status.textContent = '';
    status.classList.remove('is-dismissing');
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    clearStatus();
    error.textContent = '';
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');

    try {
      const result = await session.signIn(username.value, password.value);
      password.value = '';
      if (result.ok) {
        loader.navigate('dashboard.html', 'Signing in…');
        return;
      }

      if (result.error === 'invalid_credentials') {
        error.textContent = 'Username or password is incorrect.';
      } else if (result.error === 'try_again_later') {
        error.textContent = 'Too many attempts. Try again in a few minutes.';
      } else {
        error.textContent = 'Sign-in is unavailable right now. Please try again.';
      }
    } catch {
      password.value = '';
      error.textContent = 'Could not connect to Sky Bank. Please try again.';
    }

    button.removeAttribute('aria-busy');
    button.disabled = false;
    password.focus();
  });

  loader.reveal(signedOut ? 140 : 600, () => {
    button.disabled = false;
    if (!signedOut) return;
    status.textContent = 'You have been logged out.';
    noticeTimer = setTimeout(() => {
      status.classList.add('is-dismissing');
      noticeTimer = setTimeout(clearStatus, 250);
    }, 4200);
  });
})();
