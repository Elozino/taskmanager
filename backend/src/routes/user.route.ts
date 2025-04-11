import { deleteUser, getAllUsers, getUserById } from '../controllers/user.controller';
import express from 'express';
import { adminOnly, protect } from '../middlewares/auth.middleware';
const router = express.Router()

router.get("/", protect, adminOnly, getAllUsers)
router.get("/:id", protect, getUserById)
router.delete("/:id", protect, adminOnly, deleteUser)

export default router;