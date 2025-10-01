export const SortByPrice = (arr) => [...arr].sort((a, b) => a.price - b.price);
export const SortByDate = (arr) => [...arr].sort((a, b) => new Date(a.date) - new Date(b.date));
export const SortByTitle = (arr) => [...arr].sort((a, b) => a.title.localeCompare(b.title));
export const applySort = (arr, sortFunction) => sortFunction(arr);