
import { useEffect, useState } from "react"

function BackendTest() {
  const [message, setMessage] = useState("Bağlantı kontrol ediliyor...")

  useEffect(() => {
    fetch("http://localhost:8080/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Sunucu yanıt vermedi")
        }
        return response.text()
      })
      .then((data) => setMessage(data))
      .catch((error) => {
        console.error(error)
        setMessage("Backend bağlantısı başarısız!")
      })
  }, [])

  return (
    <div>
      <h1>Backend Bağlantı Testi</h1>
      <p>{message}</p>
    </div>
  )
}

export default BackendTest
