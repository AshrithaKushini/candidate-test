import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import StatusBadge from './StatusBadge';
import RequestForm from './RequestForm';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export default function EmployeeView({ employeeName }) {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (employeeName) {
      fetchRequests();
    }
  }, [employeeName]);

  const fetchRequests = async () => {
    try {
      const response = await fetch(`${API_URL}/api/requests?employee_name=${employeeName}`);
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  return (
    <div className="flex flex-col gap-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <RequestForm employeeName={employeeName} onRequestCreated={fetchRequests} />

      {requests.length > 0 && (
        <div className="max-w-4xl mx-auto w-full">
          <h3 className="font-heading font-semibold text-2xl tracking-tight text-slate-900 mb-6">My Requests</h3>
          <div className="space-y-4" data-testid="employee-requests-list">
            {requests.map((request) => (
              <div
                key={request.id}
                className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 p-6"
                data-testid={`request-card-${request.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-medium bg-slate-100 px-2 py-1 rounded text-slate-700">
                      #{request.id}
                    </span>
                    <StatusBadge status={request.status} />
                  </div>
                  <span className="font-body text-sm text-slate-500">
                    {format(new Date(request.created_at), 'MMM d, yyyy')}
                  </span>
                </div>
                <h4 className="font-heading font-medium text-lg text-slate-800 mb-2">{request.category}</h4>
                <p className="font-body text-base text-slate-600">{request.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
