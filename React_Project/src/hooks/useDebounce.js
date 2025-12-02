import { useEffect, useState } from "react";

/**
 * Custom hook that returns a debounced value.
 * Helpful to delay expensive tasks (like filtering) until the user stops typing.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delay);

    // Cleanup shows how to cancel timers when dependencies change or on unmount.
    return () => clearTimeout(id);
  }, [value, delay]);

  return debouncedValue;
}

