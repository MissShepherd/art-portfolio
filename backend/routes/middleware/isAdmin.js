const isAdmin = (req, res, next) => {
  // Assuming you store user info in req.user after authentication
  if (req.user && req.user.role === 'admin') {
    next(); // User is admin, proceed to the next middleware/route handler
  } else {
    return res.status(403).json({ message: 'Access denied. Admins only.' }); // Deny access if not admin
  }
};

module.exports = isAdmin;
