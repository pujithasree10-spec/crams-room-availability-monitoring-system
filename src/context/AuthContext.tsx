import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, UserRole } from '../types';
import { dbService } from '../services/db';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  isAdmin: boolean;
  loginAsStudent: (email?: string, name?: string) => void;
  loginAsAdmin: (email?: string, name?: string) => void;
  logout: () => void;
  switchRole: (newRole: UserRole) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: 'student',
  isAdmin: false,
  loginAsStudent: () => {},
  loginAsAdmin: () => {},
  logout: () => {},
  switchRole: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => dbService.getCurrentUser());

  useEffect(() => {
    dbService.setCurrentUser(user);
  }, [user]);

  const loginAsStudent = (email = 'student@vitap.ac.in', name = 'Student User') => {
    const studentUser: User = {
      uid: `student-${Date.now()}`,
      email,
      displayName: name,
      role: 'student',
      regNumber: '22BCE1024',
      department: 'SCOPE'
    };
    setUser(studentUser);
  };

  const loginAsAdmin = (email = 'admin@crams.edu', name = 'Dr. Registrar Admin') => {
    const adminUser: User = {
      uid: `admin-${Date.now()}`,
      email,
      displayName: name,
      role: 'admin',
      department: 'Academic Affairs'
    };
    setUser(adminUser);
  };

  const logout = () => {
    setUser(null);
  };

  const switchRole = (newRole: UserRole) => {
    if (newRole === 'admin') {
      loginAsAdmin();
    } else {
      loginAsStudent();
    }
  };

  const role = user?.role || 'student';
  const isAdmin = role === 'admin';

  return (
    <AuthContext.Provider value={{ user, role, isAdmin, loginAsStudent, loginAsAdmin, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
