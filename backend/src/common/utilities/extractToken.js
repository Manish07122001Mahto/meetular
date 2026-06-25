export const extractToken = (req, cookieName = 'MSID') => {
  const authHeader = req.headers['authorization'];

  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.replace(/^Bearer\s+/, '');
  }
  if (req.cookies?.[cookieName]) {
    return req.cookies[cookieName];
  }

  return null;
};
