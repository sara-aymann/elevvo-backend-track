const http = require('http');
const server = http.createServer((req, res) => {
// Set the default response type to JSON
res.setHeader('Content-Type', 'application/json');
// Routing logic based on the requested URL
if (req.url === '/' && req.method === 'GET') {
res.statusCode = 200;
res.end(JSON.stringify({ message: "Welcome to the Elevvo API"
}));
}
else if (req.url === '/api/users' && req.method === 'GET') {
const users = [
{ id: 1, name: "Ali", role: "Developer" },
{ id: 2, name: "Sara", role: "Designer" }
];
res.statusCode = 200;
res.end(JSON.stringify(users));
}
else if (req.url === '/api/health' && req.method === 'GET') {
 res.statusCode = 200;
    res.end(JSON.stringify({
      status: "OK",
      timestamp: new Date().toISOString()
    }));
  }



else {
// Handle 404 Not Found
res.statusCode = 404;
res.end(JSON.stringify({ error: "Route not found" }));
}
});
server.listen(3000, () => console.log('Server active on port 3000'));