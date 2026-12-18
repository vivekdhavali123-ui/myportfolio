import type { ProjectItem } from '@/lib/data';
import { netflix, rahul } from '@/lib/tokens';

interface ProjectVisualProps {
  theme: ProjectItem['visualTheme'];
}

/**
 * Palette-only CSS gradient + architectural SVG data-pipeline visual thumbnails.
 * Uses strictly Design System A & B colors — never off-topic stock photos.
 */
export function ProjectVisual({ theme }: ProjectVisualProps) {
  const paletteBg: Record<ProjectItem['visualTheme'], string> = {
    lstm: `linear-gradient(135deg, ${netflix.bg} 0%, ${rahul.dark1} 100%)`,
    rag: `linear-gradient(135deg, ${rahul.dark1} 0%, ${netflix.bg} 100%)`,
    maintenance: `linear-gradient(135deg, ${netflix.bg} 0%, ${rahul.dark2} 100%)`,
    edi: `linear-gradient(135deg, ${rahul.light3} 0%, ${rahul.light2} 100%)`,
    rfm: `linear-gradient(135deg, ${rahul.dark2} 0%, ${rahul.dark1} 100%)`,
    logistics: `linear-gradient(135deg, ${rahul.light2} 0%, ${rahul.light3} 100%)`,
  };

  const isLightBg = theme === 'edi' || theme === 'logistics';
  const strokePrimary = isLightBg ? rahul.text : netflix.textLight;
  const strokeMuted = isLightBg ? rahul.text2 : rahul.light1;

  return (
    <div
      aria-hidden="true"
      className="h-full w-full"
      style={{ background: paletteBg[theme] }}
    >
      <svg
        viewBox="0 0 360 156"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle technical grid */}
        <line x1="0" y1="52" x2="360" y2="52" stroke={strokeMuted} strokeOpacity="0.18" strokeDasharray="3 5" />
        <line x1="0" y1="104" x2="360" y2="104" stroke={strokeMuted} strokeOpacity="0.18" strokeDasharray="3 5" />
        <line x1="120" y1="0" x2="120" y2="156" stroke={strokeMuted} strokeOpacity="0.14" />
        <line x1="240" y1="0" x2="240" y2="156" stroke={strokeMuted} strokeOpacity="0.14" />

        {theme === 'lstm' && (
          <>
            <path
              d="M 24 120 C 70 112, 110 86, 165 92 C 215 98, 250 56, 336 38"
              fill="none"
              stroke={strokePrimary}
              strokeWidth="2.5"
            />
            <circle cx="165" cy="92" r="4" fill={strokePrimary} />
            <circle cx="336" cy="38" r="4" fill={rahul.light3} />
          </>
        )}

        {theme === 'rag' && (
          <>
            <rect x="28" y="54" width="76" height="48" rx="6" fill="none" stroke={strokePrimary} strokeWidth="1.8" />
            <rect x="142" y="42" width="76" height="72" rx="6" fill="none" stroke={strokePrimary} strokeWidth="2.2" />
            <rect x="256" y="54" width="76" height="48" rx="6" fill="none" stroke={strokePrimary} strokeWidth="1.8" />
            <line x1="104" y1="78" x2="142" y2="78" stroke={strokePrimary} strokeWidth="2" />
            <line x1="218" y1="78" x2="256" y2="78" stroke={strokePrimary} strokeWidth="2" />
          </>
        )}

        {theme === 'maintenance' && (
          <>
            <polyline
              points="24,108 58,104 92,110 126,98 160,104 194,88 228,96 262,56 296,68 336,42"
              fill="none"
              stroke={strokePrimary}
              strokeWidth="2.2"
            />
            <line x1="24" y1="70" x2="336" y2="70" stroke={rahul.light2} strokeDasharray="4 4" strokeWidth="1.4" />
            <circle cx="262" cy="56" r="5" fill={strokePrimary} />
          </>
        )}

        {theme === 'edi' && (
          <>
            <rect x="32" y="44" width="84" height="68" rx="6" fill={rahul.bg} stroke={rahul.border} strokeWidth="1.5" />
            <rect x="138" y="44" width="84" height="68" rx="6" fill={rahul.bg} stroke={rahul.text} strokeWidth="1.8" />
            <rect x="244" y="44" width="84" height="68" rx="6" fill={rahul.bg} stroke={rahul.border} strokeWidth="1.5" />
            <line x1="116" y1="78" x2="138" y2="78" stroke={rahul.text} strokeWidth="2" />
            <line x1="222" y1="78" x2="244" y2="78" stroke={rahul.text} strokeWidth="2" />
          </>
        )}

        {theme === 'rfm' && (
          <>
            <circle cx="104" cy="78" r="32" fill="none" stroke={strokePrimary} strokeWidth="1.8" strokeOpacity="0.8" />
            <circle cx="180" cy="68" r="24" fill="none" stroke={strokePrimary} strokeWidth="2" />
            <circle cx="256" cy="92" r="28" fill="none" stroke={strokePrimary} strokeWidth="1.6" strokeOpacity="0.65" />
            <circle cx="104" cy="78" r="4" fill={strokePrimary} />
            <circle cx="180" cy="68" r="4" fill={strokePrimary} />
            <circle cx="256" cy="92" r="4" fill={strokePrimary} />
          </>
        )}

        {theme === 'logistics' && (
          <>
            <path d="M 32 104 Q 112 36 180 78 T 328 52" fill="none" stroke={rahul.text} strokeWidth="2.2" />
            <circle cx="32" cy="104" r="4" fill={rahul.text} />
            <circle cx="180" cy="78" r="4" fill={rahul.dark1} />
            <circle cx="328" cy="52" r="4" fill={rahul.text} />
          </>
        )}
      </svg>
    </div>
  );
}
