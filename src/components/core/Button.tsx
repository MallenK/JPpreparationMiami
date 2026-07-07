import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

type ButtonVariant = 'primary' | 'outline' | 'cyan';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonOwnProps<As extends ElementType> {
  as?: As;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  children: ReactNode;
}

type ButtonProps<As extends ElementType> = ButtonOwnProps<As> &
  Omit<ComponentPropsWithoutRef<As>, keyof ButtonOwnProps<As>>;

/** Pill-shaped CTA in three flavors: primary, outline, cyan. */
export function Button<As extends ElementType = 'button'>({
  as,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  disabled = false,
  children,
  className,
  ...rest
}: ButtonProps<As>) {
  const As_ = as || 'button';
  const classes = ['btn', `btn-${variant}`, `btn-${size}`, className].filter(Boolean).join(' ');

  return (
    <As_ className={classes} disabled={disabled} {...rest}>
      {Icon && iconPosition === 'left' && <Icon size={18} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={18} />}
    </As_>
  );
}
