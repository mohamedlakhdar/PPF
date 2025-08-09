import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All cart routes require authentication
router.use(authenticateToken);

router.get('/', (req, res) => {
  res.json({ message: 'Get cart endpoint - coming soon' });
});

router.post('/add', (req, res) => {
  res.json({ message: 'Add to cart endpoint - coming soon' });
});

router.put('/update/:itemId', (req, res) => {
  res.json({ message: 'Update cart item endpoint - coming soon' });
});

router.delete('/remove/:itemId', (req, res) => {
  res.json({ message: 'Remove cart item endpoint - coming soon' });
});

router.delete('/clear', (req, res) => {
  res.json({ message: 'Clear cart endpoint - coming soon' });
});

export default router;