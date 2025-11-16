module.exports = function auth(allowedRoles) {
  return (req, res, next) => {
    const header = req.headers["authorization"];
    if (!header) {
      return res.status(401).json({ error: "Missing Authorization header" });
    }

    const role = header.replace("Role ", "").trim();

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({ error: `Role ${role} is not allowed` });
    }

    req.user = { role };
    next();
  };
};