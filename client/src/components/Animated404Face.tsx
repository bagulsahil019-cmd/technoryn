/*
From FreeFrontend / CodePen by Jon Kantner - https://codepen.io/jkantner/pen/YPwZWoy
https://freefrontend.com/css-animations/#2026-05-04-animated-404-face-svg-l
*/

import "./Animated404Face.css";

export interface Animated404FaceProps {
  /** Size in pixels (default: 240) */
  size?: number;
  /** Optional stroke color override */
  color?: string;
  /** Optional additional class names */
  className?: string;
}

export default function Animated404Face({
  size = 240,
  color,
  className = "",
}: Animated404FaceProps) {
  const height = Math.round((size * 380) / 320);

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      style={color ? { color } : undefined}
      aria-label="404 Error: Graphic morphing from 404 into a face"
    >
      <svg
        className="animated-404-face"
        viewBox="0 0 320 380"
        width={`${size}px`}
        height={`${height}px`}
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="25"
        >
          <g className="animated-404-face__eyes" transform="translate(0, 112.5)">
            <g transform="translate(15, 0)">
              <polyline className="animated-404-face__eye-lid" points="37,0 0,120 75,120" />
              <polyline
                className="animated-404-face__pupil"
                points="55,120 55,155"
                strokeDasharray="35 35"
              />
            </g>
            <g transform="translate(230, 0)">
              <polyline className="animated-404-face__eye-lid" points="37,0 0,120 75,120" />
              <polyline
                className="animated-404-face__pupil"
                points="55,120 55,155"
                strokeDasharray="35 35"
              />
            </g>
          </g>
          <rect
            className="animated-404-face__nose"
            rx="4"
            ry="4"
            x="132.5"
            y="112.5"
            width="55"
            height="155"
          />
          <g strokeDasharray="102 102" transform="translate(65, 334)">
            <path
              className="animated-404-face__mouth-left"
              d="M 0 30 C 0 30 40 0 95 0"
              strokeDashoffset="-102"
            />
            <path
              className="animated-404-face__mouth-right"
              d="M 95 0 C 150 0 190 30 190 30"
              strokeDashoffset="102"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Full page 404 / NotFound view with the animated 404 Face and navigation actions
 */
export function NotFoundView({
  title = "Page Not Found",
  message = "The page or hardware specification you requested could not be located in the database.",
  onGoHome,
  onBrowseLaptops,
  onRetry,
}: {
  title?: string;
  message?: string;
  onGoHome?: () => void;
  onBrowseLaptops?: () => void;
  onRetry?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-xl mx-auto">
      <div className="text-slate-800 dark:text-slate-200 mb-6 transition-colors">
        <Animated404Face size={180} />
      </div>
      <p className="eyebrow !mb-2">Error 404</p>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white mb-3">
        {title}
      </h1>
      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed mb-8 max-w-md">
        {message}
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        {onRetry && (
          <button className="tool-card !px-5 !py-2.5" onClick={onRetry}>
            Retry Request
          </button>
        )}
        {onBrowseLaptops && (
          <button className="primary-button" onClick={onBrowseLaptops}>
            Browse Laptop Directory
          </button>
        )}
        {onGoHome && (
          <button className="tool-card !px-5 !py-2.5" onClick={onGoHome}>
            Back to Home
          </button>
        )}
      </div>
    </div>
  );
}
