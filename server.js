const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/gettabledata', async (req, res) => {
  try {
    const response = await fetch('https://backend.jotish.in/backend_dev/gettabledata.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      return res.status(response.status).send('Backend fetch failed');
    }

    const data = await response.json(); // or .text() if backend is plain text
    res.send(data);
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, error: 'Server Error' });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});
