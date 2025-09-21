import React, { useState } from "react";
import { Link } from "react-router-dom";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { transactions } from "../../data/transactions";
import formatCurrency from "../../utils/formatCurrency";
import { formatShortDate } from "../../utils/formatDate";
import { useTheme } from "../../hooks/useTheme";

const TransactionsPage = () => {
  const [filter, setFilter] = useState("all");
  useTheme(); // Initialize theme context without destructuring unused variable

  // Filter transaksi berdasarkan tipe
  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "all") return true;
    return transaction.type === filter;
  });

  // Definisi kolom untuk tabel
  const columns = [
    {
      header: "Tanggal",
      accessor: "date",
      render: (row) => formatShortDate(row.date),
    },
    {
      header: "Deskripsi",
      accessor: "description",
    },
    {
      header: "Kategori",
      accessor: "category",
      render: (row) => <span className="capitalize">{row.category}</span>,
    },
    {
      header: "Tipe",
      accessor: "type",
      render: (row) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.type === "income"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {row.type === "income" ? "Pendapatan" : "Pengeluaran"}
        </span>
      ),
    },
    {
      header: "Jumlah",
      accessor: "amount",
      render: (row) => (
        <span
          className={row.type === "income" ? "text-green-600" : "text-red-600"}
        >
          {formatCurrency(row.amount)}
        </span>
      ),
    },
    {
      header: "Aksi",
      render: (row) => (
        <div className="flex space-x-2">
          <Link to={`/transactions/${row.id}`}>
            <Button variant="outline" size="sm">
              Detail
            </Button>
          </Link>
          <Link to={`/transactions/${row.id}/edit`}>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-gray-100">Transaksi</h1>
        <Link to="/transactions/create">
          <Button>
            <i className="fas fa-plus mr-2"></i> Tambah Transaksi
          </Button>
        </Link>
      </div>

      <Card className="mb-6 dark:bg-gray-800">
        <div className="flex space-x-2">
          <Button
            variant={filter === "all" ? "primary" : "outline"}
            onClick={() => setFilter("all")}
          >
            Semua
          </Button>
          <Button
            variant={filter === "income" ? "success" : "outline"}
            onClick={() => setFilter("income")}
          >
            Pendapatan
          </Button>
          <Button
            variant={filter === "expense" ? "danger" : "outline"}
            onClick={() => setFilter("expense")}
          >
            Pengeluaran
          </Button>
        </div>
      </Card>

      <Card className="dark:bg-gray-800">
        <Table
          columns={columns}
          data={filteredTransactions}
          emptyMessage="Tidak ada transaksi yang ditemukan"
        />
      </Card>
    </div>
  );
};

export default TransactionsPage;
