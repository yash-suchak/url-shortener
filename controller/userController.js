import User from "../model/users.js";
import { v4 as uuidv4 } from "uuid";
import { setUser } from "../service/auth.js";

export const handleUserSignup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = await User.create({
      name,
      email,
      password,
    });
    return res.redirect("/URL");
  } catch (err) {
    return res.status(500).json({
      message: "Something went wrong",
      erR_message: err.message,
    });
  }
};

export const handleUserLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({
    email,
    password,
  });
  if (!user)
    return res.render("login", {
      error: "Invalid username or password",
    });
  // const sessionId = uuidv4();
  // setUser(sessionId, user);
  // res.cookie("uid", sessionId);
  console.log(user);
  const token = setUser(user);
  res.cookie("uid", token);
  return res.redirect("/URL");
};
