
import React, { useState } from 'react';
import type { User, Receipt, Intention } from '../types';
import { ChurchIcon, ReceiptIcon, SearchIcon, HandIcon, LogoutIcon } from './icons';
import PaymentForm from './PaymentForm';
import ReceiptSearch from './ReceiptSearch';
import Intentions from './Intentions';

interface DashboardProps {
  user: User;
  onLogout: () => void;
  receipts: Receipt[];
  addReceipt: (receipt: Receipt) => boolean;
  updateReceipt: (id: string, newPayment: number) => void;
  intentions: Intention[];
  addIntention: (intention: Omit<Intention, 'id' | 'date'>) => void;
}

type ActiveTab = 'register' | 'search' | 'intentions';

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, receipts, addReceipt, updateReceipt, intentions, addIntention }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('register');

  const tabs = [
    { id: 'register', label: 'Registrar Pago', icon: <ReceiptIcon className="w-5 h-5 mr-2" /> },
    { id: 'search', label: 'Consultar Recibos', icon: <SearchIcon className="w-5 h-5 mr-2" /> },
    { id: 'intentions', label: 'Intenciones', icon: <HandIcon className="w-5 h-5 mr-2" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <ChurchIcon className="h-8 w-8 text-indigo-600" />
              <h1 className="ml-3 text-2xl font-bold">Parroquia San Isidro Labrador</h1>
            </div>
            <div className="flex items-center">
              <span className="text-sm text-slate-600 mr-4">Bienvenido, {user.username}</span>
              <button onClick={onLogout} className="flex items-center text-sm text-slate-600 hover:text-indigo-600 transition-colors">
                <LogoutIcon className="w-5 h-5 mr-1" />
                Salir
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-6">
          <div className="border-b border-slate-200">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as ActiveTab)}
                  className={`${
                    activeTab === tab.id
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-all`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        <div>
          {activeTab === 'register' && <PaymentForm addReceipt={addReceipt} />}
          {activeTab === 'search' && <ReceiptSearch receipts={receipts} updateReceipt={updateReceipt} />}
          {activeTab === 'intentions' && <Intentions intentions={intentions} addIntention={addIntention} />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
