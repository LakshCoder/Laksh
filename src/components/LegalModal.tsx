import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/brandContent';

interface LegalModalProps {
  documentId: 'privacy' | 'terms' | 'legal' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  documentId,
  onClose,
}) => {
  useEffect(() => {
    if (!documentId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [documentId, onClose]);

  if (!documentId) return null;

  const doc = LEGAL_DOCUMENTS[documentId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090909]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#383838] bg-[#121212] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-[#383838] pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              {doc.subtitle}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-serif text-3xl font-medium text-[#E8E4DC]"
            >
              {doc.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${doc.title}`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#383838] text-[#E8E4DC] transition-colors hover:border-[#C5A46D] hover:text-[#C5A46D]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {doc.sections.map((section) => (
            <div key={section.heading} className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-[#E8E4DC]">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#A8A296]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end border-t border-[#383838] pt-5">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] border border-[#C5A46D] px-6 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#C5A46D] transition-colors hover:bg-[#C5A46D] hover:text-[#090909]"
          >
            Close Notice
          </button>
        </div>
      </div>
    </div>
  );
};
