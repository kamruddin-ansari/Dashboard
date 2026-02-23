import express from 'express'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from '../middleware/auth.js'
import mockDb from '../db/mockDatabase.js'

const router = express.Router()

router.use(authenticateToken)

router.get('/', async (req, res) => {
  try {
    const tasks = await mockDb.getUserTasks(req.user.id)
    res.json(tasks)
  } catch (error) {
    console.error('Get tasks error:', error)
    res.status(500).json({ message: 'Failed to fetch tasks' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const task = await mockDb.getTaskById(parseInt(req.params.id), req.user.id)
    if (!task) {
      return res.status(404).json({ message: 'Task not found' })
    }
    res.json(task)
  } catch (error) {
    console.error('Get task error:', error)
    res.status(500).json({ message: 'Failed to fetch task' })
  }
})

router.post('/', [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim(),
  body('priority').isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  body('status').isIn(['pending', 'completed']).withMessage('Invalid status'),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  const { title, description, priority, status } = req.body

  try {
    const task = await mockDb.createTask(req.user.id, title, description || '', priority, status)
    res.status(201).json(task)
  } catch (error) {
    console.error('Create task error:', error)
    res.status(500).json({ message: 'Failed to create task' })
  }
})

router.put('/:id', [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim(),
  body('priority').isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  body('status').isIn(['pending', 'completed']).withMessage('Invalid status'),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  const { title, description, priority, status } = req.body

  try {
    const task = await mockDb.updateTask(parseInt(req.params.id), req.user.id, title, description || '', priority, status)
    if (!task) {
      return res.status(404).json({ message: 'Task not found' })
    }
    res.json(task)
  } catch (error) {
    console.error('Update task error:', error)
    res.status(500).json({ message: 'Failed to update task' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await mockDb.deleteTask(parseInt(req.params.id), req.user.id)
    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' })
    }
    res.json({ message: 'Task deleted successfully' })
  } catch (error) {
    console.error('Delete task error:', error)
    res.status(500).json({ message: 'Failed to delete task' })
  }
})

export default router
