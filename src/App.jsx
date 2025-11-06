import { useState } from 'react'
import MuxPlayer from '@mux/mux-player-react'
import './App.css'

function App() {
  const [videoUrl, setVideoUrl] = useState('')
  const [currentUrl, setCurrentUrl] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setCurrentUrl(videoUrl)
  }

  return (
    <div className="app">
      <h1>Mux Player Test</h1>
      <p className="subtitle">Test if external video URLs work with Mux Player</p>

      <form onSubmit={handleSubmit} className="url-form">
        <input
          type="text"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="Enter video URL (e.g., https://example.com/video.mp4)"
          className="url-input"
        />
        <button type="submit" className="load-button">
          Load Video
        </button>
      </form>

      {currentUrl && (
        <div className="player-container">
          <h2>Current URL: {currentUrl}</h2>
          <MuxPlayer
            src={currentUrl}
            metadata={{
              video_title: "External Video Test",
            }}
            streamType="on-demand"
            controls
            autoPlay={false}
            style={{ width: '100%', maxWidth: '900px' }}
          />
        </div>
      )}

      {!currentUrl && (
        <div className="placeholder">
          <p>Enter a video URL above and click "Load Video" to test</p>
        </div>
      )}
    </div>
  )
}

export default App
