
import React, { useState } from 'react';
import './style.css';

export default function App() {
  const [videoURL, setVideoURL] = useState('');

  function uploadVideo(event) {
    const file = event.target.files[0];

    if (file) {
      setVideoURL(URL.createObjectURL(file));
    }
  }

  return (
    <div className="container">
      <h1>🎬 AI Video Studio</h1>
      <p>Create amazing AI videos for free</p>

      <label>Enter Your Video Prompt</label>
      <textarea placeholder="Describe your video..." />

      <label>Choose Video Style</label>
      <select>
        <option>Realistic</option>
        <option>3D Animation</option>
        <option>Cartoon</option>
        <option>Anime</option>
        <option>Cinematic</option>
        <option>Fantasy</option>
      </select>

      <label>Aspect Ratio</label>
      <select>
        <option>9:16 - Shorts / Reels</option>
        <option>16:9 - YouTube</option>
        <option>1:1 - Square</option>
      </select>

      <label>Video Duration</label>
      <select>
        <option>5 Seconds</option>
        <option>10 Seconds</option>
      </select>

      <label>Upload Photo</label>
      <input type="file" accept="image/*" />

      <button
        onClick={() =>
          window.open(
            'https://huggingface.co/spaces/JCisHERE/wan2-2-i2v-v3',
            '_blank',
            'noopener,noreferrer'
          )
        }
      >
        🚀 Open Wan 2.2 Demo
      </button>

      <hr />

      <h2>📁 Upload Generated Video</h2>
      <p>Upload the video downloaded from Wan 2.2.</p>

      <input
        type="file"
        accept="video/*"
        onChange={uploadVideo}
      />

      {videoURL && (
        <div>
          <h2>🎥 Your Video Preview</h2>

          <video
            src={videoURL}
            controls
            style={{ width: '100%', maxWidth: '500px' }}
          />

          <br />

          <a href={videoURL} download="my-ai-video.mp4">
            <button>⬇️ Download Video</button>
          </a>
        </div>
      )}
    </div>
  );
}

