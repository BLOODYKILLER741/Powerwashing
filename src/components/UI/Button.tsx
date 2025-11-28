import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'outline' | 'glass';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    className?: string;
}

const Button = ({ variant = 'primary', size = 'md', children, className, ...props }: ButtonProps) => {
    const variants = {
        primary: 'bg-primary text-background hover:bg-primary-dark shadow-[0_0_20px_rgba(0,242,255,0.3)]',
        outline: 'border-2 border-primary text-primary hover:bg-primary/10',
        glass: 'bg-glass backdrop-blur-md border border-glass-border text-white hover:bg-white/10',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                'relative overflow-hidden rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant === 'primary' && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />
            )}
        </motion.button>
    );
};

export default Button;
