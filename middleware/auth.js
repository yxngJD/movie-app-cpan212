module.exports = (req, res, next) => {
  if (req.session && req.session.user) return next();
  req.flash('error', 'Please log in first.');
  res.redirect('/login');
};
