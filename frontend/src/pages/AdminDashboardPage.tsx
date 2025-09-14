import React from 'react';

const AdminDashboardPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats cards */}
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Users</h2>
          <p className="text-3xl font-bold">1,234</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Developers</h2>
          <p className="text-3xl font-bold">567</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Total Businesses</h2>
          <p className="text-3xl font-bold">123</p>
        </div>
        <div className="p-4 border rounded-lg shadow">
          <h2 className="text-lg font-semibold">Revenue</h2>
          <p className="text-3xl font-bold">$12,345</p>
        </div>
      </div>
      <div className="mt-8">
        {/* Add tables for managing users, developers, etc. */}
      </div>
    </div>
  );
};

export default AdminDashboardPage;