import { Router } from 'express'
import {
  getCurrentUser,
  login,
  logout,
  register,
} from '../controllers/authController.js'
import { authenticate } from '../middleware/authenticate.js'
import { requireDatabase } from '../middleware/requireDatabase.js'
import { csrfProtect, getCsrfToken } from '../middleware/csrf.js'

const router = Router()

router.get('/csrf', getCsrfToken)
router.post('/register', requireDatabase, csrfProtect, register)
router.post('/login', requireDatabase, csrfProtect, login)
router.post('/logout', requireDatabase, authenticate, csrfProtect, logout)
router.get('/me', requireDatabase, authenticate, getCurrentUser)

export default router
