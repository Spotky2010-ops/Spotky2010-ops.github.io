const timeElement = document.getElementById('time');
const dateElement = document.getElementById('date');
const greetingElement = document.getElementById('greeting');

const THEME_STORAGE_KEY = 'window12-theme';
const ACCENT_STORAGE_KEY = 'window12-accent';
const WALLPAPER_STORAGE_KEY = 'window12-wallpaper';
const TRANSPARENCY_STORAGE_KEY = 'window12-transparency';
const TASKBAR_STORAGE_KEY = 'window12-taskbar';
const ACCESSIBILITY_STORAGE_KEY = 'window12-accessibility';
const FONT_STORAGE_KEY = 'window12-font';
const TEXT_SIZE_STORAGE_KEY = 'window12-text-size';
const WINDOW_SCALE_STORAGE_KEY = 'window12-window-scale';
const WINDOW_STYLE_STORAGE_KEY = 'window12-window-style';
const SYSTEM_SOUNDS_STORAGE_KEY = 'window12-system-sounds';
const SYSTEM_VOLUME_STORAGE_KEY = 'window12-system-volume';
const SOUND_PROFILE_STORAGE_KEY = 'window12-sound-profile';

const accentLabels = {
  blue: 'Blue Glow',
  violet: 'Violet Pulse',
  green: 'Green Refresh',
  rose: 'Rose Glow',
  amber: 'Amber Gold',
  aqua: 'Aqua Drift',
  coral: 'Coral Sunset',
  mint: 'Mint Pop',
  plum: 'Plum Night',
  gold: 'Gold Leaf'
};

const validThemes = ['dark', 'light', 'midnight'];
const validWallpapers = ['default', 'aurora', 'sunset'];
const validAccents = ['blue', 'violet', 'green', 'rose', 'amber', 'aqua', 'coral', 'mint', 'plum', 'gold'];
const validTextSizes = ['small', 'medium', 'large'];
const validWindowScales = ['100', '110', '125', '135'];
const validWindowStyles = ['glass', 'classic', 'minimal'];

function normalizeTabName(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, ' ')
    .replace(/[^a-z0-9 ]+/g, '');
}

function applyMotionProfile() {
  const reducedMotion = document.body.dataset.accessibility === 'reduced-motion';
  document.body.classList.toggle('reduced-motion', reducedMotion);
}

function updateClock() {
  if (!timeElement || !dateElement || !greetingElement) return;

  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const day = now.toLocaleDateString(undefined, { weekday: 'long' });
  const monthDay = now.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });

  timeElement.textContent = `${hours}:${minutes}`;
  dateElement.textContent = `${day}, ${monthDay}`;

  const hour = now.getHours();

  if (hour < 12) {
    greetingElement.textContent = 'Good morning';
  } else if (hour < 15) {
    greetingElement.textContent = 'Good lunch';
  } else if (hour < 17) {
    greetingElement.textContent = 'Good afternoon';
  } else if (hour < 19) {
    greetingElement.textContent = 'Good evening';
  } else {
    greetingElement.textContent = 'Good night';
  }
}

function syncSelectedState(buttons, selectedValue, keyName) {
  buttons.forEach((button) => {
    const isSelected = button.dataset[keyName] === selectedValue;
    button.classList.toggle('selected', isSelected);
    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
    button.setAttribute('aria-selected', String(isSelected));
  });
}

