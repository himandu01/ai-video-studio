
const express = require('express');

const app = express();
const PORT = 3001;

app.use(express.json());

app.get('/api/status', (req, res) => {
  res.json({
    status: 'running',
    message: 'AI Video Studio Backend is ready!'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AI Video Studio server running on port ${PORT}`);
});
