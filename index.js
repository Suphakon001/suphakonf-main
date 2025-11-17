const http = require('http')
const fs = require('fs')
const url = require('url')

const IndexPage = fs.readFileSync(`${__dirname}/templates/index.html`)
const Product1Page = fs.readFileSync(`${__dirname}/templates/product1.html`)
const Product2Page = fs.readFileSync(`${__dirname}/templates/product2.html`)
const Product3Page = fs.readFileSync(`${__dirname}/templates/product3.html`)

const server = http.createServer((req, res) => {
  const { pathname, query } = url.parse(req.url, true)

  if (pathname === '/' || pathname === '/home') {
    res.end(IndexPage)

  } else if (pathname === '/product') {
    if (query.id === '1') {
      res.end(Product1Page)
    } else if (query.id === '2') {
      res.end(Product2Page)
    } else if (query.id === '3') {
      res.end(Product3Page)
    } else {
      res.writeHead(404)
      res.end('<h1>Product Not Found</h1>')
    }
  } else {
    res.writeHead(404)
    res.end('<h1>Page Not Found</h1>')
  }
})

server.listen(8080, 'localhost', () => {
  console.log('Server is listening on port 8080')
})
