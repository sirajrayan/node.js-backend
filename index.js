require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000

console.log("Loaded PORT =", process.env.PORT);


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/sir', (req, res) => {
  res.send('welcome to siraj server!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
