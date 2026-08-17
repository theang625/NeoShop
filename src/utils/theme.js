// Theme management utility (Light Mode & Dark Mode)

export const getTheme = () => {
  try {
    const stored = localStorage.getItem('neoshop_theme');
    return stored === 'dark' ? 'dark' : 'light';
  } catch (err) {
    console.error('Error reading theme:', err);
    return 'light';
  }
};

export const applyTheme = (theme) => {
  const root = document.documentElement;
  const body = document.body;
  if (theme === 'dark') {
    root.classList.add('dark');
    if (body) body.classList.add('dark');
  } else {
    root.classList.remove('dark');
    if (body) body.classList.remove('dark');
  }
};

export const setTheme = (theme) => {
  try {
    const validTheme = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem('neoshop_theme', validTheme);
    applyTheme(validTheme);
    window.dispatchEvent(new Event('themeUpdated'));
    return validTheme;
  } catch (err) {
    console.error('Error setting theme:', err);
    return 'light';
  }
};

export const toggleTheme = () => {
  const current = getTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  return setTheme(next);
};

export const initTheme = () => {
  const current = getTheme();
  applyTheme(current);
  return current;
};
