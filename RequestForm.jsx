import React, { useState } from 'react';
import { Send, Laptop, Key, Wifi } from 'lucide-react';
import { toast } from 'sonner';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const categories = [
  { value: 'Laptop/Hardware', label: 'Laptop/Hardware', icon: Laptop },
  { value: 'Software Access', label: 'Software Access', icon: Key },
  { value: 'Network Issues', label: 'Network Issues', icon: Wifi }
];

export default function RequestForm({ employeeName, onRequestCreated }) {
  const [formData, setFormData] = useState({
    category: 'Laptop/Hardware',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!employeeName) {
      toast.error('Please enter your name');
      return;
    }
    if (!formData.description.trim()) {
      toast.error('Please provide a description');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_name: employeeName,
          category: formData.category,
          description: formData.description
        })
      });

      if (response.ok) {
        toast.success('Request submitted successfully');
        setFormData({ category: 'Laptop/Hardware', description: '' });
        if (onRequestCreated) {
          onRequestCreated();
        }
      } else {
        toast.error('Failed to submit request');
      }
    } catch (error) {
      toast.error('Error submitting request');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 md:p-8 border-b border-slate-100 bg-gradient-to-r from-white to-slate-50">
        <h2 className="font-heading font-semibold text-2xl tracking-tight text-slate-900">Create IT Support Request</h2>
        <p className="font-body text-base text-slate-600 mt-1">Submit a new request for IT assistance</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6" data-testid="create-request-form">
        <div>
          <label className="text-sm font-medium text-slate-700 mb-2 block">Category</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {categories.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                data-testid={`category-${value.toLowerCase().replace(/\/| /g, '-')}`}
                onClick={() => setFormData({ ...formData, category: value })}
                className={`flex items-center gap-2 p-3 rounded-lg border transition-all duration-200 ${
                  formData.category === value
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="description" className="text-sm font-medium text-slate-700 mb-2 block">
            Description
          </label>
          <textarea
            id="description"
            data-testid="description-input"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe your IT issue in detail..."
            rows={6}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 transition-all duration-200 resize-none"
          />
        </div>

        <button
          type="submit"
          data-testid="submit-request-button"
          disabled={loading || !employeeName}
          className="w-full bg-slate-900 text-white hover:bg-slate-800 shadow-sm transition-all duration-200 ease-out hover:shadow-md active:scale-95 rounded-lg px-6 py-2.5 font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" strokeWidth={1.5} />
          {loading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
}
