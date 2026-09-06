import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const readUsers = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem('hotel_users') || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem('hotel_users');
    return [];
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // localStorage dan foydalanuvchini yuklash
    const savedUser = localStorage.getItem('hotel_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('hotel_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Saqlangan foydalanuvchilarni tekshirish
        const users = readUsers();
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
          const userData = { ...foundUser };
          delete userData.password;
          setUser(userData);
          localStorage.setItem('hotel_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Email yoki parol noto\'g\'ri'));
        }
      }, 800);
    });
  };

  const register = (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = readUsers();

        // Email mavjudligini tekshirish
        if (users.find(u => u.email === userData.email)) {
          reject(new Error('Bu email allaqachon ro\'yxatdan o\'tgan'));
          return;
        }

        const newUser = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          password: userData.password,
          createdAt: new Date().toISOString(),
          bookings: [],
        };

        users.push(newUser);
        localStorage.setItem('hotel_users', JSON.stringify(users));

        const userDataClean = { ...newUser };
        delete userDataClean.password;
        setUser(userDataClean);
        localStorage.setItem('hotel_user', JSON.stringify(userDataClean));

        resolve(userDataClean);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hotel_user');
  };

  const updateProfile = (updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('hotel_user', JSON.stringify(updatedUser));

        // Umumiy foydalanuvchilar ro'yxatini ham yangilash
        const users = readUsers();
        const idx = users.findIndex(u => u.id === user.id);
        if (idx !== -1) {
          users[idx] = { ...users[idx], ...updates };
          localStorage.setItem('hotel_users', JSON.stringify(users));
        }

        resolve(updatedUser);
      }, 500);
    });
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
