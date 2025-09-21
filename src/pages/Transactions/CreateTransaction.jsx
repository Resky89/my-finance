import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import TransactionForm from "../../components/transactions/TransactionForm";

const CreateTransaction = () => {
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    // Simulasi penambahan transaksi baru
    console.log("Transaksi baru:", formData);

    // Redirect ke halaman transaksi
    navigate("/transactions");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tambah Transaksi Baru</h1>

      <Card>
        <TransactionForm onSubmit={handleSubmit} />
      </Card>
    </div>
  );
};

export default CreateTransaction;
