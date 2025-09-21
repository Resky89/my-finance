// Data dummy untuk transaksi
export const transactions = [
  {
    id: 1,
    userId: 1,
    type: "income",
    category: "salary",
    amount: 5000000,
    description: "Gaji bulanan",
    date: "2023-09-01T08:00:00Z"
  },
  {
    id: 2,
    userId: 1,
    type: "expense",
    category: "food",
    amount: 150000,
    description: "Makan siang",
    date: "2023-09-02T12:30:00Z"
  },
  {
    id: 3,
    userId: 2,
    type: "expense",
    category: "transportation",
    amount: 50000,
    description: "Bensin",
    date: "2023-09-03T15:45:00Z"
  },
  {
    id: 4,
    userId: 3,
    type: "income",
    category: "freelance",
    amount: 2000000,
    description: "Proyek freelance",
    date: "2023-09-05T10:15:00Z"
  },
  {
    id: 5,
    userId: 1,
    type: "expense",
    category: "utilities",
    amount: 300000,
    description: "Tagihan listrik",
    date: "2023-09-10T09:30:00Z"
  },
  {
    id: 6,
    userId: 4,
    type: "expense",
    category: "shopping",
    amount: 500000,
    description: "Belanja bulanan",
    date: "2023-09-12T16:20:00Z"
  },
  {
    id: 7,
    userId: 2,
    type: "income",
    category: "bonus",
    amount: 1000000,
    description: "Bonus kuartal",
    date: "2023-09-15T14:00:00Z"
  },
  {
    id: 8,
    userId: 5,
    type: "expense",
    category: "entertainment",
    amount: 200000,
    description: "Tiket bioskop",
    date: "2023-09-18T19:45:00Z"
  },
  {
    id: 9,
    userId: 3,
    type: "expense",
    category: "health",
    amount: 350000,
    description: "Obat-obatan",
    date: "2023-09-20T11:30:00Z"
  },
  {
    id: 10,
    userId: 1,
    type: "income",
    category: "investment",
    amount: 750000,
    description: "Dividen saham",
    date: "2023-09-25T08:45:00Z"
  }
];

export const categories = {
  income: ["salary", "freelance", "bonus", "investment", "other"],
  expense: ["food", "transportation", "utilities", "shopping", "entertainment", "health", "education", "other"]
};

export default transactions;