function applyTheme(themeName) {
  const theme = validThemes.includes(themeName) ? themeName : 'dark';
  document.body.dataset.theme = theme;

  const themeButtons = document.querySelectorAll('.theme-option');
  themeButtons.forEach((button) => {
    const isSelected = button.dataset.theme === theme;
    button.classList.toggle('is-selected', isSelected);
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
    button.setAttribute('aria-selected', String(isSelected));
  });

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyAccent(accentName) {
  const accent = validAccents.includes(accentName) ? accentName : 'blue';
  document.body.dataset.accent = accent;

  const accentSwatches = document.querySelectorAll('.accent-swatch');
  accentSwatches.forEach((button) => {
    const isActive = button.dataset.accent === accent;
    button.classList.toggle('active', isActive);
    button.classList.toggle('selected', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.setAttribute('aria-selected', String(isActive));
  });

  const currentAccentLabel = document.getElementById('currentAccentLabel');
  if (currentAccentLabel) {
    currentAccentLabel.textContent = accentLabels[accent] || 'Blue Glow';
  }

  try {
    localStorage.setItem(ACCENT_STORAGE_KEY, accent);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyFont(fontName) {
  const font = [
    'default', 'gotham', 'fredoka', 'fredoka-one', 'adobe-clean', 'montserrat', 'poppins', 'quicksand',
    'dm-sans', 'lato', 'nunito', 'raleway', 'ubuntu', 'oswald', 'playfair-display', 'orbitron',
    'comfortaa', 'space-grotesk', 'libre-baskerville'
  ].includes(fontName) ? fontName : 'default';

  document.body.dataset.font = font;

  const fontButtons = document.querySelectorAll('.font-option');
  fontButtons.forEach((button) => {
    const isSelected = button.dataset.font === font;
    button.classList.toggle('is-selected', isSelected);
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
    button.setAttribute('aria-selected', String(isSelected));
  });

  const fontMap = {
    default: '"Segoe UI", "Inter", sans-serif',
    gotham: '"Gotham", "Segoe UI", sans-serif',
    fredoka: '"Fredoka", "Segoe UI", sans-serif',
    'fredoka-one': '"Fredoka One", "Fredoka", "Segoe UI", sans-serif',
    'adobe-clean': '"Adobe Clean", "Segoe UI", sans-serif',
    montserrat: '"Montserrat", "Segoe UI", sans-serif',
    poppins: '"Poppins", "Segoe UI", sans-serif',
    quicksand: '"Quicksand", "Segoe UI", sans-serif',
    'dm-sans': '"DM Sans", "Segoe UI", sans-serif',
    lato: '"Lato", "Segoe UI", sans-serif',
    nunito: '"Nunito", "Segoe UI", sans-serif',
    raleway: '"Raleway", "Segoe UI", sans-serif',
    ubuntu: '"Ubuntu", "Segoe UI", sans-serif',
    oswald: '"Oswald", "Segoe UI", sans-serif',
    'playfair-display': '"Playfair Display", "Georgia", serif',
    orbitron: '"Orbitron", "Segoe UI", sans-serif',
    comfortaa: '"Comfortaa", "Segoe UI", sans-serif',
    'space-grotesk': '"Space Grotesk", "Segoe UI", sans-serif',
    'libre-baskerville': '"Libre Baskerville", "Georgia", serif'
  };

  document.documentElement.style.setProperty('--font-ui', fontMap[font] || fontMap.default);

  try {
    localStorage.setItem(FONT_STORAGE_KEY, font);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyWallpaper(wallpaperName) {
  const wallpaper = validWallpapers.includes(wallpaperName) ? wallpaperName : 'default';
  document.body.dataset.wallpaper = wallpaper;

  document.querySelectorAll('.wallpaper-option').forEach((button) => {
    const isActive = button.dataset.wallpaper === wallpaper;
    button.classList.toggle('active', isActive);
    button.classList.toggle('selected', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.setAttribute('aria-selected', String(isActive));
  });

  try {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, wallpaper);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyTransparency(value) {
  const transparency = ['low', 'medium', 'high'].includes(value) ? value : 'medium';
  document.body.dataset.transparency = transparency;

  document.querySelectorAll('[data-transparency]').forEach((button) => {
    if (button.classList.contains('segment')) {
      const isActive = button.dataset.transparency === transparency;
      button.classList.toggle('active', isActive);
      button.classList.toggle('selected', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
    }
  });

  try {
    localStorage.setItem(TRANSPARENCY_STORAGE_KEY, transparency);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyTaskbar(mode) {
  const taskbarMode = ['normal', 'compact', 'autohide'].includes(mode) ? mode : 'normal';
  document.body.dataset.taskbar = taskbarMode;

  document.querySelectorAll('[data-taskbar]').forEach((button) => {
    if (button.classList.contains('segment')) {
      const isActive = button.dataset.taskbar === taskbarMode;
      button.classList.toggle('active', isActive);
      button.classList.toggle('selected', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
    }
  });

  try {
    localStorage.setItem(TASKBAR_STORAGE_KEY, taskbarMode);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyAccessibility(level) {
  const accessibility = ['standard', 'high-contrast', 'reduced-motion'].includes(level) ? level : 'standard';
  document.body.dataset.accessibility = accessibility;
  applyMotionProfile();

  document.querySelectorAll('[data-accessibility]').forEach((button) => {
    if (button.classList.contains('segment')) {
      const isActive = button.dataset.accessibility === accessibility;
      button.classList.toggle('active', isActive);
      button.classList.toggle('selected', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
    }
  });

  try {
    localStorage.setItem(ACCESSIBILITY_STORAGE_KEY, accessibility);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyTextSize(size) {
  const textSize = validTextSizes.includes(size) ? size : 'medium';
  document.body.dataset.textSize = textSize;

  document.querySelectorAll('[data-text-size]').forEach((button) => {
    if (button.classList.contains('segment')) {
      const isActive = button.dataset.textSize === textSize;
      button.classList.toggle('active', isActive);
      button.classList.toggle('selected', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
    }
  });

  try {
    localStorage.setItem(TEXT_SIZE_STORAGE_KEY, textSize);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyWindowScale(scale) {
  const windowScale = validWindowScales.includes(String(scale)) ? String(scale) : '100';
  document.body.dataset.windowScale = windowScale;

  document.querySelectorAll('[data-window-scale]').forEach((button) => {
    if (button.classList.contains('segment')) {
      const isActive = button.dataset.windowScale === windowScale;
      button.classList.toggle('active', isActive);
      button.classList.toggle('selected', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
    }
  });

  try {
    localStorage.setItem(WINDOW_SCALE_STORAGE_KEY, windowScale);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function applyWindowStyle(style) {
  const windowStyle = validWindowStyles.includes(style) ? style : 'glass';
  document.body.dataset.windowStyle = windowStyle;

  document.querySelectorAll('[data-window-style]').forEach((button) => {
    if (button.classList.contains('segment')) {
      const isActive = button.dataset.windowStyle === windowStyle;
      button.classList.toggle('active', isActive);
      button.classList.toggle('selected', isActive);
      button.setAttribute('aria-pressed', String(isActive));
      button.setAttribute('aria-selected', String(isActive));
    }
  });

  try {
    localStorage.setItem(WINDOW_STYLE_STORAGE_KEY, windowStyle);
  } catch (error) {
    // Ignore storage errors in restricted environments.
  }
}

function initTheme() {
  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedAccent = (() => {
    try { return localStorage.getItem(ACCENT_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedWallpaper = (() => {
    try { return localStorage.getItem(WALLPAPER_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedTransparency = (() => {
    try { return localStorage.getItem(TRANSPARENCY_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedTaskbar = (() => {
    try { return localStorage.getItem(TASKBAR_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedAccessibility = (() => {
    try { return localStorage.getItem(ACCESSIBILITY_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedFont = (() => {
    try { return localStorage.getItem(FONT_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedTextSize = (() => {
    try { return localStorage.getItem(TEXT_SIZE_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedWindowScale = (() => {
    try { return localStorage.getItem(WINDOW_SCALE_STORAGE_KEY); } catch (error) { return null; }
  })();

  const savedWindowStyle = (() => {
    try { return localStorage.getItem(WINDOW_STYLE_STORAGE_KEY); } catch (error) { return null; }
  })();

  applyTheme(savedTheme || 'dark');
  applyAccent(savedAccent || 'blue');
  applyFont(savedFont || 'default');
  applyWallpaper(savedWallpaper || 'default');
  applyTransparency(savedTransparency || 'medium');
  applyTaskbar(savedTaskbar || 'normal');
  applyAccessibility(savedAccessibility || 'standard');
  applyTextSize(savedTextSize || 'medium');
  applyWindowScale(savedWindowScale || '100');
  applyWindowStyle(savedWindowStyle || 'glass');

  document.querySelectorAll('.theme-option').forEach((button) => {
    button.addEventListener('click', () => applyTheme(button.dataset.theme));
  });

  document.querySelectorAll('.accent-swatch').forEach((button) => {
    button.addEventListener('click', () => applyAccent(button.dataset.accent));
  });

  document.querySelectorAll('.font-option').forEach((button) => {
    button.addEventListener('click', () => applyFont(button.dataset.font));
  });

  document.querySelectorAll('.wallpaper-option').forEach((button) => {
    button.addEventListener('click', () => applyWallpaper(button.dataset.wallpaper));
  });

  document.querySelectorAll('[data-transparency]').forEach((button) => {
    if (button.classList.contains('segment')) {
      button.addEventListener('click', () => applyTransparency(button.dataset.transparency));
    }
  });

  document.querySelectorAll('[data-taskbar]').forEach((button) => {
    if (button.classList.contains('segment')) {
      button.addEventListener('click', () => applyTaskbar(button.dataset.taskbar));
    }
  });

  document.querySelectorAll('[data-accessibility]').forEach((button) => {
    if (button.classList.contains('segment')) {
      button.addEventListener('click', () => applyAccessibility(button.dataset.accessibility));
    }
  });

  document.querySelectorAll('[data-text-size]').forEach((button) => {
    if (button.classList.contains('segment')) {
      button.addEventListener('click', () => applyTextSize(button.dataset.textSize));
    }
  });

  document.querySelectorAll('[data-window-scale]').forEach((button) => {
    if (button.classList.contains('segment')) {
      button.addEventListener('click', () => applyWindowScale(button.dataset.windowScale));
    }
  });

  document.querySelectorAll('[data-window-style]').forEach((button) => {
    if (button.classList.contains('segment')) {
      button.addEventListener('click', () => applyWindowStyle(button.dataset.windowStyle));
    }
  });
}

function initSoundSettings() {
  const toggle = document.getElementById('systemSoundsToggle');
  const volumeControl = document.getElementById('systemVolume');
  const volumeValue = document.getElementById('volumeValue');
  const profiles = Array.from(document.querySelectorAll('[data-sound-profile]'));
  if (!toggle || !volumeControl || !profiles.length) return;

  let audioContext = null;

  const getSavedValue = (key, fallback) => {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch (error) {
      return fallback;
    }
  };

  const saveValue = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Ignore storage errors in restricted environments.
    }
  };

  const getVolume = () => Math.min(100, Math.max(0, Number(volumeControl.value) || 0));

  const playProfileSound = (profileName) => {
    if (toggle.getAttribute('aria-checked') !== 'true' || getVolume() === 0) return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext ||= new AudioContextClass();
      if (audioContext.state === 'suspended') audioContext.resume();

      const now = audioContext.currentTime;
      const master = audioContext.createGain();
      const gainScale = getVolume() / 100;
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(Math.max(0.0001, gainScale * 0.12), now + 0.01);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      master.connect(audioContext.destination);

      const profilesToPlay = {
        classic: [{ frequency: 523.25, start: 0, duration: 0.12, type: 'sine' }, { frequency: 659.25, start: 0.12, duration: 0.16, type: 'sine' }],
        glass: [{ frequency: 880, start: 0, duration: 0.16, type: 'sine' }, { frequency: 1174.66, start: 0.14, duration: 0.14, type: 'triangle' }],
        digital: [{ frequency: 440, start: 0, duration: 0.07, type: 'square' }, { frequency: 880, start: 0.08, duration: 0.07, type: 'square' }]
      };

      (profilesToPlay[profileName] || profilesToPlay.classic).forEach((note) => {
        const oscillator = audioContext.createOscillator();
        oscillator.type = note.type;
        oscillator.frequency.setValueAtTime(note.frequency, now + note.start);
        oscillator.connect(master);
        oscillator.start(now + note.start);
        oscillator.stop(now + note.start + note.duration);
      });
    } catch (error) {
      // Audio is optional and may be blocked by the browser.
    }
  };

  const setToggle = (enabled, persist = true) => {
    toggle.classList.toggle('is-on', enabled);
    toggle.setAttribute('aria-checked', String(enabled));
    if (persist) saveValue(SYSTEM_SOUNDS_STORAGE_KEY, enabled ? 'true' : 'false');
  };

  const setVolume = (volume, persist = true) => {
    const normalizedVolume = Math.min(100, Math.max(0, Number(volume) || 0));
    volumeControl.value = String(normalizedVolume);
    if (volumeValue) {
      volumeValue.textContent = `${normalizedVolume}%`;
      volumeValue.value = `${normalizedVolume}%`;
    }
    if (persist) saveValue(SYSTEM_VOLUME_STORAGE_KEY, String(normalizedVolume));
  };

  const setProfile = (profileName, persist = true) => {
    const validProfile = ['classic', 'glass', 'digital'].includes(profileName) ? profileName : 'classic';
    profiles.forEach((profile) => {
      const isSelected = profile.dataset.soundProfile === validProfile;
      profile.classList.toggle('active', isSelected);
      profile.classList.toggle('selected', isSelected);
      profile.setAttribute('aria-checked', String(isSelected));
      profile.tabIndex = isSelected ? 0 : -1;
    });
    if (persist) saveValue(SOUND_PROFILE_STORAGE_KEY, validProfile);
  };

  toggle.addEventListener('click', () => {
    const enabled = toggle.getAttribute('aria-checked') !== 'true';
    setToggle(enabled);
    if (enabled) playProfileSound(getSavedValue(SOUND_PROFILE_STORAGE_KEY, 'classic'));
  });

  volumeControl.addEventListener('input', () => {
    setVolume(volumeControl.value);
  });

  volumeControl.addEventListener('change', () => {
    playProfileSound(getSavedValue(SOUND_PROFILE_STORAGE_KEY, 'classic'));
  });

  profiles.forEach((profile, index) => {
    profile.addEventListener('click', (event) => {
      if (event.target.closest('.sound-preview')) {
        playProfileSound(profile.dataset.soundProfile);
        return;
      }
      setProfile(profile.dataset.soundProfile);
      playProfileSound(profile.dataset.soundProfile);
    });

    profile.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % profiles.length;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + profiles.length) % profiles.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = profiles.length - 1;
      setProfile(profiles[nextIndex].dataset.soundProfile);
      profiles[nextIndex].focus();
      playProfileSound(profiles[nextIndex].dataset.soundProfile);
    });
  });

  setToggle(getSavedValue(SYSTEM_SOUNDS_STORAGE_KEY, 'true') === 'true', false);
  setVolume(getSavedValue(SYSTEM_VOLUME_STORAGE_KEY, '70'), false);
  setProfile(getSavedValue(SOUND_PROFILE_STORAGE_KEY, 'classic'), false);
}

function initSettingsPanel() {
  const settingsTile = document.getElementById('settingsTile');
  const dockSettingsButton = document.getElementById('dockSettingsButton');
  const settingsOverlay = document.getElementById('settingsOverlay');
  const closeSettings = document.getElementById('closeSettings');
  const settingsTabs = document.querySelectorAll('.settings-tab');
  const settingsPanes = document.querySelectorAll('.settings-pane');
  const brightnessControl = document.getElementById('brightnessControl');
  const brightnessValue = document.getElementById('brightnessValue');

  const applyBrightness = (value) => {
    const brightness = Math.min(100, Math.max(50, Number(value)));
    document.body.style.setProperty('--brightness-dim', String((100 - brightness) / 100));
    if (brightnessValue) brightnessValue.value = `${brightness}%`;
    localStorage.setItem('spotky-brightness', String(brightness));
  };

  if (brightnessControl) {
    brightnessControl.value = localStorage.getItem('spotky-brightness') || '100';
    applyBrightness(brightnessControl.value);
    brightnessControl.addEventListener('input', () => applyBrightness(brightnessControl.value));
  }

  const openSettings = () => {
    if (!settingsOverlay) return;
    settingsOverlay.classList.add('is-open');
    settingsOverlay.setAttribute('aria-hidden', 'false');
  };

  const closeSettingsPanel = () => {
    if (!settingsOverlay) return;
    settingsOverlay.classList.remove('is-open');
    settingsOverlay.setAttribute('aria-hidden', 'true');
  };

  const setActiveSettingsTab = (tabName) => {
    settingsTabs.forEach((tab, index) => {
      const isActive = tab.dataset.settingsTab === tabName;
      tab.classList.toggle('active', isActive);
      tab.classList.toggle('selected', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      tab.dataset.index = String(index);
    });

    settingsPanes.forEach((pane) => {
      const isActive = pane.dataset.pane === tabName;
      pane.classList.toggle('active', isActive);
      pane.hidden = !isActive;
      pane.setAttribute('aria-hidden', String(!isActive));
    });
  };

  const moveSettingsTabFocus = (currentIndex, direction) => {
    const visibleTabs = Array.from(settingsTabs);
    if (!visibleTabs.length) return;
    const nextIndex = (currentIndex + direction + visibleTabs.length) % visibleTabs.length;
    const nextTab = visibleTabs[nextIndex];
    if (nextTab) {
      setActiveSettingsTab(nextTab.dataset.settingsTab);
      nextTab.focus();
    }
  };

  if (settingsTile) {
    settingsTile.addEventListener('click', openSettings);
  }

  if (dockSettingsButton) {
    dockSettingsButton.addEventListener('click', openSettings);
  }

  if (closeSettings) {
    closeSettings.addEventListener('click', closeSettingsPanel);
  }

  if (settingsOverlay) {
    settingsOverlay.addEventListener('click', (event) => {
      if (event.target === settingsOverlay) {
        closeSettingsPanel();
      }
    });
  }

  settingsTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setActiveSettingsTab(tab.dataset.settingsTab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        moveSettingsTabFocus(index, 1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        moveSettingsTabFocus(index, -1);
      }
      if (event.key === 'Home') {
        event.preventDefault();
        const firstTab = settingsTabs[0];
        if (firstTab) {
          setActiveSettingsTab(firstTab.dataset.settingsTab);
          firstTab.focus();
        }
      }
      if (event.key === 'End') {
        event.preventDefault();
        const lastTab = settingsTabs[settingsTabs.length - 1];
        if (lastTab) {
          setActiveSettingsTab(lastTab.dataset.settingsTab);
          lastTab.focus();
        }
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && settingsOverlay && settingsOverlay.classList.contains('is-open')) {
      closeSettingsPanel();
    }
  });

  setActiveSettingsTab('general');
}

function evaluateCalculatorExpression(expression) {
  const source = expression.replace(/\s+/g, '');
  const tokens = source.match(/\d*\.?\d+|[()+\-*/]/g) || [];
  if (!source || tokens.join('') !== source) throw new Error('Invalid expression');

  let position = 0;
  const parseFactor = () => {
    const token = tokens[position++];
    if (token === '+') return parseFactor();
    if (token === '-') return -parseFactor();
    if (token === '(') {
      const value = parseExpression();
      if (tokens[position++] !== ')') throw new Error('Missing closing parenthesis');
      return value;
    }
    if (token === undefined || !/^\d*\.?\d+$/.test(token)) throw new Error('Invalid number');
    return Number(token);
  };
  const parseTerm = () => {
    let value = parseFactor();
    while (tokens[position] === '*' || tokens[position] === '/') {
      const operator = tokens[position++];
      const nextValue = parseFactor();
      value = operator === '*' ? value * nextValue : value / nextValue;
    }
    return value;
  };
  const parseExpression = () => {
    let value = parseTerm();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const operator = tokens[position++];
      const nextValue = parseTerm();
      value = operator === '+' ? value + nextValue : value - nextValue;
    }
    return value;
  };

  const result = parseExpression();
  if (position !== tokens.length || !Number.isFinite(result)) throw new Error('Invalid result');
  return Number(result.toPrecision(12)).toString();
}

function initCalculatorPanel() {
  const tile = document.getElementById('calculatorTile');
  const overlay = document.getElementById('calculatorOverlay');
  const closeButton = document.getElementById('closeCalculator');
  const display = document.getElementById('calculatorDisplay');
  const keys = document.getElementById('calculatorKeys');
  if (!tile || !overlay || !closeButton || !display || !keys) return;

  let expression = '';
  let resultShown = false;
  const updateDisplay = (value = expression || '0') => {
    display.textContent = value.replace(/\*/g, '×').replace(/\//g, '÷');
  };
  const enterValue = (value) => {
    if (resultShown && /[\d.(]/.test(value)) expression = '';
    resultShown = false;
    expression += value;
    updateDisplay();
  };
  const clear = () => {
    expression = '';
    resultShown = false;
    updateDisplay();
  };
  const calculate = () => {
    try {
      expression = evaluateCalculatorExpression(expression);
      resultShown = true;
      updateDisplay(expression);
    } catch {
      expression = '';
      resultShown = true;
      updateDisplay('Error');
    }
  };
  const close = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    tile.focus();
  };

  tile.addEventListener('click', () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
  });
  closeButton.addEventListener('click', close);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  keys.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.calcAction === 'clear') clear();
    else if (button.dataset.calcAction === 'backspace') {
      expression = expression.slice(0, -1);
      resultShown = false;
      updateDisplay();
    } else if (button.dataset.calcAction === 'equals') calculate();
    else if (button.dataset.calcValue) enterValue(button.dataset.calcValue);
  });
  document.addEventListener('keydown', (event) => {
    if (!overlay.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    else if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      calculate();
    } else if (event.key === 'Backspace') {
      expression = expression.slice(0, -1);
      resultShown = false;
      updateDisplay();
    } else if (/^[\d.+\-*/()]$/.test(event.key)) enterValue(event.key);
  });
}

function initCameraPanel() {
  const openButtons = [document.getElementById('cameraTile'), document.getElementById('dockCameraButton')].filter(Boolean);
  const overlay = document.getElementById('cameraOverlay');
  const closeButton = document.getElementById('closeCamera');
  const video = document.getElementById('cameraVideo');
  const status = document.getElementById('cameraStatus');
  const captureButton = document.getElementById('capturePhoto');
  const canvas = document.getElementById('cameraCanvas');
  const preview = document.getElementById('cameraPreview');
  const download = document.getElementById('downloadPhoto');
  if (!openButtons.length || !overlay || !closeButton || !video || !status || !captureButton || !canvas || !preview || !download) return;

  let stream = null;
  let requestId = 0;
  let lastOpener = openButtons[0];
  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    video.srcObject = null;
    captureButton.disabled = true;
  };
  const close = () => {
    requestId += 1;
    stopCamera();
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    lastOpener.focus();
  };
  const open = async (opener) => {
    lastOpener = opener;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    status.hidden = false;
    status.textContent = 'Requesting camera access...';
    preview.hidden = true;
    download.hidden = true;
    const currentRequest = ++requestId;
    stopCamera();

    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent = 'Camera access is not available in this browser or page context.';
      return;
    }
    try {
      const nextStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (currentRequest !== requestId) {
        nextStream.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = nextStream;
      video.srcObject = stream;
      status.hidden = true;
      captureButton.disabled = false;
    } catch (error) {
      if (currentRequest !== requestId) return;
      status.hidden = false;
      status.textContent = error.name === 'NotAllowedError'
        ? 'Camera permission was denied. Allow access in your browser settings to continue.'
        : 'No camera could be started. Check that a camera is connected and available.';
    }
  };

  openButtons.forEach((button) => button.addEventListener('click', () => open(button)));
  closeButton.addEventListener('click', close);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  captureButton.addEventListener('click', () => {
    if (!video.videoWidth || !video.videoHeight) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const imageUrl = canvas.toDataURL('image/png');
    preview.src = imageUrl;
    preview.hidden = false;
    download.href = imageUrl;
    download.hidden = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });
}

function initTerminalPanel() {
  const tile = document.getElementById('terminalTile');
  const overlay = document.getElementById('terminalOverlay');
  const closeButton = document.getElementById('closeTerminal');
  const output = document.getElementById('terminalOutput');
  const form = document.getElementById('terminalForm');
  const input = document.getElementById('terminalInput');

  if (!tile || !overlay || !output || !form || !input) return;

  const writeLine = (text, className = '') => {
    const line = document.createElement('p');
    line.className = `terminal-line ${className}`.trim();
    line.textContent = text;
    output.append(line);
    output.scrollTop = output.scrollHeight;
  };

  const openTerminal = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    input.focus();
  };

  const closeTerminalPanel = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    tile.focus();
  };

  writeLine('Window 12 Terminal [simulated]');
  writeLine('Type "help" to see available commands.');

  tile.addEventListener('click', openTerminal);
  closeButton?.addEventListener('click', closeTerminalPanel);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeTerminalPanel();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const command = input.value.trim();
    if (!command) return;

    writeLine(`spotky@window12:~$ ${command}`, 'command');
    const [name, ...args] = command.split(/\s+/);

    switch (name.toLowerCase()) {
      case 'help':
        writeLine('Available: help, clear, date, echo, ls, pwd, whoami');
        break;
      case 'clear':
        output.replaceChildren();
        break;
      case 'date':
        writeLine(new Date().toString());
        break;
      case 'echo':
        writeLine(args.join(' '));
        break;
      case 'ls':
        writeLine('Desktop  Documents  Downloads  Pictures');
        break;
      case 'pwd':
        writeLine('/home/spotky');
        break;
      case 'whoami':
        writeLine('spotky');
        break;
      default:
        writeLine(`${name}: command not found. Type "help" for available commands.`, 'error');
    }

    input.value = '';
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) {
      closeTerminalPanel();
    }
  });
}

function initFileTabs() {
  const tabs = document.querySelectorAll('.files-tab');
  const cards = document.querySelectorAll('.folder-card');
  const filesGallery = document.getElementById('filesGallery');

  if (!tabs.length || !cards.length || !filesGallery) return;

  const style = document.createElement('style');
  style.textContent = `
    #filesGallery.files-overlay {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: none;
      overflow-y: auto;
      margin: 0;
      padding: 28px;
      border: 0;
      border-radius: 0;
      background: rgba(2, 7, 15, 0.72);
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
    }
    #filesGallery.files-overlay.is-open { display: block; }
    #filesGallery .files-dialog-panel {
      width: min(1180px, 100%);
      max-height: calc(100vh - 56px);
      overflow-y: auto;
      margin: 0 auto;
      padding: 22px;
      border: 1px solid var(--stroke);
      border-radius: 28px;
      background: linear-gradient(145deg, rgba(18, 27, 38, 0.98), rgba(8, 15, 24, 0.98));
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.48);
      color: var(--text);
    }
    #filesGallery .files-dialog-header {
      position: sticky;
      top: -22px;
      z-index: 3;
      display: grid;
      grid-template-columns: minmax(180px, 1fr) auto auto;
      align-items: center;
      gap: 12px;
      padding: 4px 0 14px;
      background: linear-gradient(180deg, rgba(12, 20, 31, 1) 78%, rgba(12, 20, 31, 0));
    }
    #filesGallery .files-title-wrap { display: grid; gap: 2px; }
    #filesGallery .files-title { margin: 0; font-size: 1.28rem; letter-spacing: -0.02em; }
    #filesGallery .files-subtitle { color: var(--muted); font-size: 0.78rem; }
    #filesGallery .files-search {
      width: min(260px, 25vw);
      height: 38px;
      padding: 0 12px 0 36px;
      border: 1px solid var(--stroke-soft);
      border-radius: 12px;
      outline: none;
      background:
        radial-gradient(circle at 16px 50%, transparent 5px, var(--muted) 5.5px, var(--muted) 6.5px, transparent 7px),
        rgba(255,255,255,0.055);
      color: var(--text);
    }
    #filesGallery .files-search::placeholder { color: var(--muted); }
    #filesGallery .files-search:focus { border-color: var(--accent-1); box-shadow: 0 0 0 3px var(--accent-soft); }
    #filesGallery .files-dialog-close { width: 38px; height: 38px; display: grid; place-items: center; border-radius: 12px; font-size: 1.3rem; }
    #filesGallery .files-tabs {
      display: flex;
      gap: 7px;
      padding: 3px;
      margin: 0 0 16px;
      overflow-x: auto;
      scrollbar-width: thin;
    }
    #filesGallery .files-tab { flex: 0 0 auto; border-radius: 10px; }
    #filesGallery .folder-grid {
      grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
      gap: 12px;
    }
    #filesGallery .folder-card {
      position: relative;
      min-height: 235px;
      padding: 10px;
      border-radius: 18px;
      background: rgba(255,255,255,0.045);
      transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
    }
    #filesGallery .folder-card:hover {
      transform: translateY(-3px);
      border-color: rgba(123,215,255,0.32);
      background: rgba(255,255,255,0.065);
    }
    #filesGallery .folder-top { margin: 2px 3px 9px; }
    #filesGallery .folder-icon { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: var(--accent-soft); font-size: 1rem; }
    #filesGallery .thumbnail-grid {
      grid-template-columns: repeat(3, 1fr);
      grid-auto-rows: 62px;
      gap: 5px;
      overflow: hidden;
      border-radius: 12px;
    }
    #filesGallery .thumb {
      height: 62px;
      border: 0;
      border-radius: 8px;
      cursor: zoom-in;
      transition: filter 180ms ease, transform 180ms ease;
    }
    #filesGallery .thumb:hover { filter: brightness(1.08); }
    #filesGallery .folder-footer { display: flex; align-items: center; min-height: 28px; margin: 7px 3px 0; }
    #filesGallery .folder-card[hidden] { display: none !important; }
    @media (max-width: 640px) {
      #filesGallery.files-overlay { padding: 10px; }
      #filesGallery .files-dialog-panel { max-height: calc(100vh - 20px); padding: 12px; border-radius: 20px; }
      #filesGallery .files-dialog-header {
        top: -12px;
        grid-template-columns: minmax(0, 1fr) 38px;
        padding-bottom: 10px;
      }
      #filesGallery .files-search { width: 100%; grid-row: 2; grid-column: 1 / -1; }
      #filesGallery .folder-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
      #filesGallery .folder-card { min-height: 190px; }
      #filesGallery .thumbnail-grid { grid-auto-rows: 48px; }
      #filesGallery .thumb { height: 48px; }
    }
  `;
  document.head.append(style);

  const panel = document.createElement('div');
  panel.className = 'files-dialog-panel';
  filesGallery.append(panel);
  while (filesGallery.firstChild !== panel) {
    panel.prepend(filesGallery.firstChild);
  }

  filesGallery.classList.add('files-overlay');
  filesGallery.setAttribute('role', 'dialog');
  filesGallery.setAttribute('aria-modal', 'true');
  filesGallery.setAttribute('aria-hidden', 'true');
  filesGallery.setAttribute('tabindex', '-1');
  filesGallery.setAttribute('aria-label', 'Files and photo folders');

  const sectionHeader = filesGallery.querySelector('.section-header');
  if (sectionHeader) {
    sectionHeader.classList.add('files-dialog-header');
    const titleWrap = document.createElement('div');
    titleWrap.className = 'files-title-wrap';
    const title = document.createElement('h2');
    title.className = 'files-title';
    title.textContent = 'Media Library';
    const subtitle = document.createElement('span');
    subtitle.className = 'files-subtitle';
    subtitle.textContent = `${cards.length} albums`;
    titleWrap.append(title, subtitle);

    const search = document.createElement('input');
    search.className = 'files-search';
    search.type = 'search';
    search.placeholder = 'Search photos';
    search.setAttribute('aria-label', 'Search photos');

    sectionHeader.replaceChildren(titleWrap, search);

    const closeButton = document.createElement('button');
    closeButton.className = 'settings-close files-dialog-close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close files panel');
    closeButton.textContent = '×';
    sectionHeader.append(closeButton);
  }

  const closeButton = filesGallery.querySelector('.files-dialog-close');
  const searchInput = filesGallery.querySelector('.files-search');
  const titleSubtitle = filesGallery.querySelector('.files-subtitle');
  const openButtons = document.querySelectorAll('[data-open-tab]');
  const explorerButton = document.querySelector('.dock-item[aria-label="Explorer"]');
  const originalBodyOverflow = document.body.style.overflow;
  let lastOpener = null;

  const setActiveTab = (tabName) => {
    const activeTabName = normalizeTabName(tabName);
    const searchTerm = normalizeTabName(searchInput?.value);
    let visibleCount = 0;

    tabs.forEach((tab, index) => {
      const isActive = normalizeTabName(tab.dataset.tab) === activeTabName;
      tab.classList.toggle('active', isActive);
      tab.classList.toggle('selected', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
      tab.dataset.index = String(index);
    });

    cards.forEach((card) => {
      const category = normalizeTabName(card.dataset.category);
      const matches = activeTabName === 'all' || category === activeTabName;
      const searchableText = normalizeTabName(`${card.dataset.category || ''} ${card.textContent || ''}`);
      const matchesSearch = !searchTerm || searchableText.includes(searchTerm);
      const isVisible = matches && matchesSearch;
      card.hidden = !isVisible;
      card.style.display = isVisible ? '' : 'none';
      if (isVisible) visibleCount += 1;
    });

    if (titleSubtitle) {
      titleSubtitle.textContent = searchTerm
        ? `${visibleCount} matching album${visibleCount === 1 ? '' : 's'}`
        : `${visibleCount} album${visibleCount === 1 ? '' : 's'}`;
    }
  };

  const openFilesPanel = (tabName = 'all', opener = null) => {
    lastOpener = opener;
    setActiveTab(tabName);
    filesGallery.classList.add('is-open');
    filesGallery.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
  };

  const closeFilesPanel = () => {
    filesGallery.classList.remove('is-open');
    filesGallery.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = originalBodyOverflow;
    lastOpener?.focus();
  };

  openButtons.forEach((button) => {
    button.addEventListener('click', () => openFilesPanel(button.dataset.openTab, button));
  });

  if (explorerButton) {
    explorerButton.addEventListener('click', () => openFilesPanel('all', explorerButton));
  }

  closeButton?.addEventListener('click', closeFilesPanel);

  filesGallery.addEventListener('click', (event) => {
    if (event.target === filesGallery) closeFilesPanel();
  });

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setActiveTab(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== undefined) {
        event.preventDefault();
        const nextTab = tabs[nextIndex];
        setActiveTab(nextTab.dataset.tab);
        nextTab.focus();
      }
    });
  });

  searchInput?.addEventListener('input', () => {
    setActiveTab(document.querySelector('.files-tab.active')?.dataset.tab || 'all');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && filesGallery.classList.contains('is-open')) {
      closeFilesPanel();
    }
  });

  setActiveTab('all');
}

function initPowerMenu() {
  const powerButton = document.getElementById('powerButton');
  const powerOverlay = document.getElementById('powerOverlay');
  const closePowerMenu = document.getElementById('closePowerMenu');
  const confirmPowerAction = document.getElementById('confirmPowerAction');
  const blackoutScreen = document.getElementById('blackoutScreen');
  const powerOptions = document.querySelectorAll('.power-option');

  if (!powerButton && !powerOverlay && !confirmPowerAction && !blackoutScreen) {
    return;
  }

  let selectedPowerAction = 'shutdown';

  const setPowerAction = (action) => {
    selectedPowerAction = action;
    powerOptions.forEach((option) => {
      const isSelected = option.dataset.action === action;
      option.classList.toggle('selected', isSelected);
      option.setAttribute('aria-pressed', String(isSelected));
    });
  };

  const openPowerMenu = () => {
    if (!powerOverlay) return;
    powerOverlay.classList.add('is-open');
    powerOverlay.setAttribute('aria-hidden', 'false');
  };

  const closePowerMenuDialog = () => {
    if (!powerOverlay) return;
    powerOverlay.classList.remove('is-open');
    powerOverlay.setAttribute('aria-hidden', 'true');
  };

  const triggerPowerAction = () => {
    if (!blackoutScreen) return;

    const labelMap = {
      shutdown: 'Shutting down...',
      sleep: 'Sleeping...',
      restart: 'Restarting...'
    };

    const label = labelMap[selectedPowerAction] || 'Shutting down...';
    const blackoutText = blackoutScreen.querySelector('.shutdown-text');

    if (blackoutText) {
      blackoutText.textContent = label;
    }

    closePowerMenuDialog();
    blackoutScreen.classList.add('is-visible');
    blackoutScreen.setAttribute('aria-hidden', 'false');
  };

  if (powerButton) {
    powerButton.addEventListener('click', (event) => {
      event.preventDefault();
      openPowerMenu();
    });
  }

  if (closePowerMenu) {
    closePowerMenu.addEventListener('click', closePowerMenuDialog);
  }

  if (confirmPowerAction) {
    confirmPowerAction.addEventListener('click', triggerPowerAction);
  }

  if (powerOverlay) {
    powerOverlay.addEventListener('click', (event) => {
      if (event.target === powerOverlay) {
        closePowerMenuDialog();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && powerOverlay && powerOverlay.classList.contains('is-open')) {
      closePowerMenuDialog();
    }
  });

  powerOptions.forEach((option) => {
    option.addEventListener('click', () => setPowerAction(option.dataset.action));
  });

  setPowerAction(selectedPowerAction);
}

function initLabPanel() {
  const tile = document.getElementById('labTile');
  const overlay = document.getElementById('labOverlay');
  const closeButton = document.getElementById('labClose');
  const applyButton = document.getElementById('labApply');
  const resetButton = document.getElementById('labReset');
  const glassControl = document.getElementById('labGlassControl');
  const glassValue = document.getElementById('labGlassValue');
  const glowToggle = document.getElementById('labGlowToggle');
  const compactToggle = document.getElementById('labCompactToggle');
  if (!tile || !overlay || !closeButton) return;

  const LAB_GLASS_KEY = 'window12-lab-glass';
  const LAB_GLOW_KEY = 'window12-lab-glow';
  const LAB_COMPACT_KEY = 'window12-lab-compact';

  const setToggle = (button, enabled) => {
    if (!button) return;
    button.classList.toggle('is-on', enabled);
    button.setAttribute('aria-checked', String(enabled));
  };

  const applyGlass = (value, persist = true) => {
    const glass = Math.min(94, Math.max(40, Number(value) || 72));
    if (glassControl) glassControl.value = String(glass);
    if (glassValue) glassValue.textContent = `${glass}%`;
    document.documentElement.style.setProperty('--glass-alpha', String(glass / 100));
    if (persist) localStorage.setItem(LAB_GLASS_KEY, String(glass));
  };

  const applyGlow = (enabled, persist = true) => {
    document.body.classList.toggle('lab-glow-off', !enabled);
    setToggle(glowToggle, enabled);
    if (persist) localStorage.setItem(LAB_GLOW_KEY, String(enabled));
  };

  const applyCompact = (enabled, persist = true) => {
    document.body.classList.toggle('lab-compact', enabled);
    setToggle(compactToggle, enabled);
    if (persist) localStorage.setItem(LAB_COMPACT_KEY, String(enabled));
  };

  const openPanel = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    closeButton.focus();
  };
  const closePanel = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    tile.focus();
  };

  glassControl?.addEventListener('input', () => applyGlass(glassControl.value));
  glowToggle?.addEventListener('click', () => applyGlow(glowToggle.getAttribute('aria-checked') !== 'true'));
  compactToggle?.addEventListener('click', () => applyCompact(compactToggle.getAttribute('aria-checked') !== 'true'));
  resetButton?.addEventListener('click', () => {
    applyGlass(72);
    applyGlow(true);
    applyCompact(false);
  });

  tile.addEventListener('click', openPanel);
  closeButton.addEventListener('click', closePanel);
  applyButton?.addEventListener('click', closePanel);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closePanel();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) closePanel();
  });

  applyGlass(localStorage.getItem(LAB_GLASS_KEY) || '72', false);
  applyGlow(localStorage.getItem(LAB_GLOW_KEY) !== 'false', false);
  applyCompact(localStorage.getItem(LAB_COMPACT_KEY) === 'true', false);
}

function initWindowApps() {
  const tile = document.getElementById('windowAppsTile');
  const overlay = document.getElementById('windowAppsOverlay');
  const closeButton = document.getElementById('windowAppsClose');
  const launcher = document.getElementById('windowAppLauncher');
  if (!tile || !overlay || !launcher || !closeButton) return;

  const views = overlay.querySelectorAll('[data-window-app-view]');
  const showView = (name) => {
    launcher.hidden = Boolean(name);
    views.forEach((view) => { view.hidden = view.dataset.windowAppView !== name; });
  };
  const openPanel = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    showView('');
    closeButton.focus();
  };
  const closePanel = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    tile.focus();
  };

  let stopwatchStartedAt = 0;
  let stopwatchElapsed = 0;
  let stopwatchInterval = null;
  const stopwatchDisplay = document.getElementById('stopwatchDisplay');
  const stopwatchToggle = document.getElementById('stopwatchToggle');
  const renderStopwatch = () => {
    const elapsed = stopwatchElapsed + (stopwatchInterval ? performance.now() - stopwatchStartedAt : 0);
    const centiseconds = Math.floor(elapsed / 10);
    const minutes = String(Math.floor(centiseconds / 6000)).padStart(2, '0');
    const seconds = String(Math.floor(centiseconds / 100) % 60).padStart(2, '0');
    const fraction = String(centiseconds % 100).padStart(2, '0');
    stopwatchDisplay.textContent = `${minutes}:${seconds}.${fraction}`;
  };
  stopwatchToggle?.addEventListener('click', () => {
    if (stopwatchInterval) {
      stopwatchElapsed += performance.now() - stopwatchStartedAt;
      window.clearInterval(stopwatchInterval);
      stopwatchInterval = null;
      stopwatchToggle.textContent = 'Start';
      renderStopwatch();
      return;
    }
    stopwatchStartedAt = performance.now();
    stopwatchInterval = window.setInterval(renderStopwatch, 20);
    stopwatchToggle.textContent = 'Pause';
  });
  document.getElementById('stopwatchReset')?.addEventListener('click', () => {
    window.clearInterval(stopwatchInterval);
    stopwatchInterval = null;
    stopwatchElapsed = 0;
    stopwatchToggle.textContent = 'Start';
    renderStopwatch();
  });

  let timerInterval = null;
  let timerRemaining = 0;
  const timerMinutes = document.getElementById('timerMinutes');
  const timerSeconds = document.getElementById('timerSeconds');
  const timerDisplay = document.getElementById('timerDisplay');
  const timerStatus = document.getElementById('timerStatus');
  const timerToggle = document.getElementById('timerToggle');
  const renderTimer = () => {
    const minutes = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
    const seconds = String(timerRemaining % 60).padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
  };
  const resetTimer = () => {
    window.clearInterval(timerInterval);
    timerInterval = null;
    const minutes = Math.min(999, Math.max(0, Math.floor(Number(timerMinutes.value) || 0)));
    const seconds = Math.min(59, Math.max(0, Math.floor(Number(timerSeconds.value) || 0)));
    timerMinutes.value = String(minutes);
    timerSeconds.value = String(seconds);
    timerRemaining = minutes * 60 + seconds;
    renderTimer();
    timerStatus.textContent = 'Ready';
    timerToggle.textContent = 'Start';
  };
  timerToggle?.addEventListener('click', () => {
    if (timerInterval) {
      window.clearInterval(timerInterval);
      timerInterval = null;
      timerStatus.textContent = 'Paused';
      timerToggle.textContent = 'Resume';
      return;
    }
    if (timerRemaining === 0) resetTimer();
    if (timerRemaining === 0) {
      timerStatus.textContent = 'Set a duration first';
      return;
    }
    timerStatus.textContent = 'Counting down';
    timerToggle.textContent = 'Pause';
    timerInterval = window.setInterval(() => {
      timerRemaining -= 1;
      renderTimer();
      if (timerRemaining <= 0) {
        window.clearInterval(timerInterval);
        timerInterval = null;
        timerRemaining = 0;
        timerStatus.textContent = 'Time is up';
        timerToggle.textContent = 'Start';
        renderTimer();
      }
    }, 1000);
  });
  document.getElementById('timerReset')?.addEventListener('click', resetTimer);
  [timerMinutes, timerSeconds].forEach((input) => input?.addEventListener('change', resetTimer));

  const renderClock = () => {
    const now = new Date();
    document.getElementById('utilityClockTime').textContent = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    document.getElementById('utilityClockDate').textContent = now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };
  renderClock();
  window.setInterval(renderClock, 1000);

  launcher.addEventListener('click', (event) => {
    const button = event.target.closest('[data-window-app]');
    if (!button) return;
    if (button.dataset.windowApp === 'power') {
      closePanel();
      document.getElementById('powerButton')?.click();
      return;
    }
    showView(button.dataset.windowApp);
    if (button.dataset.windowApp === 'timer') resetTimer();
  });
  overlay.querySelectorAll('[data-window-app-back]').forEach((button) => button.addEventListener('click', () => showView('')));
  document.getElementById('storeAppList')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-store-app]');
    if (!button) return;
    const installed = button.dataset.installed === 'true';
    button.dataset.installed = String(!installed);
    button.textContent = installed ? 'Install' : 'Installed';
    button.setAttribute('aria-pressed', String(!installed));
  });
  tile.addEventListener('click', openPanel);
  closeButton.addEventListener('click', closePanel);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) closePanel(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay.classList.contains('is-open')) closePanel();
  });
}

function initScrollControls() {
  document.getElementById('scrollUp')?.addEventListener('click', () => window.scrollBy({ top: -Math.max(300, window.innerHeight * 0.75), behavior: 'smooth' }));
  document.getElementById('scrollDown')?.addEventListener('click', () => window.scrollBy({ top: Math.max(300, window.innerHeight * 0.75), behavior: 'smooth' }));
}

function initPhotoScrollPanel() {
  const track = document.getElementById('photoScrollTrack');
  if (!track) return;

  const sourcePhotos = [...document.querySelectorAll('.thumb-photo')];
  const uniquePhotos = [...new Map(sourcePhotos.map((photo) => [photo.src, photo])).values()].slice(0, 16);

  uniquePhotos.forEach((source) => {
    const card = document.createElement('figure');
    card.className = 'photo-strip-card';

    const photo = document.createElement('img');
    photo.className = 'photo-strip-image';
    photo.src = source.src;
    photo.alt = source.alt || 'Photo';
    photo.loading = 'lazy';

    const caption = document.createElement('figcaption');
    caption.textContent = photo.alt;
    card.append(photo, caption);
    track.append(card);
  });

  const scrollByOneCard = (direction) => {
    const card = track.querySelector('.photo-strip-card');
    const gap = 12;
    const distance = card ? card.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  document.getElementById('photoScrollLeft')?.addEventListener('click', () => scrollByOneCard(-1));
  document.getElementById('photoScrollRight')?.addEventListener('click', () => scrollByOneCard(1));
  track.addEventListener('wheel', (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      track.scrollLeft += event.deltaY;
    }
  }, { passive: false });
}

function initImageLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const closeButton = document.getElementById('lightboxClose');
  const photoItems = document.querySelectorAll('.thumb-photo, .photo-strip-image');

  if (!lightbox || !lightboxImage || !photoItems.length) return;

  lightbox.style.zIndex = '1100';
  const caption = document.createElement('div');
  caption.className = 'lightbox-caption';
  const counter = document.createElement('span');
  const title = document.createElement('strong');
  caption.append(title, counter);
  lightbox.append(caption);

  const openLightbox = (src, alt) => {
    lightboxImage.src = src;
    title.textContent = alt || 'Photo';
    const visiblePhotoItems = [...photoItems].filter((item) => item.offsetParent !== null);
    const photoIndex = visiblePhotoItems.indexOf([...photoItems].find((item) => item.src === src));
    counter.textContent = visiblePhotoItems.length && photoIndex >= 0
      ? `${photoIndex + 1} / ${visiblePhotoItems.length}`
      : '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    closeButton?.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
  };

  photoItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item.src, item.alt));
  });

  if (closeButton) {
    closeButton.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateClock();
  initSettingsPanel();
  initSoundSettings();
  initCalculatorPanel();
  initCameraPanel();
  initTerminalPanel();
  initFileTabs();
  initPowerMenu();
  initLabPanel();
  initWindowApps();
  initScrollControls();
  initPhotoScrollPanel();
  initImageLightbox();
  setInterval(updateClock, 30000);
});
