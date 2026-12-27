/**
 * Translates technical error messages into friendly UI messages
 * adhering to Constitution Principle V / VII.
 */
export const getFriendlyErrorMessage = (rawError: string): string => {
  if (!rawError) return 'Ocurrió un error inesperado.';

  if (rawError.includes('UNIQUE constraint failed') || rawError.includes('La cancha ya fue reservada')) {
    return 'La cancha ya fue reservada en este horario por otro usuario. Por favor elija otro horario.';
  }

  if (rawError.includes('Solo se puede tener una reserva activa')) {
    return 'Ya tienes una reserva activa. Debes cancelarla antes de realizar otra.';
  }

  if (rawError.includes('al menos 24 horas')) {
    return 'Las cancelaciones deben realizarse con al menos 24 horas de anticipación.';
  }

  if (rawError.includes('Invalid email or password')) {
    return 'Correo electrónico o contraseña incorrectos.';
  }

  if (rawError.includes('Email is already registered')) {
    return 'Este correo electrónico ya está registrado.';
  }

  // Fallback
  return rawError;
};
