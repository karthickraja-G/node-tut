const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("welcome to home page");
  }
  if (req.url === "/about") {
    res.end("here is short histroy");
  }
  res.end(`
  <h1>Oops!</h1>
  <p>we cant seem to find the page you are looking for</p>
  <a href='/'>back Home</a>`);
  // res.end();
});

server.listen(5000);
