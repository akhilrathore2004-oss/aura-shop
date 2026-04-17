import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check local storage for mock logged-in user
    const mockUser = localStorage.getItem('mockUser');
    if (mockUser) {
      setUser(JSON.parse(mockUser));
    }
  }, []);

  const login = (email, password) => {
    // Mock login logic
    const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userWithoutPass = { name: foundUser.name, email: foundUser.email };
      setUser(userWithoutPass);
      localStorage.setItem('mockUser', JSON.stringify(userWithoutPass));
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const register = (name, email, password) => {
    // Mock register logic
    const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    if (mockUsers.some(u => u.email === email)) {
      return { success: false, message: 'Email already exists' };
    }
    
    const newUser = { name, email, password };
    mockUsers.push(newUser);
    localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
    
    // Auto login after register
    const userWithoutPass = { name, email };
    setUser(userWithoutPass);
    localStorage.setItem('mockUser', JSON.stringify(userWithoutPass));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mockUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
