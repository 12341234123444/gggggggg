const players = {}; // Stores player data by ID

function getPlayer(id) {
  return players[id];
}

function updatePlayer(id, data) {
  players[id] = {
    id,
    x: data.x,
    y: data.y,
    status: data.status,
    timestamp: data.timestamp
  };
  return players[id];
}

module.exports = {
  getPlayer,
  updatePlayer
};