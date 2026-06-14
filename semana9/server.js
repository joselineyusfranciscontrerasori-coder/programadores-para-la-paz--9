const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Servidor activo y funcionando');
    return;
  }

  if (req.url === '/estado') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      estado: 'Servidor funcionando',
      servicio: 'API comunitaria'
    }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Ruta no encontrada');
});

server.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});
