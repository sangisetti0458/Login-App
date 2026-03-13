import { useEffect, useState } from "react"

function Welcome() {

  const [message, setMessage] = useState("")

  useEffect(() => {

    const token = localStorage.getItem("token")

    fetch("http://localhost:5000/welcome", {

      headers: {
        Authorization: `Bearer ${token}`
      }

    })
      .then(res => res.json())
      .then(data => {

        if (data.message) {
          setMessage(data.message)
        }

      })

  }, [])

  return (

    <div>

      <h1>{message}</h1>

    </div>

  )

}

export default Welcome