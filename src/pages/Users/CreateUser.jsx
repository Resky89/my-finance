import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import UserForm from "../../components/users/UserForm";

const CreateUser = () => {
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    // Simulasi penambahan pengguna baru
    console.log("Pengguna baru:", formData);

    // Redirect ke halaman pengguna
    navigate("/users");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Tambah Pengguna Baru</h1>

      <Card>
        <UserForm onSubmit={handleSubmit} />
      </Card>
    </div>
  );
};

export default CreateUser;
