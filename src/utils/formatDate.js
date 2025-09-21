/**
 * Format tanggal ISO menjadi format yang lebih mudah dibaca
 * @param {string} isoDate - Tanggal dalam format ISO
 * @returns {string} - Tanggal yang sudah diformat
 */
export const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

/**
 * Format tanggal ISO menjadi format singkat
 * @param {string} isoDate - Tanggal dalam format ISO
 * @returns {string} - Tanggal yang sudah diformat singkat
 */
export const formatShortDate = (isoDate) => {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

export default formatDate;