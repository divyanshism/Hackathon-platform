// testServer.js
const express = require('express');
const app = express();

const router = express.Router();

router.get('/test', (req, res) => {
  res.send('✅ Test route from studentRoutes works!');
});

app.use('/api/student', router);

app.listen(5000, () => {
  console.log('🚀 Test server running at http://localhost:5000');
});

