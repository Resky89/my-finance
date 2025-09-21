import React from "react";
import { Link } from "react-router-dom";
import Table from "../../components/ui/Table";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import { users } from "../../data/users";
import { formatShortDate } from "../../utils/formatDate";
import { useTheme } from "../../hooks/useTheme";

const UsersPage = () => {
  useTheme(); // Initialize theme context without destructuring unused variable
  // Definisi kolom untuk tabel
  const columns = [
    {
      header: "Avatar",
      accessor: "avatar",
      render: (row) => (
        <img
          src={row.avatar}
          alt={`${row.name}'s avatar`}
          className="h-10 w-10 rounded-full"
        />
      ),
    },
    {
      header: "Nama",
      accessor: "name",
    },
    {
      header: "Email",
      accessor: "email",
    },
    {
      header: "Role",
      accessor: "role",
      render: (row) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.role === "admin"
              ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
              : row.role === "manager"
              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
          }`}
        >
          {row.role}
        </span>
      ),
    },
    {
      header: "Tanggal Dibuat",
      accessor: "createdAt",
      render: (row) => formatShortDate(row.createdAt),
    },
    {
      header: "Aksi",
      render: (row) => (
        <div className="flex space-x-2">
          <Link to={`/users/${row.id}`}>
            <Button variant="outline" size="sm">
              Detail
            </Button>
          </Link>
          <Link to={`/users/${row.id}/edit`}>
            <Button variant="secondary" size="sm">
              Edit
            </Button>
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4 sm:p-6 dark:bg-gray-900">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-4 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold dark:text-gray-100">Pengguna</h1>
        <Link to="/users/create">
          <Button>
            <i className="fas fa-plus mr-2"></i> <span className="hidden sm:inline">Tambah</span> Pengguna
          </Button>
        </Link>
      </div>

      <Card className="dark:bg-gray-800">
        <Table
          columns={columns}
          data={users}
          emptyMessage="Tidak ada pengguna yang ditemukan"
        />
      </Card>
    </div>
  );
};

export default UsersPage;
