import React from 'react';
import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const statusOptions = ['Submitted', 'Assigned', 'In Progress', 'Resolved', 'Closed'];

export default function RequestsTable({ requests, loading, onRefresh, isAdmin = false }) {
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const response = await fetch(`${API_URL}/api/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        toast.success('Status updated successfully');
        if (onRefresh) {
          onRefresh();
        }
      } else {
        toast.error('Failed to update status');
      }
    } catch (error) {
      toast.error('Error updating status');
      console.error('Error:', error);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
      {isAdmin && (
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-heading font-semibold text-lg text-slate-900">All Support Requests</h3>
          <button
            onClick={onRefresh}
            data-testid="refresh-button"
            disabled={loading}
            className="bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 ease-out rounded-lg px-4 py-2 font-medium flex items-center gap-2 disabled:opacity-50 text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} strokeWidth={1.5} />
            Refresh
          </button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full" data-testid="admin-requests-table">
          <thead className="bg-slate-50 border-b border-slate-100 sticky top-0 backdrop-blur">
            <tr>
              <th className="text-left px-6 py-4 text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">ID</th>
              <th className="text-left px-6 py-4 text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">Employee</th>
              <th className="text-left px-6 py-4 text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">Category</th>
              <th className="text-left px-6 py-4 text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">Description</th>
              <th className="text-left px-6 py-4 text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">Status</th>
              <th className="text-left px-6 py-4 text-xs font-mono uppercase tracking-wider text-slate-500 font-medium">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {requests.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                  No requests found
                </td>
              </tr>
            ) : (
              requests.map((request) => (
                <tr key={request.id} className="hover:bg-slate-50/50 transition-colors" data-testid={`admin-request-row-${request.id}`}>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-medium bg-slate-100 px-2 py-1 rounded text-slate-700">
                      #{request.id}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-body text-sm text-slate-900">{request.employee_name}</td>
                  <td className="px-6 py-4 font-body text-sm text-slate-700">{request.category}</td>
                  <td className="px-6 py-4 font-body text-sm text-slate-600 max-w-xs truncate">
                    {request.description}
                  </td>
                  <td className="px-6 py-4">
                    {isAdmin ? (
                      <select
                        value={request.status}
                        onChange={(e) => handleStatusUpdate(request.id, e.target.value)}
                        data-testid={`status-select-${request.id}`}
                        className="h-9 px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer font-medium"
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-body text-sm text-slate-700">{request.status}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 font-body text-sm text-slate-500">
                    {format(new Date(request.created_at), 'MMM d, yyyy HH:mm')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
