import jwt from "jsonwebtoken";
const secret = "yash";

export function setUser(user) {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
    },
    secret
  );
}
export function getUser(token) {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return res.status(500).json({ err_message: err.message });
  }
}

//Stateful authentication
// const sessionToUserMap = new Map();
// export function setUser(id, user) {
//   sessionToUserMap.set(id, user);
// }
// export function getUser(id) {
//   return sessionToUserMap.get(id);
// }
