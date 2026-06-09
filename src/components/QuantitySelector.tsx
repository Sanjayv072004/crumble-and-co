'use client';

interface QuantitySelectorProps {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
  size?: 'sm' | 'md';
}

export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
  size = 'md',
}: QuantitySelectorProps) {
  const buttonClass =
    size === 'sm'
      ? 'w-7 h-7 text-sm'
      : 'w-8 h-8 text-base';
  const countClass = size === 'sm' ? 'w-8 text-sm' : 'w-10 text-base';

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className={`${buttonClass} rounded-full bg-primary text-secondary font-bold hover:bg-accent transition-colors duration-200 flex items-center justify-center`}
      >
        −
      </button>
      <span
        className={`${countClass} text-center font-lato font-bold text-primary`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Increase quantity"
        className={`${buttonClass} rounded-full bg-primary text-secondary font-bold hover:bg-accent transition-colors duration-200 flex items-center justify-center`}
      >
        +
      </button>
    </div>
  );
}
