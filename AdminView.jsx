import React, { useState, useEffect } from 'react';
import RequestsTable from './RequestsTable';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export default function AdminView() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/requests`);
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="font-heading font-bold text-4xl tracking-tight text-slate-900">IT Support Dashboard</h2>
          <p className="font-body text-lg text-slate-600 mt-2">Manage all support requests</p>
        </div>

        <RequestsTable 
          requests={requests} 
          loading={loading} 
          onRefresh={fetchRequests} 
          isAdmin={true} 
        />
      </div>
    </div>
  );
}
