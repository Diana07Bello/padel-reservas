import React, { useEffect, useState } from 'react';
import { apiRequest } from '../services/api';

interface Reservation {
  id: number;
  court_name: string;
  reservation_date: string;
  start_time: number;
  end_time: number;
}

export const MyBookings: React.FC = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await apiRequest<Reservation[]>('/reservations/me', { requiresAuth: true });
      setReservations(data);
    } catch (err: any) {
      setError(err.message || 'Error al cargar las reservas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id: number) => {
    if (!window.confirm('¿Está seguro de cancelar esta reserva?')) return;
    setError('');
    setSuccess('');

    try {
      await apiRequest(`/reservations/${id}`, {
        method: 'DELETE',
        requiresAuth: true,
      });
      setSuccess('Reserva cancelada exitosamente.');
      fetchBookings();
    } catch (err: any) {
      setError(err.message || 'No se pudo cancelar la reserva (verifique la regla de 24 horas).');
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-500">Cargando mis reservas...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Mis Reservas y Historial</h2>

      {error && <div className="mb-4 bg-red-50 border-l-4 border-red-400 p-4 text-red-700 text-sm">{error}</div>}
      {success && <div className="mb-4 bg-green-50 border-l-4 border-green-400 p-4 text-green-700 text-sm">{success}</div>}

      {reservations.length === 0 ? (
        <p className="text-gray-500 bg-white p-6 rounded-lg shadow">No tienes reservas registradas.</p>
      ) : (
        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {reservations.map((res) => (
              <li key={res.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                <div>
                  <p className="text-lg font-medium text-indigo-600">{res.court_name}</p>
                  <p className="text-sm text-gray-500">
                    Fecha: <span className="font-semibold text-gray-700">{res.reservation_date}</span> | Horario: <span className="font-semibold text-gray-700">{String(res.start_time).padStart(2, '0')}:00 - {String(res.end_time).padStart(2, '0')}:00</span>
                  </p>
                </div>
                <div>
                  <button
                    onClick={() => handleCancel(res.id)}
                    className="bg-red-600 text-white text-xs font-semibold py-2 px-3 rounded hover:bg-red-700 transition-colors"
                  >
                    Cancelar Reserva
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
