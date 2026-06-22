const express = require('express');
const { saveMetadata } = require('../services/metadata-storage');
const { validateMetadata } = require('../validators/metadata.validator');

const router = express.Router();

router.post('/api/metadata', async (request, response, next) => {
  const errors = validateMetadata(request.body);

  if (errors.length > 0) {
    response.status(400).json({
      error: 'Metadata inválida',
      details: errors,
    });
    return;
  }

  try {
    await saveMetadata(request.body);

    response.status(201).json({
      message: 'Metadata guardada correctamente',
      path: 'storage/metadata.json',
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
