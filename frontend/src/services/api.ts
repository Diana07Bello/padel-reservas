const API_BASE_URL = 'http://localhost:5000/api';

export const getToken = (): string | null => {
  return localStorage.getItem('padel_token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('padel_token', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('padel_token');
};

interface RequestOptions extends RequestInit {
  requiresAuth?: boolean;
}

export const apiRequest = async <T>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
  const { requiresAuth = false, headers = {}, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string>),
  };

  if (requiresAuth) {
    const token = getToken();
    if (token) {
      finalHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: finalHeaders,
    ...rest,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'An unexpected error occurred');
  }

  return data as T;
};
