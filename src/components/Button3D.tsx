import type { ButtonHTMLAttributes } from 'react';

type Button3DProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'warning';
};

export default function Button3D({
  className = '',
  type = 'button',
  variant = 'primary',
  ...props
}: Button3DProps) {
  return (
    <button
      {...props}
      className={`nalar-button3d nalar-button3d--${variant} ${className}`.trim()}
      type={type}
    />
  );
}
