// theme.js - forced Background1.gif background
(function() {
  const themes = {
    bw: {
      '--bg': '#0a0a0a', '--bg2': '#111111', '--bg3': '#1a1a1a',
      '--surf': '#202020', '--surf2': '#2a2a2a', '--bdr': '#2c2c2c', '--bdr2': '#3a3a3a',
      '--t1': '#ffffff', '--t2': 'rgba(255,255,255,0.7)', '--t3': 'rgba(255,255,255,0.35)',
      '--subtle': 'rgba(255,255,255,0.06)', '--accent': '#7c3aed', '--accent-glow': 'rgba(124,58,237,0.4)',
      '--body-bg': '#0a0a0a',
      '--body-bg-image': 'url("Background1.gif")'
    },
    darkgreen: {
      '--bg': '#051a0a', '--bg2': '#0a2410', '--bg3': '#0f3018',
      '--surf': '#143820', '--surf2': '#1a4428', '--bdr': '#1a5530', '--bdr2': '#22663a',
      '--t1': '#e6ffe6', '--t2': 'rgba(180,255,180,0.7)', '--t3': 'rgba(120,220,120,0.4)',
      '--subtle': 'rgba(100,255,100,0.08)', '--accent': '#10b981', '--accent-glow': 'rgba(16,185,129,0.5)',
      '--body-bg': '#051a0a',
      '--body-bg-image': 'url("Background1.gif")'
    },
    darkred: {
      '--bg': '#1a0505', '--bg2': '#250a0a', '--bg3': '#301010',
      '--surf': '#381818', '--surf2': '#442020', '--bdr': '#1a5530', '--bdr2': '#663333',
      '--t1': '#ffe6e6', '--t2': 'rgba(255,180,180,0.7)', '--t3': 'rgba(255,120,120,0.4)',
      '--subtle': 'rgba(255,80,80,0.08)', '--accent': '#ef4444', '--accent-glow': 'rgba(239,68,68,0.5)',
      '--body-bg': '#1a0505',
      '--body-bg-image': 'url("Background1.gif")'
    },
    darkblue: {
      '--bg': '#0a0f1a', '--bg2': '#0f1625', '--bg3': '#141e30',
      '--surf': '#1a2538', '--surf2': '#202e42', '--bdr': '#2a3a55', '--bdr2': '#334466',
      '--t1': '#e6f0ff', '--t2': 'rgba(180,210,255,0.7)', '--t3': 'rgba(100,150,255,0.4)',
      '--subtle': 'rgba(50,100,255,0.08)', '--accent': '#3b82f6', '--accent-glow': 'rgba(59,130,246,0.5)',
      '--body-bg': '#0a0f1a',
      '--body-bg-image': 'url("Background1.gif")'
    }
  };

  function applyTheme(themeName) {
    const theme = themes[themeName];
    if (!theme) return;
    const root = document.documentElement;
    for (const [prop, value] of Object.entries(theme)) {
      root.style.setProperty(prop, value);
    }
    // Force the GIF background (cover, centered, fixed)
    document.body.style.backgroundImage = 'url("Background1.gif")';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundAttachment = 'fixed';
    localStorage.setItem('sv3_theme', themeName);
    const iframes = document.querySelectorAll('iframe');
    for (let iframe of iframes) {
      try { iframe.contentWindow.postMessage({ type: 'themeChange', theme: themeName }, '*'); } catch(e) {}
    }
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: themeName }));
  }

  function getCurrentTheme() { return localStorage.getItem('sv3_theme') || 'bw'; }

  function initTheme() {
    applyTheme(getCurrentTheme());
    window.addEventListener('storage', (e) => { if (e.key === 'sv3_theme') applyTheme(e.newValue); });
    window.addEventListener('message', (e) => { if (e.data && e.data.type === 'themeChange' && e.data.theme) applyTheme(e.data.theme); });
  }

  window.themeManager = { applyTheme, getCurrentTheme, initTheme, themes };
})();