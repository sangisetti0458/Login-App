const express = require("express")
const jwt = require("jsonwebtoken")
const bodyParser = require("body-parser")
const cors = require("cors")

const authenticateToken = require("./middleware")

const app = express()

app.use(cors())
app.use(bodyParser.json())

const key = "457fheedd4"

const PORT = 5000


app.post("/login", (req, res) => {

  const { username, password } = req.body

  const user = {
    id: 1,
    username: username
  }

  if (username === "admin" && password === "admin") {

    const token = jwt.sign(user, key, { expiresIn: "30m" })

    res.status(200).json({
      token: token,
      message: "Login successful"
    })

  } else {

    res.status(401).json({
      message: "Invalid credentials"
    })

  }

})


app.get("/welcome", authenticateToken, (req, res) => {

  res.json({
    message: "Welcome to protected route",
    user: req.user
  })

})


app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`)

})