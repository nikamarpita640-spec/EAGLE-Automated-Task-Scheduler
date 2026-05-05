const router     = require('express').Router()
const auth       = require('../middleware/auth')
const WeeklyTask = require('../models/WeeklyTask')

// Sync (upsert) tasks for a week
router.post('/sync', auth, async (req, res) => {
  try {
    const { weekKey, tasks } = req.body
    const doc = await WeeklyTask.findOneAndUpdate(
      { userId: req.user._id, weekKey },
      { tasks, updatedAt: new Date() },
      { upsert: true, new: true }
    )
    res.json({ success: true, doc })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
})

// Get tasks for a week
router.get('/:weekKey', auth, async (req, res) => {
  try {
    const doc = await WeeklyTask.findOne({ userId: req.user._id, weekKey: req.params.weekKey })
    res.json(doc || null)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
})

// Get all past weeks (for history / summary)
router.get('/', auth, async (req, res) => {
  try {
    const docs = await WeeklyTask.find({ userId: req.user._id }).sort({ weekKey: -1 }).limit(12)
    res.json(docs)
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
})

// Save weekly summary
router.patch('/:weekKey/summary', auth, async (req, res) => {
  try {
    await WeeklyTask.findOneAndUpdate(
      { userId: req.user._id, weekKey: req.params.weekKey },
      { summary: req.body.summary },
      { upsert: true }
    )
    res.json({ success: true })
  } catch (e) {
    res.status(500).json({ message: e.message })
  }
})

module.exports = router
