
import express from 'express';
import { placingOrder, placeOrderStripe } from '../controllers/order.controller.js';

// import userAuth from '../middleware/user.auth.js';
import adminAuth from '../middleware/admin.auth.js';
import userAuth from '../middleware/user.auth.js';

const router = express.Router();

router.post('/place', userAuth, placingOrder);
router.post('/stripe', userAuth, placeOrderStripe);

export default router;