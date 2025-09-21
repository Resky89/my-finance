import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import TransactionForm from "../../components/transactions/TransactionForm";
import { transactions } from "../../data/transactions";

const EditTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi pengambilan data transaksi berdasarkan ID
    const foundTransaction = transactions.find((t) => t.id === parseInt(id));

    if (foundTransaction) {
      // Format tanggal untuk input date
      const formattedTransaction = {
        ...foundTransaction,
        date: new Date(foundTransaction.date).toISOString().split("T")[0],
      };
      setTransaction(formattedTransaction);
    }

    setLoading(false);
  }, [id]);

  const handleSubmit = (formData) => {
    // Simulasi update transaksi
    console.log("Update transaksi:", formData);

    // Redirect ke halaman detail transaksi
    navigate(`/transactions/${id}`);
  };

  if (loading) {
    return <div className="p-6">Memuat data...</div>;
  }

  if (!transaction) {
    return <div className="p-6">Transaksi tidak ditemukan</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Edit Transaksi</h1>

      <Card>
        <TransactionForm initialData={transaction} onSubmit={handleSubmit} />
      </Card>
    </div>
  );
};

export default EditTransaction;
