const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");


const {
  registerUser,
  loginUser,
  logoutUser,
} = require("../controllers/auth.controller");


// ================= AUTH ROUTES =================

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Logout (add token to blacklist)
router.post("/logout", logoutUser);


// ================= PROTECTED ROUTES =================

// Profile (protected)
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Protected route access granted",
        user: req.user,
    });
});


module.exports = router;