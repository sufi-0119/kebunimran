(() => {
  const standalone = window.matchMedia('(display-mode: standalone)');
  let installEvent;
  let button;

  function clearInstall() {
    installEvent = null;
    button?.remove();
    button = null;
  }

  function showInstall() {
    const login = document.getElementById('btn-login');
    if (!login || !installEvent || standalone.matches || button) return;

    button = document.createElement('button');
    button.type = 'button';
    button.id = 'kebun-install';
    button.textContent = 'Instal aplikasi';
    button.style.cssText = 'display:block;width:100%;min-height:44px;margin-top:12px;' +
      'border:1px solid #aad0b7;border-radius:12px;background:#f0fdf4;color:#166534;' +
      'font:600 15px system-ui;cursor:pointer';
    button.addEventListener('click', async () => {
      const prompt = installEvent;
      clearInstall();
      if (!prompt || standalone.matches) return;
      try {
        await prompt.prompt();
      } catch {
        // Menu instalasi bawaan Chrome tetap tersedia jika dialog kedaluwarsa.
      }
    });
    login.insertAdjacentElement('afterend', button);
  }

  window.addEventListener('beforeinstallprompt', event => {
    if (standalone.matches || !document.getElementById('btn-login')) return;
    event.preventDefault();
    installEvent = event;
    showInstall();
  });
  window.addEventListener('appinstalled', clearInstall);
  standalone.addEventListener('change', () => {
    if (standalone.matches) clearInstall();
  });
})();
