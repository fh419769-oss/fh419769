
import React, { useState, useMemo } from 'react';
import type { Receipt } from '../types';
import { SearchIcon } from './icons';

interface ReceiptSearchProps {
  receipts: Receipt[];
  updateReceipt: (id: string, newPayment: number) => void;
}

const ReceiptSearch: React.FC<ReceiptSearchProps> = ({ receipts, updateReceipt }) => {
  const [searchType, setSearchType] = useState<'id' | 'celebration' | 'person'>('id');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
  const [paymentToAdd, setPaymentToAdd] = useState(0);
  const [updateMessage, setUpdateMessage] = useState('');

  const filteredReceipts = useMemo(() => {
    if (!searchTerm) return [];
    const term = searchTerm.toLowerCase();
    return receipts.filter(r => {
      if (searchType === 'id') return r.id.toLowerCase().includes(term);
      if (searchType === 'celebration') return r.celebration.toLowerCase().includes(term);
      if (searchType === 'person') return r.personName.toLowerCase().includes(term);
      return false;
    });
  }, [searchTerm, searchType, receipts]);

  const handleSelectReceipt = (receipt: Receipt) => {
    setSelectedReceipt(receipt);
    setPaymentToAdd(0);
    setUpdateMessage('');
  };

  const handleAddPayment = () => {
    if (selectedReceipt && paymentToAdd > 0) {
      const remaining = selectedReceipt.totalCost - selectedReceipt.downPayment;
      if (paymentToAdd > remaining) {
        setUpdateMessage('El pago no puede exceder el saldo restante.');
        return;
      }
      updateReceipt(selectedReceipt.id, paymentToAdd);
      setUpdateMessage(`Pago de $${paymentToAdd} añadido exitosamente.`);
      
      const updatedReceipt = receipts.find(r => r.id === selectedReceipt.id);
      if(updatedReceipt) setSelectedReceipt(updatedReceipt);

      setPaymentToAdd(0);
    }
  };

  const calculateRemaining = (receipt: Receipt) => receipt.totalCost - receipt.downPayment;

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Consultar Recibos</h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
        <select value={searchType} onChange={e => setSearchType(e.target.value as any)} className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 md:w-1/4">
          <option value="id">Por Folio de Recibo</option>
          <option value="celebration">Por Celebración</option>
          <option value="person">Por Nombre</option>
        </select>
        <div className="relative flex-grow">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
          <input
            type="text"
            placeholder="Escribe para buscar..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="block w-full py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 pl-10 pr-3"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 h-96 overflow-y-auto pr-2">
          {filteredReceipts.length > 0 ? (
            <ul className="space-y-3">
              {filteredReceipts.map(r => (
                <li key={r.id} onClick={() => handleSelectReceipt(r)} className={`p-4 rounded-lg cursor-pointer transition-all ${selectedReceipt?.id === r.id ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 hover:bg-slate-200'}`}>
                  <p className="font-bold">Folio: {r.id}</p>
                  <p className="text-sm">{r.personName}</p>
                  <p className="text-sm">{r.celebration}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 mt-4">No se encontraron resultados.</p>
          )}
        </div>

        <div className="md:col-span-2">
          {selectedReceipt ? (
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Folio: {selectedReceipt.id}</h3>
                    <p className="text-slate-600">{selectedReceipt.personName}</p>
                  </div>
                   {calculateRemaining(selectedReceipt) <= 0 ? (
                     <span className="px-3 py-1 text-sm font-semibold text-green-800 bg-green-200 rounded-full">PAGADO</span>
                   ) : (
                     <span className="px-3 py-1 text-sm font-semibold text-orange-800 bg-orange-200 rounded-full">NO ESTA LIQUIDADO</span>
                   )}
              </div>

              <div className="mt-6 border-t border-slate-200 pt-6 grid grid-cols-2 gap-4 text-sm">
                <div><strong className="block text-slate-500">Celebración:</strong> {selectedReceipt.celebration}</div>
                <div><strong className="block text-slate-500">Fecha y Hora:</strong> {selectedReceipt.date} a las {selectedReceipt.time}</div>
                <div><strong className="block text-slate-500">Lugar:</strong> {selectedReceipt.place}</div>
                <div><strong className="block text-slate-500">Costo Total:</strong> ${selectedReceipt.totalCost.toFixed(2)}</div>
                <div><strong className="block text-slate-500">Total Abonado:</strong> ${selectedReceipt.downPayment.toFixed(2)}</div>
                <div className={`font-bold ${calculateRemaining(selectedReceipt) > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  <strong className="block text-slate-500 font-medium">Saldo Restante:</strong> ${calculateRemaining(selectedReceipt).toFixed(2)}
                </div>
              </div>

              {calculateRemaining(selectedReceipt) > 0 && (
                <div className="mt-6 border-t border-slate-200 pt-6">
                  <h4 className="text-md font-semibold text-slate-700">Añadir Pago</h4>
                  {updateMessage && <p className="text-sm text-green-600 my-2">{updateMessage}</p>}
                  <div className="flex items-center gap-4 mt-2">
                    {/* FIX: Replaced unsupported `style jsx` with Tailwind classes. */}
                    <input
                      type="number"
                      min="0"
                      max={calculateRemaining(selectedReceipt)}
                      value={paymentToAdd}
                      onChange={e => setPaymentToAdd(parseFloat(e.target.value))}
                      className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button onClick={handleAddPayment} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium">Abonar</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-300">
              <p className="text-slate-500">Seleccione un recibo para ver los detalles</p>
            </div>
          )}
        </div>
      </div>
       {/* FIX: Removed unsupported `style jsx` block. */}
    </div>
  );
};

export default ReceiptSearch;
