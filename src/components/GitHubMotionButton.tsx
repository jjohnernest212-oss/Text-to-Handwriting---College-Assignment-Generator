import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

interface GitHubMotionButtonProps {
  href?: string;
  handle?: string;
  className?: string;
}

type FaceMood = 'sad' | 'happy' | 'pout' | 'thanks';

/**
 * Animated GitHub follow link with an expressive face that smiles when
 * hovered or focused (about to be clicked) and turns sad when left unclicked.
 */
export default function GitHubMotionButton({
  href = 'https://github.com/jjohnernest212-oss',
  handle = 'Plenty',
  className = '',
}: GitHubMotionButtonProps) {
  const [mood, setMood] = useState<FaceMood>('sad');
  const [clicked, setClicked] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const clearTimer = () => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  const handleEnter = () => {
    clearTimer();
    setMood('happy');
  };

  const handleLeave = () => {
    clearTimer();
    if (clicked) {
      resetTimerRef.current = setTimeout(() => {
        setClicked(false);
        setMood('sad');
      }, 2800);
      return;
    }
    setMood('pout');
    resetTimerRef.current = setTimeout(() => {
      setMood('sad');
    }, 2200);
  };

  const handleClick = () => {
    clearTimer();
    setClicked(true);
    setMood('thanks');
  };

  const isSmiling = mood === 'happy' || mood === 'thanks';
  const subtitle =
    mood === 'happy'
      ? 'Yay! Click to see my ideas on GitHub'
      : mood === 'thanks'
      ? 'Thanks for checking out my GitHub!'
      : mood === 'pout'
      ? 'Aww, don’t leave — follow my ideas'
      : 'Follow Plenty & see my ideas';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      onPointerDown={handleEnter}
      onClick={handleClick}
      aria-label="Follow Plenty on GitHub to see ideas"
      className={`group inline-flex items-center gap-3 px-3.5 py-2.5 rounded-2xl border transition-all duration-300 shadow-xs active:scale-[0.98] ${
        isSmiling
          ? 'bg-[#FFFDF8] border-[#9A4319] shadow-md shadow-[#9A4319]/15 -translate-y-0.5'
          : 'bg-[#FFFDF8] border-[#D7CCB5] hover:border-[#9A4319]'
      } ${className}`}
    >
      {/* Animated GitHub Mascot Face */}
      <span
        aria-hidden="true"
        className={`relative w-10 h-10 shrink-0 flex items-center justify-center rounded-full transition-colors duration-300 ${
          isSmiling ? 'bg-[#F6EBE0] gh-face-happy' : 'bg-[#EFE7D8] gh-face-sad'
        }`}
      >
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          {/* Cat ears (subtle GitHub silhouette) */}
          <path
            d="M8.5 14.5L7.2 6.8L14 10.6"
            fill={isSmiling ? '#24201C' : '#3B342E'}
            className="transition-colors duration-300"
          />
          <path
            d="M27.5 14.5L28.8 6.8L22 10.6"
            fill={isSmiling ? '#24201C' : '#3B342E'}
            className="transition-colors duration-300"
          />

          {/* Face head */}
          <circle
            cx="18"
            cy="19"
            r="11.5"
            fill={isSmiling ? '#24201C' : '#3B342E'}
            className="transition-colors duration-300"
          />

          {/* Inner warm face mask */}
          <ellipse
            cx="18"
            cy="20.4"
            rx="8.6"
            ry="7"
            fill={isSmiling ? '#FFF5E8' : '#F2EAE0'}
            className="transition-colors duration-300"
          />

          {isSmiling ? (
            <>
              {/* Happy squinting eyes ^ ^ */}
              <path
                d="M12.2 19.2Q14.2 16.4 16.2 19.2"
                stroke="#1E1B18"
                strokeWidth="1.9"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M19.8 19.2Q21.8 16.4 23.8 19.2"
                stroke="#1E1B18"
                strokeWidth="1.9"
                strokeLinecap="round"
                fill="none"
              />
              {/* Rosy happy cheeks */}
              <ellipse cx="11.6" cy="21.6" rx="1.6" ry="0.95" fill="#E07A5F" opacity="0.55" />
              <ellipse cx="24.4" cy="21.6" rx="1.6" ry="0.95" fill="#E07A5F" opacity="0.55" />
              {/* Big cheerful smile */}
              <path
                d="M13.2 21.8Q18 26.8 22.8 21.8"
                stroke="#9A4319"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              {/* Tiny joy sparkle */}
              <path
                d="M31.5 5.5L32.2 7.8L34.5 8.5L32.2 9.2L31.5 11.5L30.8 9.2L28.5 8.5L30.8 7.8L31.5 5.5Z"
                fill="#D97706"
              />
            </>
          ) : (
            <>
              {/* Slightly droopy sad eyebrows */}
              <path
                d="M11.6 16.2L15.4 17.5"
                stroke="#5C5347"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M24.4 16.2L20.6 17.5"
                stroke="#5C5347"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Soft round sad eyes */}
              <circle cx="14.2" cy="19.2" r="1.45" fill="#2B2622" />
              <circle cx="21.8" cy="19.2" r="1.45" fill="#2B2622" />
              <circle cx="14.7" cy="18.7" r="0.45" fill="#FFFFFF" />
              <circle cx="22.3" cy="18.7" r="0.45" fill="#FFFFFF" />
              {/* Sad frown */}
              <path
                d={
                  mood === 'pout'
                    ? 'M13.5 24.4Q18 20.6 22.5 24.4'
                    : 'M14 23.9Q18 21.2 22 23.9'
                }
                stroke="#6E655A"
                strokeWidth="1.75"
                strokeLinecap="round"
                fill="none"
              />
              {/* Tiny teardrop shimmer when user moves away without clicking */}
              {mood === 'pout' && (
                <path
                  d="M23.6 20.6C24.5 21.8 24.5 22.9 23.6 23.2C22.7 22.9 22.7 21.8 23.6 20.6Z"
                  fill="#60A5FA"
                  opacity="0.9"
                />
              )}
            </>
          )}
        </svg>
      </span>

      {/* Label Copy */}
      <span className="flex flex-col leading-tight text-left min-w-0">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E1B18]">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
          <span>GitHub · {handle}</span>
          <ExternalLink
            className={`w-3 h-3 shrink-0 transition-transform duration-300 ${
              isSmiling ? 'text-[#9A4319] translate-x-0.5 -translate-y-0.5' : 'text-[#6E655A]'
            }`}
          />
        </span>
        <span
          className={`text-[11px] transition-colors duration-300 ${
            isSmiling ? 'text-[#9A4319] font-semibold' : 'text-[#6E655A]'
          }`}
        >
          {subtitle}
        </span>
      </span>
    </a>
  );
}
