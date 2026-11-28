import { useState, useRef, useEffect } from "react";
import { useCurrency, type CurrencyCode } from "../context/CurrencyContext";

interface CurrencySelectorProps {
  compact?: boolean;
  align?: "left" | "right";
  className?: string;
}

export default function CurrencySelector({
  compact = false,
  align = "right",
  className = "",
}: CurrencySelectorProps) {
  const { currency, currencyInfo, setCurrency, availableCurrencies } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`currency-selector-container ${isOpen ? "is-open" : ""} ${className}`}
    >
      <button
        type="button"
        className={`currency-trigger ${compact ? "compact" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Select currency (Current: ${currencyInfo.name})`}
        title={`Current currency: ${currencyInfo.name} (${currencyInfo.symbol})`}
      >
        <span className="currency-flag" aria-hidden="true">{currencyInfo.flag}</span>
        <span className="currency-code">{currencyInfo.code}</span>
        {!compact && <span className="currency-symbol">({currencyInfo.symbol})</span>}
        <svg
          className={`currency-chevron ${isOpen ? "rotated" : ""}`}
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div
          className={`currency-dropdown ${align === "left" ? "align-left" : "align-right"}`}
          role="listbox"
          aria-label="Select regional currency"
        >
          <div className="currency-dropdown-header">
            <span>Select Regional Currency</span>
          </div>
          <div className="currency-options-list">
            {availableCurrencies.map((c) => {
              const isSelected = c.code === currency;
              return (
                <button
                  key={c.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`currency-option ${isSelected ? "selected" : ""}`}
                  onClick={() => {
                    setCurrency(c.code as CurrencyCode);
                    setIsOpen(false);
                  }}
                >
                  <span className="currency-option-flag" aria-hidden="true">{c.flag}</span>
                  <div className="currency-option-details">
                    <span className="currency-option-code-symbol">
                      <strong>{c.code}</strong> · {c.symbol}
                    </span>
                    <span className="currency-option-name">{c.name} ({c.country})</span>
                  </div>
                  {isSelected && (
                    <svg
                      className="currency-checkmark"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
