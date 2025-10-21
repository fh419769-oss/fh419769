
import React, { useState, useMemo } from 'react';
import type { Intention } from '../types';

interface IntentionsProps {
  intentions: Intention[];
  addIntention: (intention: Omit<Intention, 'id' | 'date'>) => void;
}

const Intentions: React.FC<IntentionsProps> = ({ intentions, addIntention }) => {
  const [person, setPerson] = useState('');
  const [time, setTime] = useState<'8:00 AM' | '7:00 PM'>('8:00 AM');
  const [payment, setPayment] = useState(0);
  const [filter, setFilter] = useState<'all' | '8:00 AM' | '7:00 PM'>('all');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!person) {
      setError('Por favor, ingrese por quién es la intención.');
      return;
    }
    addIntention({ person, time, payment });
    setSuccess('Intención registrada exitosamente.');
    setPerson('');
    setTime('8:00 AM');
    setPayment(0);
  };

  const filteredIntentions = useMemo(() => {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
    const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];

    return intentions.filter(i => {
        const intentionDate = new Date(i.date);
        const firstDay = new Date(firstDayOfMonth);
        const lastDay = new Date(lastDayOfMonth);
        
        const inMonth = intentionDate >= firstDay && intentionDate <= lastDay;
        if (!inMonth) return false;

        if (filter === 'all') return true;
        return i.time === filter;
    });
  }, [filter, intentions]);

  const exportToWord = () => {
    let content = `
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: 'Times New Roman', Times, serif; font-size: 12pt; }
            h1 { font-size: 16pt; text-align: center; }
            h2 { font-size: 14pt; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid black; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body>
          <h1>Intenciones del Mes - Parroquia San Isidro Labrador</h1>
          <h2>Horario: ${filter === 'all' ? 'Todos' : filter}</h2>
          <table>
            <tr>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Intención por</th>
              <th>Aporte</th>
            </tr>`;
    
    filteredIntentions.forEach(i => {
      content += `
            <tr>
              <td>${new Date(i.date).toLocaleDateString('es-MX')}</td>
              <td>${i.time}</td>
              <td>${i.person}</td>
              <td>$${i.payment.toFixed(2)}</td>
            </tr>`;
    });
    
    content += `
          </table>
        </body>
      </html>
    `;
    
    const blob = new Blob([content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `intenciones_${filter}_${new Date().toISOString().split('T')[0]}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
      <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Añadir Intención</h2>
        
        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4" role="alert">{error}</div>}
        {success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4" role="alert">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Intención por</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="text" value={person} onChange={e => setPerson(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Ej: Familia Pérez" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Horario</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <select value={time} onChange={e => setTime(e.target.value as any)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
              <option value="8:00 AM">8:00 AM</option>
              <option value="7:00 PM">7:00 PM</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Aporte ($)</label>
            {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
            <input type="number" value={payment} min="0" onChange={e => setPayment(parseFloat(e.target.value))} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium">
            Guardar Intención
          </button>
        </form>
      </div>

      <div className="md:col-span-3 bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Intenciones del Mes</h2>
          <button onClick={exportToWord} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium">Exportar a Word</button>
        </div>
        <div className="flex gap-2 mb-4">
          <button onClick={() => setFilter('all')} className={`px-3 py-1 text-sm rounded-full ${filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}>Todas</button>
          <button onClick={() => setFilter('8:00 AM')} className={`px-3 py-1 text-sm rounded-full ${filter === '8:00 AM' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}>8:00 AM</button>
          <button onClick={() => setFilter('7:00 PM')} className={`px-3 py-1 text-sm rounded-full ${filter === '7:00 PM' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'}`}>7:00 PM</button>
        </div>
        <div className="h-96 overflow-y-auto pr-2">
            {filteredIntentions.length > 0 ? (
                <ul className="space-y-3">
                    {filteredIntentions.map(i => (
                        <li key={i.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
                            <div>
                                <p className="font-semibold text-slate-800">{i.person}</p>
                                <p className="text-sm text-slate-500">{new Date(i.date).toLocaleDateString('es-MX')} - {i.time}</p>
                            </div>
                            <p className="font-semibold text-slate-700">${i.payment.toFixed(2)}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-slate-500 text-center mt-8">No hay intenciones para este horario en el mes actual.</p>
            )}
        </div>
      </div>
      {/* FIX: Removed unsupported `style jsx` block. */}
    </div>
  );
};

export default Intentions;
