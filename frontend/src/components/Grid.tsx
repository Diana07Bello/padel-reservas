import React from 'react';

export interface TimeSlot {
  startTime: number;
  endTime: number;
  status: 'Available' | 'Reserved';
}

interface GridProps {
  slots: TimeSlot[];
  onBookSlot: (startTime: number) => void;
  loading?: boolean;
}

export const Grid: React.FC<GridProps> = ({ slots, onBookSlot, loading }) => {
  if (loading) {
    return <div className="text-center py-8 text-gray-500">Cargando disponibilidad...</div>;
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Grilla de Horarios (06:00 - 23:00)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {slots.map((slot) => {
          const isAvailable = slot.status === 'Available';
          return (
            <div
              key={slot.startTime}
              className={`p-4 rounded-lg border flex flex-col justify-between items-center transition-all ${
                isAvailable
                  ? 'bg-green-50 border-green-200 hover:bg-green-100'
                  : 'bg-red-50 border-red-200 opacity-75 cursor-not-allowed'
              }`}
            >
              <span className="font-semibold text-gray-800">
                {String(slot.startTime).padStart(2, '0')}:00 - {String(slot.endTime).padStart(2, '0')}:00
              </span>
              <span
                className={`my-2 text-xs font-bold px-2 py-1 rounded ${
                  isAvailable ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                }`}
              >
                {isAvailable ? 'Disponible' : 'Reservado'}
              </span>
              {isAvailable ? (
                <button
                  onClick={() => onBookSlot(slot.startTime)}
                  className="mt-2 w-full bg-indigo-600 text-white text-sm py-1.5 px-3 rounded hover:bg-indigo-700 transition-colors shadow"
                >
                  Confirmar Reserva
                </button>
              ) : (
                <span className="text-xs text-gray-500 mt-2 font-medium">Ocupado</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
