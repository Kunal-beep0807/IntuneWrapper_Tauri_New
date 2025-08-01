document.addEventListener('DOMContentLoaded', () => {
  const { appWindow } = window.__TAURI__.window;

  const themeToggle = document.getElementById('themeToggle');
  const minimizeBtn = document.querySelector('.window-controls .window-btn:nth-child(1)');
  const closeBtn = document.querySelector('.window-controls .window-btn:nth-child(2)');

  themeToggle.addEventListener('click', async () => {
    // Assuming you have a theme toggle function in your Rust backend
    // await window.__TAURI__.invoke('toggle_theme');
    document.body.classList.toggle('dark-mode');
  });

  minimizeBtn.addEventListener('click', () => {
    appWindow.minimize();
  });

  closeBtn.addEventListener('click', () => {
    appWindow.close();
  });
});
