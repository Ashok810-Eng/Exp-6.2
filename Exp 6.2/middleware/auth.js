const jwt = require("jsonwebtoken")

module.exports = (req, res, next) => {
  const token = req.headers.authorization
  if (!token || !token.startsWith("Bearer "))
    return res.status(401).json({ error: "Unauthorized" })

  const jwtToken = token.split(" ")[1]
  try {
    const decoded = jwt.verify(jwtToken, "secretkey")
    req.user = decoded
    next()
  } catch {
    res.status(403).json({ error: "Forbidden" })
  }
}
