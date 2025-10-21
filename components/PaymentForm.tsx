
import React, { useState } from 'react';
import type { Receipt } from '../types';
import { suggestCelebrations } from '../services/geminiService';
import { PlusIcon } from './icons';

interface PaymentFormProps {
  addReceipt: (receipt: Receipt) => boolean;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ addReceipt }) => {
  const [id, setId] = useState('');
  const [personName, setPersonName] = useState('');
  const [celebration, setCelebration] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState('Templo Parroquial');
  const [totalCost, setTotalCost] = useState(0);
  const [downPayment, setDownPayment] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const handleGetSuggestions = async () => {
    setLoadingSuggestions(true);
    const result = await suggestCelebrations();
    setSuggestions(result);
    setLoadingSuggestions(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!id || !personName || !celebration || !date || !time) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    
    if (totalCost < downPayment) {
        setError('El costo total no puede ser menor que el abono inicial.');
        return;
    }

    const newReceipt: Receipt = {
      id,
      personName,
      celebration,
      date,
      time,
      place,
      totalCost,
      downPayment,
      history: [{ date: new Date().toISOString().split('T')[0], amount: downPayment }],
    };

    const added = addReceipt(newReceipt);
    if (added) {
      setSuccess(`Recibo #${id} registrado exitosamente.`);
      // Reset form
      setId('');
      setPersonName('');
      setCelebration('');
      setDate('');
      setTime('');
      setPlace('Templo Parroquial');
      setTotalCost(0);
      setDownPayment(0);
      setSuggestions([]);
    } else {
      setError(`El número de recibo #${id} ya existe.`);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Registrar Nuevo Pago</h2>
      
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4" role="alert">{error}</div>}
      {success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4" role="alert">{success}</div>}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700">Número de Recibo (Folio)</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="text" value={id} onChange={e => setId(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-700">Nombre del Solicitante</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="text" value={personName} onChange={e => setPersonName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-700">Celebración</label>
            <div className="flex items-center space-x-2">
                {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
                <input type="text" value={celebration} onChange={e => setCelebration(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
                <button type="button" onClick={handleGetSuggestions} className="mt-1 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 text-sm" disabled={loadingSuggestions}>
                    {loadingSuggestions ? '...' : 'Sugerir'}
                </button>
            </div>
            {suggestions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                    {suggestions.map(s => <button key={s} type="button" onClick={() => setCelebration(s)} className="px-2 py-1 bg-slate-200 text-slate-700 rounded-full text-xs hover:bg-slate-300">{s}</button>)}
                </div>
            )}
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-700">Fecha</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-700">Hora</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="time" value={time} onChange={e => setTime(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
        </div>
        
        <div>
            <label className="block text-sm font-medium text-slate-700">Lugar</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="text" value={place} onChange={e => setPlace(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700">Costo Total ($)</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="number" value={totalCost} min="0" onChange={e => setTotalCost(parseFloat(e.target.value))} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
        </div>

        <div>
            <label className="block text-sm font-medium text-slate-700">Abono Inicial ($)</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="number" value={downPayment} min="0" onChange={e => setDownPayment(parseFloat(e.target.value))} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
        </div>
        
        <div className="md:col-span-2 text-right">
            <button type="submit" className="inline-flex items-center justify-center px-6 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                <PlusIcon className="w-5 h-5 mr-2"/>
                Registrar Pago
            </button>
        </div>
      </form>
      {/* FIX: Removed unsupported `style jsx` block. */}
    </div>
  );
};

export default PaymentForm;
