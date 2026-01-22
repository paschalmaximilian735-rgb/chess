export const getCharacter = (file: number): string => {
  if (file < 0 || file > 7) return "";
  return String.fromCharCode(97 + file);
};
