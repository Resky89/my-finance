/**
 * Format angka menjadi format mata uang Rupiah
 * @param {number} amount - Jumlah uang yang akan diformat
 * @returns {string} - String dalam format mata uang Rupiah
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export default formatCurrency;