
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

// REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "applicant",
    });

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error.message);

    res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

// EMAIL & PASSWORD LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !user.password) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error.message);

    res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

// GOOGLE LOGIN
const googleLogin = async (req, res) => {
  try {
    console.log("GOOGLE LOGIN REQUEST RECEIVED");

    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        message: "Google credential is missing",
      });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID?.trim();

    if (!clientId) {
      return res.status(500).json({
        message: "Google Client ID missing in backend .env",
      });
    }

    console.log("Google Client ID configured:", !!clientId);

    // Verify Google ID Token
    const googleClient = new OAuth2Client(clientId);

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: clientId,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.sub) {
      return res.status(400).json({
        message: "Invalid Google account information",
      });
    }

    if (!payload.email_verified) {
      return res.status(401).json({
        message: "Google email is not verified",
      });
    }

    const email = payload.email.toLowerCase();

    // Find existing user
    let user = await User.findOne({ email });

    if (user) {
      // Check whether Google account is already linked
      if (user.googleId && user.googleId !== payload.sub) {
        return res.status(401).json({
          message: "Google account does not match this user",
        });
      }

      // Link Google account to existing user
      if (!user.googleId) {
        user.googleId = payload.sub;
        await user.save();
      }
    } else {
      // Create new applicant account
      user = await User.create({
        name: payload.name || "Google User",
        email,
        googleId: payload.sub,
        role: "applicant",
      });
    }

    // Generate JWT
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("GOOGLE LOGIN SUCCESS:", user.email);

    return res.json({
      message: "Google login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("GOOGLE LOGIN ERROR:", error.message);

    return res.status(401).json({
      message: error.message || "Google login failed",
    });
  }
};

// EXPORT CONTROLLERS
module.exports = {
  registerUser,
  loginUser,
  googleLogin,
};
