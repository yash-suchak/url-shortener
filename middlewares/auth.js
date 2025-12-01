import { getUser } from "../service/auth.js";

export async function restrictToLoggedInUsers(req, res, next) {
  const userUid = req.cookies?.uid;

  if (!userUid)
    return res.render("login", {
      error: "Please login first to access the page",
    });
  const user = getUser(userUid);
  console.log("user ", user);
  if (!user) return res.redirect("/login");

  req.user = user;
  next();
}

export async function checkAuth(req, res, next) {
  const userUid = req.cookies?.uid;
  const user = getUser(userUid);

  req.user = user;
  next();
}
