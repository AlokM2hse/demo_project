import { useMemo } from 'react';

export function useColors() {
  const colors = useMemo(() => ({
    primary: '#05396C',   // dark blue
    gray100: '#F3F4F6',   // gray-100
    gray300: '#D1D5DB',   // gray-300
    white: '#FFFFFF',      // white
    text: '#1F2937',      // gray-800 (text black)
    red500: '#EF4444',        // red-500 (text red)
  }), []);

  return colors;
}
