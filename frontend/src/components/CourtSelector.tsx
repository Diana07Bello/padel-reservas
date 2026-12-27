import React from 'react';

export interface Court {
  id: number;
  name: string;
}

interface CourtSelectorProps {
  courts: Court[];
  selectedCourtId: number | null;
  onSelectCourt: (courtId: number) => void;
}

export const CourtSelector: React.FC<CourtSelectorProps> = ({
  courts,
  selectedCourtId,
  onSelectCourt,
}) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-medium text-gray-900 mb-3">Seleccione una Cancha (Catálogo Cerrado)</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {courts.map((court) => {
          const isSelected = court.id === selectedCourtId;
          return (
            <button
              key={court.id}
              onClick={() => onSelectCourt(court.id)}
              className={`p-4 rounded-lg border text-center font-medium transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {court.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
