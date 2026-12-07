(() => {
  'use strict';

  const overlay = document.getElementById('loadingOverlay');
  const message = document.getElementById('loadingMessage');
  const pageContent = document.querySelectorAll('[data-loader-content]');
  const fadeDuration = 250;
  const navigationDelay = 550;
  let navigating = false;

  function lockPage(locked) {
    pageContent.forEach(element => { element.inert = locked; });
  }

  function reveal(delay, onReady) {
    setTimeout(() => {
      if (navigating) return;
      overlay.classList.add('hide');
      setTimeout(() => {
        if (navigating) return;
        lockPage(false);
        onReady?.();
      }, fadeDuration);
    }, delay);
  }

  function navigate(destination, label, onStart) {
    if (navigating) return;
    navigating = true;
    lockPage(true);
    overlay.classList.remove('hide');
    message.textContent = label;
    onStart?.();
    setTimeout(() => window.location.replace(destination), navigationDelay);
  }

  lockPage(true);
  window.meridianLoader = Object.freeze({ reveal, navigate });
})();
