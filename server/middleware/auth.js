import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token topilmadi. Iltimos, tizimga kiring',
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (
      process.env.ADMIN_FALLBACK_MODE === 'true' &&
      decoded.id === 'fallback-admin' &&
      decoded.role === 'admin'
    ) {
      req.user = {
        id: 'fallback-admin',
        name: 'South Hotel Admin',
        email: (process.env.ADMIN_EMAIL || 'admin@southhotel.uz').toLowerCase(),
        phone: '+998901234567',
        role: 'admin',
      };
      return next();
    }

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Foydalanuvchi topilmadi',
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Hisobingiz bloklangan',
      });
    }

    req.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({
      success: false,
      message: 'Yaroqsiz token. Qayta tizimga kiring',
    });
  }
};

export const adminMiddleware = async (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin huquqi kerak',
    });
  }
  next();
};
