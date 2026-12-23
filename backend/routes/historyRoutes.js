import { Router } from 'express'
import { createSnapshot, getHistory } from '../controllers/historyController.js'

const router = Router()

router.get('/', getHistory)
router.post('/', createSnapshot)

export default router
