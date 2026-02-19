const express = require('express');
const app = express();
const port = process.env.PORT || 8000;
const name = "User";

app.get('/', (req, res) => {
  const message = `Welcome to EzShop from ${name}!`;
  res.send(message);
});

const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

module.exports = {app, server, name};