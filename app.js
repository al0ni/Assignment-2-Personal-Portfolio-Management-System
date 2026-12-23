const express = require('express')
const profileRoutes = require('./routes/profileRoutes')

const app = express()

app.use(express.json({
  strict: false,
  verify(req, res, buffer) {
    req.emptyBody = buffer.length === 0
  }
}))

app.use('/api/profiles', profileRoutes)

app.use(function (req, res, next) {
  next({ status: 404, publicMessage: 'Route not found' })
})

app.use(function (error, req, res, next) {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body' })
  }

  if (error instanceof URIError && error.status === 400) {
    return res.status(404).json({ error: 'Profile not found' })
  }

  if (error.publicMessage) {
    return res.status(error.status).json({ error: error.publicMessage })
  }

  res.status(500).json({ error: 'Internal server error' })
})

app.listen(3000, function () {
  console.log('Server running at http://localhost:3000')
})

