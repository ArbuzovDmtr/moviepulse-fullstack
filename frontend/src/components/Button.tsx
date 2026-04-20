import { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

type Variant = 'primary' | 'ghost' | 'ghost-accent';
type Size    = 'md' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  Variant;
  size?:     Size;
  iconOnly?: boolean;
  children?: ReactNode;
}

export default function Button({
  variant  = 'primary',
  size     = 'md',
  iconOnly = false,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size === 'sm' ? 'btn--sm' : '',
    iconOnly      ? 'btn--icon' : '',
    className,
  ].filter(Boolean).join(' ');

  return <button className={classes} {...rest}>{children}</button>;
}
