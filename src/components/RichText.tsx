// src/components/RichText.tsx
import type { TextSegment } from '../data/portfolio';

export function RichText({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        if (typeof seg === 'string') {
          return <span key={i}>{seg}</span>;
        }
        if (seg.code) {
          return <code key={i}>{seg.text}</code>;
        }
        if (seg.strong) {
          return <strong key={i}>{seg.text}</strong>;
        }
        return <span key={i}>{seg.text}</span>;
      })}
    </>
  );
}
