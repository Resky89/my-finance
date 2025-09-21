import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import UserForm from "../../components/users/UserForm";
import { users } from "../../data/users";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi pengambilan data pengguna berdasarkan ID
    const foundUser = users.find((u) => u.id === parseInt(id));
    setUser(foundUser);
    setLoading(false);
  }, [id]);

  const handleSubmit = (formData) => {
    // Simulasi update pengguna
    console.log("Update pengguna:", formData);

    // Redirect ke halaman detail pengguna
    navigate(`/users/${id}`);
  };

  if (loading) {
    return <div className="p-6">Memuat data...</div>;
  }

  if (!user) {
    return <div className="p-6">Pengguna tidak ditemukan</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Edit Pengguna</h1>

      <Card>
        <UserForm initialData={user} onSubmit={handleSubmit} />
      </Card>
    </div>
  );
};

export default EditUser;
