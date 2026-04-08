import React from 'react';

const statusConfig = {
  'Submitted': { bg: '#F1F5F9', text: '#475569', border: '#CBD5E1' },
  'Assigned': { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
  'In Progress': { bg: '#FFF7ED', text: '#EA580C', border: '#FED7AA' },
  'Resolved': { bg: '#ECFDF5', text: '#059669', border: '#A7F3D0' },
  'Closed': { bg: '#F8FAFC', text: '#94A3B8', border: '#E2E8F0' }
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig['Submitted'];
  
  return (
    <span
      data-testid={`status-badge-${status.toLowerCase().replace(' ', '-')}`}
      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors"
      style={{
        backgroundColor: config.bg,
        color: config.text,
        borderColor: config.border
      }}
    >
      {status}
    </span>
  );
}
