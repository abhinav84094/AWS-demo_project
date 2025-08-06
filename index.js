const express = require('express');
const ip = require('ip');


PORT=3003

app = express();

app.get('/', (req, res) => {
  return res.json({
    message: 'Welcome to the demo server!',
    ipAddress: ip.address(),
    port: PORT,
  });
});


const response = {
    "message": 'Hello from the demo server!',
    "ipAddress": ip.address()
}

app.get('/ping', (req, res) => {
    return res.json({
        message: 'Welcome to the PING server! ----- Hello PING PONG SERVEr',
        ipAddress: ip.address(),
        port: PORT,
    });
});






app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});