import { useState } from 'react'
import './App.css'

function App() {
  const [pregunta, setPregunta] = useState('')
  const [respuesta, setRespuesta] = useState('')
  const [cargando, setCargando] = useState(false)

  const consultarIA = async () => {
    if (!pregunta.trim()) return

    setCargando(true)
    setRespuesta('')

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b:free',
          messages: [
            {
              role: 'system',
              content:
                'Eres un orientador de trámites. Explica de forma sencilla los requisitos, documentos y pasos de los trámites. Si no estás seguro de un dato, indícalo claramente.',
            },
            {
              role: 'user',
              content: pregunta,
            },
          ],
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        console.log('Respuesta completa de OpenRouter:', data)
        throw new Error(
          data.error?.message ||
          data.error?.metadata?.raw ||
          'Error al consultar la IA'
        )
      }

      setRespuesta(data.choices[0].message.content)
    } catch (error) {
      setRespuesta(`Error: ${error.message}`)
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Orientador de Trámites</h1>
          <br />
        <p>Asistente inteligente para ayudarte con tus trámites</p>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>¿Qué trámite necesitas realizar?</h2>

          <p>
            Pregúntame sobre requisitos, documentos, pasos y procedimientos.
          </p>

          <div className="chat-box">
            <div className="message">
              👋 Hola, soy tu orientador de trámites.
              <br />
              ¿En qué trámite puedo ayudarte?
            </div>

            {respuesta && (
              <div className="message">
               👩 <strong>Orientador:</strong>
                <br />
                {respuesta}
              </div>
            )}

            <div className="input-area">
              <input
                type="text"
                value={pregunta}
                onChange={(e) => setPregunta(e.target.value)}
                placeholder="Escribe tu pregunta..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') consultarIA()
                }}
              />

              <button onClick={consultarIA} disabled={cargando}>
                {cargando ? 'Consultando...' : 'Enviar'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>Orientador de Trámites · Asistente con Inteligencia Artificial</p>
      </footer>
    </div>
  )
}

export default App