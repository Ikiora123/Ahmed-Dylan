
import React, { useState, useEffect } from 'react';
import { UserProfile } from './types';
import Registration from './components/Registration';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('aventurier_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleRegister = (newUser: UserProfile) => {
    localStorage.setItem('aventurier_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
      localStorage.setItem('aventurier_user', JSON.stringify(updatedUser));
      setUser(updatedUser);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {!user ? (
        <Registration onRegister={handleRegister} />
      ) : (
        <Dashboard user={user} onUpdateUser={handleUpdateUser} />
      )}
    </div>
  );
};

export default App;
