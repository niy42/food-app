let timeoutId: NodeJS.Timeout;

export function debounceHandler(func: () => void, delay?: number) {
  if (timeoutId) clearTimeout(timeoutId);

  timeoutId = setTimeout(func, delay);
}
