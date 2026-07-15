import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { IconClose } from '../navigation/icons';
import { useLanguage } from '../../i18n/LanguageContext';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: number;
}

/** Centered overlay dialog — closes on backdrop click or Escape. Used for
 * service details, founder bios and the gallery lightbox. */
export function Modal({ open, onClose, children, maxWidth = 640 }: ModalProps) {
  const { dict } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'rgba(5,5,6,0.8)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="jpm-modal-panel"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth,
          maxHeight: '85vh',
          overflowY: 'auto',
          background: 'var(--black-2)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-2xl)',
          boxShadow: '0 30px 80px -20px rgba(0,0,0,0.7)',
          padding: '2.5rem',
        }}
      >
        <button
          onClick={onClose}
          aria-label={dict.common.cerrar}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <IconClose size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}
