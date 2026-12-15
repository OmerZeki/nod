import * as React from 'react';
import { Field as FieldPrimitive } from '@base-ui/react/field';
import { Input as InputPrimitive } from '@base-ui/react/input';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx as cn } from 'clsx';
import { PasswordInput } from './password-input';
import { Tooltip, type TooltipProps } from './tooltip';
import { X } from './core-icons';

const buttonVariants = cva('button', {
  variants: {
    variant: {
      default: 'button-primary',
      secondary: 'button-secondary',
      ghost: 'button-ghost',
      outline: 'button-outline',
      destructive: 'button-destructive',
    },
    size: { default: 'button-default', sm: 'button-sm', icon: 'button-icon' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

export function Button(
  options: useRender.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
      shortcut?: string;
      tooltipSide?: TooltipProps['side'];
      tooltipDelay?: number;
    },
) {
  const { className, variant, size, render, title, shortcut, tooltipSide, tooltipDelay, ...props } =
    options;
  const control = useRender({
    render: render ?? <button />,
    props: { ...props, className: cn(buttonVariants({ variant, size }), className) },
  });
  if (!('title' in options)) return control;
  return (
    <Tooltip content={title} shortcut={shortcut} side={tooltipSide} delay={tooltipDelay}>
      {props.disabled && title && !render ? (
        <span className="tooltip-disabled-trigger" tabIndex={0}>
          {control}
        </span>
      ) : (
        control
      )}
    </Tooltip>
  );
}

export const FieldLabelText = React.createContext<string | undefined>(undefined);

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  const label = React.useContext(FieldLabelText);
  return props.type === 'password' ? (
    <PasswordInput ref={ref} className={className} {...props} revealLabel={label} />
  ) : (
    <InputPrimitive ref={ref} className={cn('input', className)} {...props} />
  );
});
Input.displayName = 'Input';

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <FieldPrimitive.Root className="field">
      <FieldPrimitive.Label className="field-label">{label}</FieldPrimitive.Label>
      <FieldLabelText.Provider value={label}>
        {React.Children.map(children, (child) =>
          React.isValidElement<object>(child) &&
          (child.type === 'input' || child.type === 'textarea')
            ? React.createElement(InputPrimitive, {
                ...child.props,
                render: React.createElement(child.type),
              })
            : child,
        )}
      </FieldLabelText.Provider>
      {hint && (
        <FieldPrimitive.Description className="field-hint">{hint}</FieldPrimitive.Description>
      )}
    </FieldPrimitive.Root>
  );
}

export function Notice({
  children,
  kind = 'error',
  onDismiss,
}: {
  children: React.ReactNode;
  kind?: 'error' | 'info' | 'success';
  onDismiss?(): void;
}) {
  return (
    <div
      className={cn('notice', `notice-${kind}`, onDismiss && 'notice-dismissible')}
      role={kind === 'error' ? 'alert' : 'status'}
    >
      {children}
      {onDismiss && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="notice-dismiss"
          aria-label="Dismiss notification"
          onClick={onDismiss}
        >
          <X size={16} aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
