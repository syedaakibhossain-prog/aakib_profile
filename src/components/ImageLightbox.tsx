// src/components/ImageLightbox.tsx
import { useEffect } from 'react';
import { CloseIcon, ExternalLinkIcon } from './Icons';

interface ImageLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  liveUrl?: string;
}

export function ImageLightbox({
  isOpen,
  onClose,
  image,
  alt,
  title,
  subtitle,
  liveUrl,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} preview`}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-header">
          <div>
            <h3 className="lightbox-title">{title}</h3>
            <p className="lightbox-subtitle mono">{subtitle}</p>
          </div>
          <div className="lightbox-actions">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--primary"
              >
                Live Demo <ExternalLinkIcon width={14} height={14} />
              </a>
            )}
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close preview"
            >
              <CloseIcon />
            </button>
          </div>
        </div>
        <div className="lightbox-body">
          <img src={image} alt={alt} className="lightbox-img" />
        </div>
      </div>
    </div>
  );
}
