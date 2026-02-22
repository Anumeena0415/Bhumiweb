import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost"
    size?: "sm" | "md" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", ...props }, ref) => {
        const variants = {
            primary: "bg-primary text-eco-foreground hover:bg-primary-dark hover:text-white shadow-[0_10px_20px_-10px_rgba(176,227,107,0.4)] hover:shadow-[0_20px_30px_-10px_rgba(69,159,1,0.4)]",
            secondary: "bg-accent text-white hover:bg-yellow-500 shadow-sm",
            outline: "glass text-eco-foreground font-black hover:bg-primary border-primary/20 hover:border-primary",
            ghost: "text-primary hover:bg-primary/10",
        }

        const sizes = {
            sm: "px-3 py-1.5 text-sm",
            md: "px-6 py-3 text-base font-medium",
            lg: "px-8 py-4 text-lg font-bold",
        }

        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-full transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
