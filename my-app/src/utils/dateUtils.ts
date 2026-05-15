export const formatDate = (isoString: string): string => {
  return new Date(isoString).toLocaleString();
};

export const getHour = (isoString: string): number => {
  return new Date(isoString).getHours();
};
