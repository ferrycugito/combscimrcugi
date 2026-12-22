import React, { useState } from 'react';
import { Lock, KeyRound, AlertCircle, CheckCircle } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const TeacherPasswordModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'kenji04') {
      setError(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setPassword('');
        onSuccess();
        onClose();
      }, 600);
    } else {
      setError(true);
      setSuccess(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl text-amber-600 dark:text-amber-400">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Teacher Verification</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Mr Ferry's Master Password Required</p>
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">
          Enter the teacher password to unlock official Cambridge mark schemes, C10 Chemistry of the Environment topical tests, answer reveals, and student performance dashboard.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Teacher Password
            </label>
            <div className="relative">
              <KeyRound className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Enter password..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 outline-none text-sm font-mono tracking-widest"
                autoFocus
              />
            </div>
            {error && (
              <div className="flex items-center space-x-1.5 text-red-600 dark:text-red-400 text-xs mt-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Incorrect password! Access restricted to Mr Ferry.</span>
              </div>
            )}
            {success && (
              <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 text-xs mt-2 font-medium">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Password verified! Unlocking teacher controls...</span>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-amber-600 hover:bg-amber-700 text-white shadow-md hover:shadow-lg transition flex items-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>Unlock Teacher Mode</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
