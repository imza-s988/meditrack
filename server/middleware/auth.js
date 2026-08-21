const jwt = require("jsonwebtoken");

/**
 * TASK 4.1 - The guard that stands in front of every private route.
 *
 * Steps:
 *   1. Read the token from req.cookies.token.
 *   2. TASK 4.4 (optional): if there is no cookie, fall back to the
 *      "Authorization: Bearer <token>" header so Postman and mobile clients work.
 *   3. If there is still no token -> 401.
 *   4. jwt.verify(token, process.env.JWT_SECRET) inside try/catch.
 *   5. On success put { id, role } on req.user and call next().
 *   6. On failure -> 401 "Token invalid or expired".
 *
 * A middleware has exactly two endings: it calls next(), or it ends the response.
 */
function protect(req, res, next) {
  let token = req.cookies.token;
  const header = req.headers["authorization"];
  if (!token && header && header.startsWith("Bearer"))
    token = header.split(" ")[1];
  if (!token) {
    return res.status(401).json({ success: false, message: "no Token" })
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = { id: decoded.id, role: decoded.role };
    return next();
  }
  catch {
    return res.status(401).json({ message: "Invalid Token" })
  }
  // TODO (Task 4.1): read the token from the cookie
  // TODO (Task 4.4): fall back to the Bearer header
  // TODO (Task 4.1): verify, set req.user, call next()

  return res
    .status(500)
    .json({ msg: "protect() is not implemented yet - see Task 4.1" });
}

module.exports = protect;
