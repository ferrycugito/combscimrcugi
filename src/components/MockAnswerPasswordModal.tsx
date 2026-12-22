import React, { useState } from 'react';
import { Lock, KeyRound, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';

export const MOCK_ANSWER_PASSWORD = 'kenji040912';

interface Props {
  isOpen: boolean;
  examTitle: string;
  onClose: () => void;
  onSuccess: () => void;
}

export const MockAnswerPasswordModal: React.FC<Props> = ({
  isOpen,
  examTitle,
  onClose,
  onSuccess
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === MOCK_ANSWER_PASSWORD) {
      setError(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setPassword('');
        setShowPassword(false);
        onSuccess();
        onClose();
      }, 350);
    } else {
      setError(true);
      setSuccess(false);
    }
  };

  const handleClose = () => {
    setPassword('');
    setShowPassword(false);
    setError(false);
    setSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-70 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl text-amber-600 dark:text-amber-400 shrink-0">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
              Answer Key &amp; Mark Scheme Protected
            </h3>
            <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
              {examTitle}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          Complete your mock exam questions first. Enter the password to reveal the official answers, score breakdown, and Mark Scheme explanations.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Answer Reveal Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(false);
                }}
                placeholder="Enter password..."
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-mono tracking-wider outline-none focus:ring-2 focus:ring-amber-500"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {error && (
              <div className="flex items-center space-x-1.5 text-rose-600 dark:text-rose-400 text-xs mt-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Incorrect password! Answers remain locked.</span>
              </div>
            )}
            {success && (
              <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 text-xs mt-2 font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Password verified! Unlocking answers &amp; explanations...</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end space-x-2 pt-1">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-sm transition flex items-center space-x-1.5 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Unlock Answers</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
