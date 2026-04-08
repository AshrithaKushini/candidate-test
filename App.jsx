import React, { useState } from 'react';
import { Toaster } from 'sonner';
import RoleSwitcher from './components/RoleSwitcher';
import EmployeeView from './components/EmployeeView';
import AdminView from './components/AdminView';
import { Headphones } from 'lucide-react';
import './App.css';

function App() {
  const [currentRole, setCurrentRole] = useState('employee');
  const [employeeName, setEmployeeName] = useState('');

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster position="top-right" richColors />
      
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50 backdrop-blur-xl bg-white/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
                <Headphones className="w-5 h-5 text-white" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="font-heading font-bold text-xl text-slate-900">IT Support</h1>
                <p className="font-body text-xs text-slate-500">Request Management System</p>
              </div>
            </div>
            
            <RoleSwitcher
              currentRole={currentRole}
              onRoleChange={setCurrentRole}
              employeeName={employeeName}
              onEmployeeNameChange={setEmployeeName}
            />
          </div>
        </div>
      </header>

      <main>
        {currentRole === 'employee' ? (
          <EmployeeView employeeName={employeeName} />
        ) : (
          <AdminView />
        )}
      </main>
    </div>
  );
}

export default App;
