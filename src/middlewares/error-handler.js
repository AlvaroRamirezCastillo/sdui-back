function errorHandler(error, _request, response, _next) {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    response.status(400).json({ error: 'El body contiene JSON inválido' });
    return;
  }

  console.error(error);
  response.status(500).json({ error: 'Error interno del servidor' });
}

module.exports = errorHandler;
