import { useState, useCallback } from 'react';

// cycles through an array of values
export default function useCycle(array, initialIndex = 0) {
  const [index, setIndex] = useState(initialIndex);
  const cycle = useCallback(() => {
    setIndex(i => (i + 1) % array.length);
  }, [array.length]);
  return [array[index], cycle, index, setIndex];
}
