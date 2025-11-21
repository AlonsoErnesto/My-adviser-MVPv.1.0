
import { LoaderCircleIcon, LucideIcon } from 'lucide-react';

interface ButtonStepProps {
  onBack?: () => void;
  onNext?: () => void;
  disabled?: boolean;
  icon: LucideIcon | "loading";  // <-- importante
}

export const ButtonStep = ({
  onBack,
  onNext,
  icon,
  disabled,
}: ButtonStepProps) => {
  const handleClick = onBack ?? onNext;

  if (!disabled && !handleClick) {
    throw new Error("ButtonStep necesita una función onBack o onNext");
  }
  const Icon = icon === "loading" ? LoaderCircleIcon : icon;

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`flex h-15 w-15 items-center justify-center rounded-full bg-blue-600 text-white transition-transform duration-200 hover:scale-105 ${disabled && 'opacity-50 pointer-events-none'
        }`}
    >
      {icon === "loading" ? (
        <LoaderCircleIcon className="animate-spin transition-opacity duration-200 opacity-100" size={30} aria-hidden="true" />
      ) : (
        <Icon size={30} />
      )}
    </button>
  );
};
