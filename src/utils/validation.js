export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^\+?[\d\s-]{9,15}$/;
  return re.test(phone);
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateBooking = (booking) => {
  const errors = {};

  if (!booking.checkIn) {
    errors.checkIn = 'Kirish sanasini tanlang';
  }

  if (!booking.checkOut) {
    errors.checkOut = 'Chiqish sanasini tanlang';
  }

  if (booking.checkIn && booking.checkOut) {
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    if (checkOut <= checkIn) {
      errors.checkOut = 'Chiqish sanasi kirish sanasidan keyin bo\'lishi kerak';
    }
  }

  if (!booking.guests || booking.guests < 1) {
    errors.guests = 'Kamida 1 mehmon bo\'lishi kerak';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateLoginForm = (data) => {
  const errors = {};

  if (!data.email) {
    errors.email = 'Email kiriting';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Noto\'g\'ri email format';
  }

  if (!data.password) {
    errors.password = 'Parol kiriting';
  } else if (!validatePassword(data.password)) {
    errors.password = 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegisterForm = (data) => {
  const errors = {};

  if (!validateName(data.name)) {
    errors.name = 'Ism kamida 2 ta belgidan iborat bo\'lishi kerak';
  }

  if (!data.email) {
    errors.email = 'Email kiriting';
  } else if (!validateEmail(data.email)) {
    errors.email = 'Noto\'g\'ri email format';
  }

  if (!data.phone) {
    errors.phone = 'Telefon raqam kiriting';
  } else if (!validatePhone(data.phone)) {
    errors.phone = 'Noto\'g\'ri telefon raqam';
  }

  if (!data.password) {
    errors.password = 'Parol kiriting';
  } else if (!validatePassword(data.password)) {
    errors.password = 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak';
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Parollar mos kelmaydi';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validatePaymentForm = (data) => {
  const errors = {};

  if (!data.cardNumber || data.cardNumber.replace(/\s/g, '').length !== 16) {
    errors.cardNumber = 'Karta raqami 16 ta raqamdan iborat bo\'lishi kerak';
  }

  if (!data.cardHolder || data.cardHolder.trim().length < 2) {
    errors.cardHolder = 'Karta egasining ismini kiriting';
  }

  if (!data.expiryDate || !/^\d{2}\/\d{2}$/.test(data.expiryDate)) {
    errors.expiryDate = 'Amal qilish muddatini kiriting (OO/YY)';
  }

  if (!data.cvv || !/^\d{3,4}$/.test(data.cvv)) {
    errors.cvv = 'CVV kodini kiriting';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
