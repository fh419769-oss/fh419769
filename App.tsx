
import React from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import type { User, Receipt, Intention } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [users, setUsers] = useLocalStorage<User[]>('parroquia_users', []);
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('parroquia_currentUser', null);
  const [receipts, setReceipts] = useLocalStorage<Receipt[]>('parroquia_receipts', []);
  const [intentions, setIntentions] = useLocalStorage<Intention[]>('parroquia_intentions', []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleRegister = (newUser: User): boolean => {
    if (users.some(u => u.username === newUser.username)) {
      return false; // Username already exists
    }
    setUsers([...users, newUser]);
    return true;
  };
  
  const addReceipt = (newReceipt: Receipt): boolean => {
    if(receipts.some(r => r.id === newReceipt.id)) {
        return false; // Receipt with this ID already exists
    }
    setReceipts([...receipts, newReceipt]);
    return true;
  };

  const updateReceipt = (id: string, newPayment: number) => {
    setReceipts(receipts.map(r => {
      if(r.id === id) {
        return {
          ...r,
          downPayment: r.downPayment + newPayment,
          history: [...r.history, { date: new Date().toISOString().split('T')[0], amount: newPayment }]
        };
      }
      return r;
    }));
  };

  const addIntention = (intention: Omit<Intention, 'id'|'date'>) => {
    const newIntention: Intention = {
        ...intention,
        id: new Date().getTime().toString(),
        date: new Date().toISOString()
    }
    setIntentions([...intentions, newIntention]);
  };

  if (!currentUser) {
    return <Login onLogin={handleLogin} onRegister={handleRegister} users={users} />;
  }

  return (
    <Dashboard
      user={currentUser}
      onLogout={handleLogout}
      receipts={receipts}
      addReceipt={addReceipt}
      updateReceipt={updateReceipt}
      intentions={intentions}
      addIntention={addIntention}
    />
  );
};

export default App;
