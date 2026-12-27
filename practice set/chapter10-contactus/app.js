// core module
const path = require('path');

// external module
const express = require('express');

// local module
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');
const rootDir = require('./utils/utils/path-Utils');

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(homeRouter);
app.use(contactRouter);

// Yeh sab routes ke bilkul baad hona chahiye
app.use((req, res, next) => {
  console.log('404 hit for:', req.url);
  res.sendFile(path.join(rootDir, 'views', '404.html'));
});

const port = 3002;
app.listen(port, () => {
  console.log(`server running at address http://localhost:${port}`);
});