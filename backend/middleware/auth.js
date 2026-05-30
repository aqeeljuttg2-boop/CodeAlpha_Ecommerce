const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json("Access Denied: No Token Provided!");
  }

  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET || "codealphasecretkey");
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json("Invalid or Expired Token!");
  }
};

const verifyAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json("Access Denied: Authentication required!");
  }
  if (req.user.role !== "admin") {
    return res.status(403).json("Access Denied: Admins only!");
  }
  next();
};

module.exports = { verifyToken, verifyAdmin };
