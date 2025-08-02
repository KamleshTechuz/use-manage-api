import express from 'express';
import Auth from './Auth';
import Profile from './Profile';
import Users from './Users';

const router = express.Router();
router.use('/auth', Auth);
router.use('/profile', Profile);
router.use('/users', Users);

// This one has to be the last route at any point
router.use('*', (req, res) => {
  res.withError('NOT_AVAILABLE', 404);
});

export default router;
