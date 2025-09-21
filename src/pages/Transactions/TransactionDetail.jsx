import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { transactions } from "../../data/transactions";
import formatCurrency from "../../utils/formatCurrency";
import formatDate from "../../utils/formatDate";
import { useTheme } from "../../hooks/useTheme";


const TransactionDetail = () => {
  const { id } = useParams();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  useTheme(); // Initialize theme context without destructuring unused variable

  useEffect(() => {
    // Simulasi pengambilan data transaksi berdasarkan ID
    const foundTransaction = transactions.find((t) => t.id === parseInt(id));
    setTransaction(foundTransaction);
    setLoading(false);
  }, [id]);

  if (loading) {
    return <div className="p-6">Memuat data...</div>;
  }

  if (!transaction) {
    return <div className="p-6">Transaksi tidak ditemukan</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Detail Transaksi</h1>
        <div className="flex space-x-2">
          <Link to={`/transactions/${id}/edit`}>
            <Button variant="secondary">
              <i className="fas fa-edit mr-2"></i> Edit
            </Button>
          </Link>
          <Button variant="danger">
            <i className="fas fa-trash mr-2"></i> Hapus
          </Button>
        </div>
      </div>

      <Card>
        <div className="space-y-4">
          <div className="flex justify-between pb-4 border-b dark:border-gray-700">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                {transaction.description}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{formatDate(transaction.date)}</p>
            </div>
            <div
              className={`text-xl font-bold ${
                transaction.type === "income"
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {transaction.type === "income" ? "+" : "-"}{" "}
              {formatCurrency(transaction.amount)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Tipe Transaksi</p>
              <p className="font-medium capitalize text-gray-800 dark:text-gray-200">
                {transaction.type === "income" ? "Pendapatan" : "Pengeluaran"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Kategori</p>
              <p className="font-medium capitalize text-gray-800 dark:text-gray-200">{transaction.category}</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6">
        <Link to="/transactions">
          <Button variant="outline">
            <i className="fas fa-arrow-left mr-2"></i> Kembali ke Daftar
            Transaksi
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default TransactionDetail;
