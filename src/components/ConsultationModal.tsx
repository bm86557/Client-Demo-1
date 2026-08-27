import React, { useState } from 'react';
import { X, Send, CheckCircle2, Shield } from 'lucide-react';
import { ConsultationFormData, PathType } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    phone: '',
    email: '',
    propertyAddress: '',
    countyOrState: '',
    situation: 'unsure',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 400);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0D1620]/80 backdrop-blur-xs">
      <div className="relative w-full max-w-lg bg-[#121E2B] border border-white/15 rounded-lg p-5 sm:p-6 md:p-8 shadow-2xl text-[#F7F3EA] max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleClose}
          id="close-modal-btn"
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-6 sm:py-8">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#1F6F5C]/30 text-[#4ADE80] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#1F6F5C]/50">
              <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-semibold text-white mb-2">
              Request Received
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mb-6 font-sans">
              Thank you, <strong className="text-[#C59A3F]">{formData.name}</strong>. Our relief coordinators and attorneys will review your property case immediately.
            </p>
            <button
              onClick={handleClose}
              className="px-5 sm:px-6 py-2.5 bg-[#C59A3F] text-[#121E2B] font-bold rounded text-xs sm:text-sm hover:bg-[#A67C29] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded bg-[#C59A3F] text-[#121E2B] font-mono font-bold text-xs flex items-center justify-center">
                HR
              </div>
              <span className="text-xs font-mono text-[#C59A3F] uppercase tracking-widest font-semibold">
                Free Case Evaluation
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-semibold text-white mb-1">
              Start Your $0 Review
            </h3>
            <p className="text-xs text-slate-400 mb-4 sm:mb-5 font-sans">
              Confidential consultation with no upfront fees and zero obligation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 sm:px-3.5 py-2.5 sm:py-2 bg-[#172738] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-[#C59A3F] text-base"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 sm:px-3.5 py-2.5 sm:py-2 bg-[#172738] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-[#C59A3F] text-base"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    County / State
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cook, IL"
                    value={formData.countyOrState}
                    onChange={(e) => setFormData({ ...formData, countyOrState: e.target.value })}
                    className="w-full px-3 sm:px-3.5 py-2.5 sm:py-2 bg-[#172738] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-[#C59A3F] text-base"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Property Address (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Street Address, City, Zip"
                  value={formData.propertyAddress}
                  onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
                  className="w-full px-3 sm:px-3.5 py-2.5 sm:py-2 bg-[#172738] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-[#C59A3F] text-base"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">
                  Select Your Goal
                </label>
                <select
                  value={formData.situation}
                  onChange={(e) => setFormData({ ...formData, situation: e.target.value as PathType })}
                  className="w-full px-3 sm:px-3.5 py-2.5 sm:py-2 bg-[#172738] border border-white/15 rounded text-sm text-white focus:outline-none focus:border-[#C59A3F] text-base"
                >
                  <option value="stay">Path 1 · Stay in My Home (Redemption / Legal)</option>
                  <option value="sell">Path 2 · Sell with Dignity (Ethical Buyer)</option>
                  <option value="reclaim">Path 3 · Reclaim Funds (Excess Proceeds)</option>
                  <option value="unsure">Unsure / Need Guidance</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 sm:mt-3 py-2.5 sm:py-3 bg-[#C59A3F] hover:bg-[#A67C29] active:bg-[#9A7022] text-[#121E2B] font-bold text-sm rounded shadow transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span className="text-balance">Submit Review Request</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-3 sm:mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-[#4ADE80] flex-shrink-0" />
                100% Confidential
              </span>
              <a href="tel:0000000000" className="text-[#C59A3F] hover:underline">
                Or Call (000) 000-0000
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
