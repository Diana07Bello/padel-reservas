import React, { useEffect, useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { Auth } from './pages/Auth';
import { MyBookings } from './pages/MyBookings';
//import { CourtSelector, Court } from './components/CourtSelector';
import { CourtSelector, type Court } from './components/CourtSelector';
import { Grid, type TimeSlot } from './components/Grid';
//import { Grid, TimeSlot } from './components/Grid';
import { apiRequest, removeToken } from './services/api';
import { getFriendlyErrorMessage } from './services/errorOverlay';

export function App() {
  const { isAuthenticated, loading: authLoading, login, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'explore' | 'bookings'>('explore');
  const [courts, setCourts] = useState<Court[]>([]);
  const [selectedCourtId, setSelectedCourtId] = useState<number | null>(null);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [gridLoading, setGridLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  useEffect(() => {
    if (isAuthenticated) {
      apiRequest<Court[]>('/courts')
        .then((data) => {
          setCourts(data);
          if (data.length > 0) setSelectedCourtId(data[0].id);
        })
        .catch((err) => setError(getFriendlyErrorMessage(err.message)));
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && selectedCourtId && date) {
      setGridLoading(true);
      apiRequest<TimeSlot[]>(`/reservations?courtId=${selectedCourtId}&date=${date}`)
        .then((data) => setSlots(data))
        .catch((err) => setError(getFriendlyErrorMessage(err.message)))
        .finally(() => setGridLoading(false));
    }
  }, [isAuthenticated, selectedCourtId, date]);

  const handleBookSlot = async (startTime: number) => {
    setError('');
    setSuccess('');
    try {
      await apiRequest('/reservations', {
        method: 'POST',
        requiresAuth: true,
        body: JSON.stringify({ courtId: selectedCourtId, date, startTime }),
      });
      setSuccess('¡Reserva confirmada con éxito!');
      // Refresh slots
      const data = await apiRequest<TimeSlot[]>(`/reservations?courtId=${selectedCourtId}&date=${date}`);
      setSlots(data);
    } catch (err: any) {
      setError(getFriendlyErrorMessage(err.message));
    }
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Cargando aplicación...</div>;
  }

  if (!isAuthenticated) {
    return <Auth onLoginSuccess={login} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-indigo-600 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between h-16 items-center">
          <div className="flex items-center space-x-6">
            <h1 className="text-white text-xl font-bold">Pádel Reservas</h1>
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                activeTab === 'explore' ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'
              }`}
            >
              Explorar Canchas
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                activeTab === 'bookings' ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-500'
              }`}
            >
              Mis Reservas
            </button>
          </div>
          <div>
            <button
              onClick={logout}
              className="bg-indigo-700 text-white text-sm font-medium py-2 px-4 rounded-md hover:bg-indigo-800 transition-colors"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 text-red-700 text-sm rounded shadow">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4 text-green-700 text-sm rounded shadow">
            {success}
          </div>
        )}

        {activeTab === 'bookings' ? (
          <MyBookings />
        ) : (
          <div>
            <CourtSelector
              courts={courts}
              selectedCourtId={selectedCourtId}
              onSelectCourt={setSelectedCourtId}
            />

            <div className="mb-6 bg-white p-4 rounded-lg shadow flex items-center space-x-4">
              <label htmlFor="date-picker" className="font-medium text-gray-700">Fecha de reserva:</label>
              <input
                id="date-picker"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <Grid slots={slots} onBookSlot={handleBookSlot} loading={gridLoading} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
