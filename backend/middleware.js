const jwt = require("jsonwebtoken")

const key = "457fheedd4"

function authenticateToken(req, res, next) {

  const authHeader = req.headers["authorization"]

  const token = authHeader && authHeader.split(" ")[1]

  if (!token) {
    return res.status(401).json({ message: "Token required" })
  }

  jwt.verify(token, key, (err, user) => {

    if (err) {
      return res.status(403).json({ message: "Invalid token" })
    }

    req.user = user

    next()

  })

}

module.exports = authenticateToken