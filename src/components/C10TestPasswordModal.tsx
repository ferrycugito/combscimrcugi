import React, { useState } from 'react';
import { Lock, KeyRound, AlertCircle, CheckCircle, Sparkles, TestTube2, Eye, EyeOff } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const C10TestPasswordModal: React.FC<Props> = ({ isOpen, onClose, onSuccess }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = password.trim();
    if (trimmed === '421' || trimmed === 'kenji04') {
      setError(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setPassword('');
        onSuccess();
        onClose();
      }, 500);
    } else {
      setError(true);
      setSuccess(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-emerald-200 dark:border-emerald-800/60 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-emerald-100 dark:bg-emerald-950/60 rounded-xl text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <TestTube2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                C10 Environment Test
              </h3>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                25 Marks
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Cambridge IGCSE 0653 &bull; Chemistry of the Environment
            </p>
          </div>
        </div>

        {/* Prompt description */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/60 mb-5 text-xs text-slate-600 dark:text-slate-300 space-y-1.5 leading-relaxed">
          <p>
            This official topical test includes <strong>10 Multiple Choice Questions (10 marks)</strong> and <strong>Structured Past Paper Theory (15 marks)</strong> covering water purification, clean dry air, pollutant gases, and global warming.
          </p>
          <div className="flex items-center space-x-1.5 text-emerald-700 dark:text-emerald-400 font-semibold pt-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>Please enter the test password to start your assessment.</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Test Access Password
              </label>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                <Lock className="w-3 h-3 inline text-slate-400" />
                <span>Restricted Access</span>
              </span>
            </div>

            <div className="relative">
              <KeyRound className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Enter test password..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm font-mono tracking-widest"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {error && (
              <div className="flex items-center space-x-1.5 text-red-600 dark:text-red-400 text-xs mt-2 font-medium bg-red-50 dark:bg-red-950/40 p-2 rounded-lg border border-red-200 dark:border-red-900/50">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Incorrect password! Please ask your teacher for the access code.</span>
              </div>
            )}

            {success && (
              <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 text-xs mt-2 font-medium bg-emerald-50 dark:bg-emerald-950/40 p-2 rounded-lg border border-emerald-200 dark:border-emerald-900/50">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Password verified! Opening C10 Environment Test...</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition flex items-center space-x-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Open C10 Test</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
