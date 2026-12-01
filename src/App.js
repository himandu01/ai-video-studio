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

      <hr />
      <h2>✨ Create Your Video</h2>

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

      <button onClick={() => window.open(
        'https://huggingface.co/spaces/JCisHERE/wan2-2-i2v-v3',
        '_blank',
        'noopener,noreferrer'
      )}>
        🚀 Open Wan 2.2 Demo
      </button>

      <hr />
      <h2>📁 Upload Generated Video</h2>
      <p>Upload the video downloaded from Wan 2.2.</p>
      <input type="file" accept="video/*" onChange={uploadVideo} />

      {videoURL && (
        <div>
          <h2>🎥 Your Video Preview</h2>
          <video src={videoURL} controls style={{ width: '100%', maxWidth: '500px' }} />
          <br />
          <a href={videoURL} download="my-ai-video.mp4">
            <button>⬇️ Download Video</button>
          </a>
        </div>
      )}

      <hr />
      <h2>💳 Monthly Subscription Plans</h2>
      <p>Proposed plans. Payments are not active yet.</p>

      <h3>Free Plan - ₹0/month</h3>
      <p>Explore the available demo and video preview features.</p>

      <h3>Basic Plan - ₹199/month</h3>
      <p>Proposed plan. Not available for purchase yet.</p>

      <h3>Pro Plan - ₹499/month</h3>
      <p>Proposed plan. Not available for purchase yet.</p>

      <hr />
      <h2>About Us</h2>
      <p>AI Video Studio helps users explore AI video creation tools and preview videos generated through external services.</p>

      <hr />
      <h2>Contact Us</h2>
      <p>A verified support contact will be published here before paid services are launched.</p>

      <hr />
      <h2>Privacy Policy</h2>
      <p>This website provides access to an external AI video demo. Third-party services may process information and uploaded content according to their own privacy policies. Do not upload private or sensitive photos. Paid subscriptions are not currently available.</p>

      <hr />
      <h2>Terms and Conditions</h2>
      <p>Use this website lawfully. Upload only content that you own or have permission to use. AI video generation is provided through an external third-party demo. Its availability and terms may change. Paid plans are not currently active.</p>

      <hr />
      <h2>Refund and Cancellation Policy</h2>
      <p>No payments or paid subscriptions are currently accepted. Refund and cancellation terms will be published before paid subscriptions are launched.</p>
    </div>
  );
}