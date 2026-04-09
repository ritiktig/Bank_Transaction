const express = require('express');
const cookiesParser = require('cookie-parser')
const routes = require('./Routes/auth.routes')
const app = express();
app.use(express.json())
app.use(cookiesParser())
app.use('/api/auth',routes)


module.exports = app;