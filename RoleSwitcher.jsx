import React from 'react';
import { UserCircle, Shield } from 'lucide-react';

export default function RoleSwitcher({ currentRole, onRoleChange, employeeName, onEmployeeNameChange }) {
  return (
    <div className="flex items-center gap-4">
      {currentRole === 'employee' && (
        <input
          type="text"
          data-testid="employee-name-input"
          value={employeeName}
          onChange={(e) => onEmployeeNameChange(e.target.value)}
          placeholder="Enter your name"
          className="h-9 px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 transition-all duration-200"
        />
      )}
      <select
        data-testid="role-switcher"
        value={currentRole}
        onChange={(e) => onRoleChange(e.target.value)}
        className="h-9 px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 transition-all duration-200 cursor-pointer font-medium"
      >
        <option value="employee">Employee</option>
        <option value="admin">Admin</option>
      </select>
      {currentRole === 'employee' ? (
        <UserCircle className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
      ) : (
        <Shield className="w-5 h-5 text-blue-500" strokeWidth={1.5} />
      )}
    </div>
  );
}
