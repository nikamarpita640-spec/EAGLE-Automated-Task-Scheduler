const router = require('express').Router()
const jwt    = require('jsonwebtoken')
const User   = require('../models/User')

const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'eagle_secret', { expiresIn: '30d' })

// SIGNUP
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields are required' })
    if (await User.findOne({ email }))
      return res.status(400).json({ message: 'Email already registered' })
    const user = await User.create({ name, email, password })
    res.status(201).json({ token: sign(user._id), user: { id:user._id, name:user.name, email:user.email } })
  } catch (e) {
    res.status(500).json({ message: 'Server error', error: e.message })
  }
})

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' })
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' })
    res.json({ token: sign(user._id), user: { id:user._id, name:user.name, email:user.email, country:user.country, language:user.language } })
  } catch (e) {
    res.status(500).json({ message: 'Server error', error: e.message })
  }
})

module.exports = router
