// Authentication & Admin Authorization Utility

export const ADMIN_CREDENTIALS = {
  email: 'admin@neoshop.io',
  password: 'admin123',
  firstName: 'Neo',
  lastName: 'Admin',
  role: 'ADMIN',
};

export const getCurrentUser = () => {
  try {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (err) {
    console.error('Error reading current user:', err);
    return null;
  }
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return Boolean(user && user.role === 'ADMIN');
};

export const loginUser = (email, password) => {
  const cleanEmail = email.trim().toLowerCase();

  // 1. Check against dedicated Admin credentials
  if (cleanEmail === ADMIN_CREDENTIALS.email.toLowerCase()) {
    if (password === ADMIN_CREDENTIALS.password) {
      const adminUser = {
        email: ADMIN_CREDENTIALS.email,
        firstName: ADMIN_CREDENTIALS.firstName,
        lastName: ADMIN_CREDENTIALS.lastName,
        role: 'ADMIN',
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem('user', JSON.stringify(adminUser));
      window.dispatchEvent(new Event('storage'));
      return { success: true, user: adminUser };
    } else {
      return { success: false, error: 'Incorrect Admin password.' };
    }
  }

  // 2. Check against registered normal users in localStorage
  try {
    const usersStr = localStorage.getItem('neoshop_users');
    const users = usersStr ? JSON.parse(usersStr) : [];
    const foundUser = users.find((u) => u.email.toLowerCase() === cleanEmail);

    if (foundUser) {
      // Check if user was promoted to admin inside Admin Dashboard
      const role = foundUser.role === 'ADMIN' ? 'ADMIN' : 'USER';
      const loggedUser = {
        email: foundUser.email,
        firstName: foundUser.firstName || '',
        lastName: foundUser.lastName || '',
        role: role,
        loggedInAt: new Date().toISOString(),
      };
      localStorage.setItem('user', JSON.stringify(loggedUser));
      window.dispatchEvent(new Event('storage'));
      return { success: true, user: loggedUser };
    }
  } catch (err) {
    console.error('Error checking user list:', err);
  }

  // 3. Fallback: Log in as standard normal user
  const normalUser = {
    email: cleanEmail,
    role: 'USER',
    loggedInAt: new Date().toISOString(),
  };
  localStorage.setItem('user', JSON.stringify(normalUser));
  window.dispatchEvent(new Event('storage'));
  return { success: true, user: normalUser };
};

export const logoutUser = () => {
  localStorage.removeItem('user');
  window.dispatchEvent(new Event('storage'));
};
