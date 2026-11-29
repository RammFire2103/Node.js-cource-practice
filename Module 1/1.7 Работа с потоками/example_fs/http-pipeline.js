const http = require('http');
const fs = require('fs');

const port = 3000;

const server = http.createServer((req, res) => {
	fs.createReadStream("sample-text.txt").pipe(res);
})

server.listen(port, () => {
  console.log(`server running at port: ${port}`)
})