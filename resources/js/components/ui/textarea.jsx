import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const inputVariants = cva(
    'flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
    {
        variants: {
            variant: {
                default: '',
                flushed: 'border-0 border-b rounded-none px-0 focus-visible:ring-0',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

const Input = React.forwardRef(({ className, variant, type, ...props }, ref) => {
    return (
        <input
            type={type}
            className={cn(inputVariants({ variant }), className)}
            ref={ref}
            {...props}
        />
    );
});
Input.displayName = 'Input';

export { Input, inputVariants };
