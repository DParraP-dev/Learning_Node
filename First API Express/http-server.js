const http = require('node:http') // protocolo HTTP

const desiredPort = process.env.PORT ?? 2000


const proccesRequest = (req, res) => {
    if (req.url === '/') {
        res.statusCode = 200
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.end ('Mi primer request handler HTTP con Node.js')
    }
}
const server = http.createServer(proccesRequest)


server.listen(desiredPort, () => {
    console.log(`server listening on port http://localhost:${desiredPort}`)
})

