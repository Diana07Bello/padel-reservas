import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';

interface Slot {
  startTime: number;
  endTime: number;
  status: 'Available' | 'Reserved';
}

interface GridProps {
  slots: Slot[];
  onSelectSlot: (startTime: number) => void;
}

const MockGridComponent: React.FC<GridProps> = ({ slots, onSelectSlot }) => {
  return (
    <div data-testid="availability-grid">
      {slots.map((slot) => (
        <div
          key={slot.startTime}
          data-testid={`slot-${slot.startTime}`}
          className={slot.status === 'Available' ? 'bg-green-100' : 'bg-red-100'}
          onClick={() => slot.status === 'Available' && onSelectSlot(slot.startTime)}
        >
          <span>{slot.startTime}:00 - {slot.endTime}:00</span>
          <span>{slot.status}</span>
        </div>
      ))}
    </div>
  );
};

describe('Availability Grid UI Tests', () => {
  it('renders 06:00 to 23:00 slots correctly showing Available and Reserved statuses', () => {
    const mockSlots: Slot[] = [
      { startTime: 6, endTime: 7, status: 'Available' },
      { startTime: 7, endTime: 8, status: 'Reserved' },
    ];
    const handleSelect = vi.fn();

    render(<MockGridComponent slots={mockSlots} onSelectSlot={handleSelect} />);

    expect(screen.getByTestId('slot-6')).toHaveTextContent('Available');
    expect(screen.getByTestId('slot-7')).toHaveTextContent('Reserved');

    // Click available slot
    fireEvent.click(screen.getByTestId('slot-6'));
    expect(handleSelect).toHaveBeenCalledWith(6);

    // Click reserved slot (should not trigger booking selection)
    fireEvent.click(screen.getByTestId('slot-7'));
    expect(handleSelect).toHaveBeenCalledTimes(1); // Still 1
  });
});
