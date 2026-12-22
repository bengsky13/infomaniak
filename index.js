const http = require('node:http');

const port = Number(process.env.PORT || 3000);

const server = http.createServer((_request, response) => {
  response.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
  response.end('Hello world from Node.js\n');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Hello-world server listening on port ${port}`);
});
