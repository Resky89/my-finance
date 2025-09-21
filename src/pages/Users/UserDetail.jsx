import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { users } from "../../data/users";
import formatDate from "../../utils/formatDate";

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi pengambilan data pengguna berdasarkan ID
    const foundUser = users.find((u) => u.id === parseInt(id));
    setUser(foundUser);
    setLoading(false);
  }, [id]);

  if (loading) {
    return <div className="p-6">Memuat data...</div>;
  }

  if (!user) {
    return <div className="p-6">Pengguna tidak ditemukan</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Detail Pengguna</h1>
        <div className="flex space-x-2">
          <Link to={`/users/${id}/edit`}>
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
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 flex justify-center mb-4 md:mb-0">
            <img
              src={user.avatar}
              alt={`${user.name}'s avatar`}
              className="h-40 w-40 rounded-full object-cover"
            />
          </div>

          <div className="md:w-2/3 space-y-4">
            <div>
              <h2 className="text-2xl font-semibold">{user.name}</h2>
              <p className="text-gray-500">{user.email}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="font-medium capitalize">{user.role}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Tanggal Dibuat</p>
                <p className="font-medium">{formatDate(user.createdAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6">
        <Link to="/users">
          <Button variant="outline">
            <i className="fas fa-arrow-left mr-2"></i> Kembali ke Daftar
            Pengguna
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default UserDetail;
