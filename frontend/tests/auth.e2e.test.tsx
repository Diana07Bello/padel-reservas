import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React, { useState } from 'react';

// Simple mock component representing Auth UI for testing per T011
const MockAuthComponent = ({ onAuthSuccess }: { onAuthSuccess: (token: string) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('All fields are required');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setError('');
    onAuthSuccess('mock-jwt-token');
  };

  return (
    <div>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      {error && <div data-testid="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          data-testid="email-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          data-testid="password-input"
        />
        <button type="submit" data-testid="submit-btn">
          {isLogin ? 'Login' : 'Register'}
        </button>
      </form>
      <button onClick={() => setIsLogin(!isLogin)} data-testid="toggle-mode">
        Switch to {isLogin ? 'Register' : 'Login'}
      </button>
    </div>
  );
};

describe('Auth UI Tests', () => {
  it('renders login form by default and validates empty fields', async () => {
    const handleSuccess = vi.fn();
    render(<MockAuthComponent onAuthSuccess={handleSuccess} />);

    expect(screen.getByText('Login')).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('submit-btn'));

    expect(screen.getByTestId('error-message')).toHaveTextContent('All fields are required');
    expect(handleSuccess).not.toHaveBeenCalled();
  });

  it('allows successful login/register submission with valid input', async () => {
    const handleSuccess = vi.fn();
    render(<MockAuthComponent onAuthSuccess={handleSuccess} />);

    fireEvent.change(screen.getByTestId('email-input'), { target: { value: 'user@example.com' } });
    fireEvent.change(screen.getByTestId('password-input'), { target: { value: 'password123' } });

    fireEvent.click(screen.getByTestId('submit-btn'));

    await waitFor(() => {
      expect(handleSuccess).toHaveBeenCalledWith('mock-jwt-token');
    });
  });
});
