const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8000;
const directoryName = path.join(__dirname, 'backend', 'core', 'templates');

const requestHandler = (request, response) => {
    let filePath = path.join(directoryName, request.url === '/' ? 'index.html' : request.url);
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            response.writeHead(404);
            response.end('File not found', 'utf-8');
        } else {
            response.writeHead(200, { 'Content-Type': 'text/html' });
            response.end(content, 'utf-8');
        }
    });
};

const server = http.createServer(requestHandler);

server.listen(port, (err) => {
    if (err) {
        return console.log('something bad happened', err);
    }
    console.log('Server is listening on http://localhost:' + port);
    const { exec } = require('child_process');
    exec('start http://localhost:' + port);
});
