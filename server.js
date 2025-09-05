const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const playerState = require('./playerState');
const emitter = require('./updateEmitter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get('/watch/:id', (req, res) => {
  const playerId = req.params.id;

  // Timeout fallback in case no update arrives
  const timeout = setTimeout(() => {
    res.json({ id: playerId, status: 'idle', x: 0, y: 0, timestamp: Date.now() });
  }, 30000);

  emitter.once(`update:${playerId}`, data => {
    clearTimeout(timeout);
    res.json(data);
  });
});

app.post('/move', (req, res) => {
  const { id, x, y, status } = req.body;
  const updated = playerState.updatePlayer(id, { x, y, status, timestamp: Date.now() });
  emitter.emit(`update:${id}`, updated);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});