const router = require('express').Router()
const auth   = require('../middleware/auth')
const User   = require('../models/User')

router.get('/me', auth, (req, res) => {
  res.json({ user: req.user })
})

router.patch('/me', auth, async (req, res) => {
  try {
    const { name, country, language } = req.body
    const user = await User.findByIdAndUpdate(
      req.user._id, { name, country, language }, { new: true }
    ).select('-password')
    res.json({ user })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
})

module.exports = router
