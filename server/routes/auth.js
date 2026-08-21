const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const User = require("../models/User");
const protect = require("../middleware/auth");

const router = express.Router();

/**
 * TASK 3.1 - One cookieOptions object, reused by register, login AND logout.
 * If clearCookie() is called with different options the browser keeps the cookie.
 *
 *   httpOnly : true
 *   secure   : true only in production
 *   sameSite : "lax" in development
 *   maxAge   : 7 days in MILLISECONDS
 */
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// TODO (Task 3.1): fill in the four properties


const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

// The response body carries the user only - never the token.
const publicUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
});

/**
 * TASK 3.2 - POST /api/auth/register
 *   - reject a duplicate email with 400
 *   - hash the password with bcrypt (10 rounds)
 *   - create the user
 *   - res.cookie("token", signToken(user), cookieOptions).status(201).json({ user: publicUser(user) })
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // TODO (Task 3.2)
    if (await User.findOne({ email }))
      return res.status(400).json({ msg: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hash,
      
    });

    res
      .cookie("token", signToken(user), cookieOptions)
      .status(201)
      .json({
        success: true,
        user: publicUser(user),
      });
  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});

/**
 * TASK 3.3 - POST /api/auth/login
 *   - findOne({ email }).select("+password")   <- required because select:false
 *   - bcrypt.compare
 *   - ONE message, "Invalid credentials", for both a wrong email and a wrong password
 *   - same three closing lines as register, but status 200
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    // TODO (Task 3.3)
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User is not registered, please register yourself",
      });
    }
    const compare = await bcrypt.compare(password, user.password);

    if (!compare) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    res
      .cookie("token", signToken(user), cookieOptions)
      .status(200)
      .json({ user: publicUser(user) });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

/**
 * TASK 4.2 - GET /api/auth/me   (protected)
 * Rebuilds the session after a hard refresh: 200 = restore, 401 = show /login.
 */
router.get("/me", protect, async (req, res) => {
  // TODO (Task 4.2)

  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ msg: "No user" });
  res.json({ user: publicUser(user) });
});

/**
 * TASK 4.3 - POST /api/auth/logout
 * Only the server can delete an HttpOnly cookie. Pass the SAME cookieOptions.
 */
router.post("/logout", (req, res) => {
  // TODO (Task 4.3)const logout = async (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({ success: true, message: "Logged out" });
});



/**
 * TASK 8.2 (BONUS) - POST /api/auth/forgot-password
 *   - always answer with the same generic message, whether or not the email exists
 *   - raw token: crypto.randomBytes(32).toString("hex")
 *   - store ONLY the sha256 hash of it, plus a 15 minute expiry
 *   - "email" the link by console.log-ing `${process.env.CLIENT_URL}/reset/${raw}`
 */
router.post("/forgot-password", async (req, res) => {

  // TODO (Task 8.2)

  try {
    const { email } = req.body;
    const generic = { msg: "If that email exists, a reset link was sent" };


    const user = await User.findOne({ email });
    if (!user) {
      return res.json(generic); // Security: same response even if user doesn't exist
    }
const rawToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
   user.resetTokenHash = resetTokenHash;
    user.resetTokenExpires = Date.now() + 15 * 60 * 1000;
    await user.save();
const resetUrl = `${process.env.CLIENT_URL}/reset/${rawToken}`;
    console.log(`Reset URL: ${resetUrl}`);
return res.json(generic);
  } catch (err) {
    return res.status(500).json({ success: false, msg: err.message });
  }
});


/**
 * TASK 8.3 (BONUS) - POST /api/auth/reset-password/:raw
 *   - hash req.params.raw and look the user up by resetTokenHash
 *   - the query must also require resetTokenExpires: { $gt: Date.now() }
 *   - re-hash the new password, then clear both reset fields
 */
router.post("/reset-password/:raw", async (req, res) => {
  // TODO (Task 8.3)

  try {
    const { password } = req.body;

    const resetTokenHash = crypto
      .createHash("sha256")
      .update(req.params.raw)
      .digest("hex");

    const user = await User.findOne({
      resetTokenHash,
      resetTokenExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ msg: "Invalid or expired reset token" });
    }

    user.password = await bcrypt.hash(password, 10);
    user.resetTokenHash = undefined;
    user.resetTokenExpires = undefined;
    await user.save();

    return res.status(200).json({ success: true, message: "Password reset successful" });
  } catch (err) {
    return res.status(500).json({ success: false, msg: err.message });
  }
});
module.exports = router;
