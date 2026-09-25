++++++++require('dotenv').config()
const express  = require('express')
const mongoose = require('mongoose')
const cors     = require('cors')

const authRoutes  = require('./routes/auth')
const taskRoutes  = require('./routes/tasks')
const userRoutes  = require('./routes/users')

const app = express()

app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
}))
app.use(express.json())

// Routes
app.use('/api/auth',  authRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/users', userRoutes)

app.get('/api/health', (_, res) => res.json({ status: 'Eagle backend running 🦅' }))

// Connect MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/eagle')
  .then(() => {
    console.log('✅ MongoDB connected')
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🦅 Eagle backend running on port ${process.env.PORT || 5000}`)
    )
  })
  .catch(err => { console.error('❌ MongoDB error:', err); process.exit(1) })
