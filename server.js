const http = require('http');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
  res.end('<!doctype html><html><head><title>Status</title></head><body style="font-family:sans-serif;text-align:center;margin-top:20vh"><h1>OK</h1><p>' + new Date().toISOString() + '</p></body></html>');
}).listen(port, () => console.log('listening', port));
