import { type Ref, ref, watch } from 'vue';

export function useDebounce<T>(value: Ref<T>, delay: number = 300): Ref<T> {
  const debouncedValue = ref(value.value) as Ref<T>;
  let timeout: NodeJS.Timeout;

  watch(
    value,
    newValue => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        debouncedValue.value = newValue;
      }, delay);
    },
    { immediate: true }
  );

  return debouncedValue;
}

export function useDebouncedFunction<T extends (...args: any[]) => any>(
  func: T,
  delay: number = 300
): T {
  let timeout: NodeJS.Timeout;

  return ((...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      func(...args);
    }, delay);
  }) as T;
}

export function useSearchDebounce(initialValue: string = '', delay: number = 300) {
  const searchQuery = ref(initialValue);
  const debouncedSearchQuery = useDebounce(searchQuery, delay);
  const isSearching = ref(false);

  watch(searchQuery, () => {
    isSearching.value = true;
  });

  watch(debouncedSearchQuery, () => {
    isSearching.value = false;
  });

  const clearSearch = () => {
    searchQuery.value = '';
  };

  return {
    searchQuery,
    debouncedSearchQuery,
    isSearching,
    clearSearch,
  };
}
