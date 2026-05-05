export const capitalize = (s) =>
  s.length === 0 ? '' : s[0].toUpperCase() + s.slice(1).toLowerCase();

export const reverter = (s) => s.split('').reverse().join('');
