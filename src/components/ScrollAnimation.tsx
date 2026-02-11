"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface ScrollAnimationProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode
    animation?: string
    delay?: number
    threshold?: number
    rootMargin?: string
}

export default function ScrollAnimation({
    children,
    className,
    animation = "animate-in fade-in slide-in-from-bottom-10 duration-1000 ease-out",
    delay = 0,
    threshold = 0.1,
    rootMargin = "0px",
    ...props
}: ScrollAnimationProps) {
    const [isVisible, setIsVisible] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.unobserve(entry.target)
                }
            },
            {
                threshold,
                rootMargin,
            }
        )

        if (ref.current) {
            observer.observe(ref.current)
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current)
            }
        }
    }, [threshold, rootMargin])

    return (
        <div
            ref={ref}
            className={cn(
                isVisible ? animation : "opacity-0", // Only hide if not visible. Once visible, animation class handles opacity.
                className
            )}
            style={isVisible ? { animationFillMode: 'both' } : undefined}
            {...props}
        >
            {children}
        </div>
    )
}
