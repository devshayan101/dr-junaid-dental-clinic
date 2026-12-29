'use client';

import React from 'react';

interface ButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  isFullWidth?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  label,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  variant = 'primary',
  size = 'md',
  isFullWidth = false,
  icon,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-control font-medium transition-[background-color,border-color,color,transform] duration-[160ms] active:scale-[0.98]';
  const sizing = size === 'sm' ? 'px-3.5 py-2 text-sm' : 'px-5 py-3 text-[15px]';
  const width = isFullWidth ? 'w-full' : '';

  const styles = {
    primary: 'bg-accent text-accent-on hover:bg-accent-hover border border-transparent',
    secondary:
      'bg-elevated text-ink-primary border border-strong hover:bg-surface',
    ghost:
      'bg-transparent text-ink-secondary hover:text-ink-primary hover:bg-surface border border-transparent',
  }[variant];

  const className = `${base} ${sizing} ${styles} ${width}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={className}>
        {icon}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

interface TextInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'tel';
  isRequired?: boolean;
}

export function TextInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  isRequired = false,
}: TextInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-primary">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={isRequired}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-control border border-strong bg-elevated px-3.5 py-2.5 text-[15px] text-ink-primary placeholder:text-ink-muted transition-[border-color] duration-[160ms] hover:border-ink-primary"
      />
    </div>
  );
}

interface SelectInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

export function SelectInput({
  id,
  label,
  value,
  onChange,
  options,
}: SelectInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-primary">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-control border border-strong bg-elevated px-3.5 py-2.5 text-[15px] text-ink-primary transition-[border-color] duration-[160ms] hover:border-ink-primary"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
