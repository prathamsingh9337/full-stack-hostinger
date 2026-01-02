import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState(" ")

  useEffect(() => {
    fetch("/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => {
        console.error("ERROR FETCHING DATA FROM SERVER", err)
      })
  }, [])

  return (
    <>
      <h1>Welcome to chai code frontend</h1>
      <h3>data: {message}</h3>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
