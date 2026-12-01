const cors_anywhere = require('cors-anywhere');
const host = 'localhost';
const port = 8080;



// Create the proxy server
const server = cors_anywhere.createServer({                 //start the server using ==> #node ./src/cors-proxy.js  (use individual cmd)
  originWhitelist: [], // Allow all origins
  requireHeaders: [], // No special headers required
  removeHeaders: ['cookie', 'cookie2'], // Remove cookies
});

 

server.listen(port, host, () => {
  console.log(`CORS Anywhere proxy is running on ${host}:${port}`);   //After server starting It will displayed in the terminal.
});