function cors(_request, response, next) {
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader(
    'Access-Control-Allow-Methods',
    'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  );
  response.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization',
  );

  if (_request.method === 'OPTIONS') {
    response.sendStatus(204);
    return;
  }

  next();
}

module.exports = cors;
