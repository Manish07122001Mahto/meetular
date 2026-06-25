export const setAuthCookie = (res, token) => {
  res.cookie('MSID', token, {
    httpOnly: true,
    secure: process.env.NODE_SERVER_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: process.env.NODE_SERVER_ENV === 'production' ? 'none' : 'lax',
  });
};

export const clearAuthCookie = (res) => {
  res.clearCookie('MSID', {
    httpOnly: true,
    secure: process.env.NODE_SERVER_ENV === 'production',
    sameSite: process.env.NODE_SERVER_ENV === 'production' ? 'none' : 'lax',
  });
};
