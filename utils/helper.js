const getFutureDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);

  return date;
};
const getPastDate = (days) => {
  const date = new Date();
  date.setDate(date.getDate() - days);

  return date;
};
export { getFutureDate, getPastDate };
