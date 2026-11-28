const http = require('http');

const port = 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  res.statusCode = 200;
  res.setHeader('Content-Type', "application/json");
  res.end(JSON.stringify({
    "message": url.searchParams.get("message") || ""
  }))
})

server.listen(port, () => {
  console.log(`сервер работает на порту ${port}`)
})