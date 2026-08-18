document.addEventListener('DOMContentLoaded', () => {
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const htmlEl = document.documentElement;
  
  function updateToggleIcons() {
    const isLight = htmlEl.classList.contains('light-mode');
    themeToggles.forEach(toggle => {
      // Find the SVG paths or icons inside
      const sunIcon = toggle.querySelector('.icon-sun');
      const moonIcon = toggle.querySelector('.icon-moon');
      
      if (sunIcon && moonIcon) {
        if (isLight) {
          sunIcon.style.display = 'none';
          moonIcon.style.display = 'block'; // Show moon in light mode (to switch back to dark)
        } else {
          sunIcon.style.display = 'block';  // Show sun in dark mode (to switch to light)
          moonIcon.style.display = 'none';
        }
      }
    });
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (htmlEl.classList.contains('light-mode')) {
        htmlEl.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
      } else {
        htmlEl.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
      }
      
      updateToggleIcons();
    });
  });

  updateToggleIcons();
});
