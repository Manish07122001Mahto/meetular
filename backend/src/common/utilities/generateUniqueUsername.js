import { findByUsername } from '../repositories/user/user.repository.js';

export const generateUniqueUsername = async (fullName) => {
  // Clean the full name (remove spaces, special chars)
  const base = fullName?.replace(/\s+/g, '') || 'user';
  let username = base;
  let attempt = 0;

  while (true) {
    // Add a suffix only if attempt > 0
    const suffix = attempt > 0 ? String(attempt).padStart(2, '0') : '';
    username = `${base}${suffix}`;

    const existingUser = await findByUsername(username);
    if (!existingUser) {
      return username;
    }

    attempt++;
    if (attempt > 9999) {
      throw new Error('Unable to generate unique username, please try again');
    }
  }
};
