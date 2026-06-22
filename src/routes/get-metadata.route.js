const express = require('express');
const { readMetadata } = require('../services/metadata-storage');
const { resolveDataContext } = require('../services/data-context-resolver');

const router = express.Router();

router.get('/api/metadata', async (_request, response, next) => {
  try {
    const metadata = await readMetadata();
    response.json(resolveDataContext(metadata));
  } catch (error) {
    if (error.code === 'ENOENT') {
      response.status(404).json({ error: 'No existe metadata guardada' });
      return;
    }

    next(error);
  }
});

module.exports = router;
