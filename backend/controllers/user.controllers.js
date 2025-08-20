import { newUserValidator,userLoginValidator } from "../validators/user.validators.js";
import { createUser, findUserByEmail, generateToken, validatePassword } from "../services/user.service.js";

const UserSignup = async (req, res) => {
  try {
    const { name, email, password, role = "user" } = req.body; // did this because its user signup route
    const ValidateData = newUserValidator.safeParse({
      name,
      email,
      password,
      role,
    });
    if (!ValidateData.success)
      return res
        .status(400)
        .json({ success: false, message: "Signup Data Invalid" });

      await createUser({name,email,password,role});
    
    res.status(200).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }
    res.status(500).json({ success: false, error: error.message || "Internal Server Error" });
  }
};

const UserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const ValidateData = userLoginValidator.safeParse({ email, password });
    if (!ValidateData.success) {
      return res
        .status(400)
        .json({ success: false, message: "Login Data Invalid" });
    }

    const FoundUser = await findUserByEmail(email);

    if (!FoundUser) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await validatePassword(password, FoundUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(FoundUser._id)

    res.status(200).json({
      success: true,
      token: token,
      user: {
        id: FoundUser._id,
        name: FoundUser.name,
        email: FoundUser.email,
        role: FoundUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message || "Internal Server Error" });
  }
};

export { UserSignup, UserLogin };
