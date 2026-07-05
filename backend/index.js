import express from 'express'
import cors from 'cors'
import itemRoutes from './routes/itemRoutes.js'  // ← .js is required!

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())
app.use('/api/items', itemRoutes)   // ← / not ./

app.get('/', (req, res) => {
  res.json({ message: '🛒 Shopping Cart API is running!' })
})

app.listen(PORT, () => {
  console.log(`Server is running at port ${PORT}`)
})
