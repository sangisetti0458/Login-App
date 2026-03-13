import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./App.css"

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = async () => {

    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: username,
        password: password
      })
    })

    const data = await response.json()

    if (response.status === 200) {

      localStorage.setItem("token", data.token)

      navigate("/welcome")

    } else {

      alert(data.message)

    }

  }

  return (

    <div className="login-container">

      <div className="login-box">

        <h2>Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

      </div>

    </div>

  )

}

export default Login