import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { ADRIEN_CV_PATH } from '../data/adrienProfile';

interface CvModalProps {
  open: boolean;
  title: string;
  downloadLabel: string;
  closeLabel: string;
  onClose: () => void;
}

export function CvModal({
  open,
  title,
  downloadLabel,
  closeLabel,
  onClose,
}: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161B18]/65 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[86vh] bg-white border border-[#E2E6E1] rounded-2xl shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E2E6E1] bg-[#FAFAF8]">
          <h2 className="text-base font-semibold text-[#161B18] truncate">{title}</h2>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={ADRIEN_CV_PATH}
              download="Adrien_Bozon_CV_Alternance.pdf"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1B5E43] text-white hover:bg-[#144833] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              {downloadLabel}
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E6E1] text-[#525B54] hover:text-[#161B18] hover:bg-[#F2F4F1] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex-1 bg-[#F2F4F1]">
          <iframe
            src={ADRIEN_CV_PATH}
            title={title}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
