const express = require('express');
const healthRoute = require('./routes/health.route');
const getMetadataRoute = require('./routes/get-metadata.route');
const postMetadataRoute = require('./routes/post-metadata.route');
const cors = require('./middlewares/cors');
const errorHandler = require('./middlewares/error-handler');

const app = express();

app.use(cors);
app.use(express.json({ limit: '1mb' }));
app.use(healthRoute);
app.use(getMetadataRoute);
app.use(postMetadataRoute);
app.use(errorHandler);

module.exports = { app };
