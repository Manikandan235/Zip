'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/lib/utils/gsap';

interface ScrollRevealProps {
    children: React.ReactNode;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
    delay?: number;
    duration?: number;
    distance?: number;
    className?: string;
    stagger?: number;
}

export default function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    duration = 1,
    distance = 50,
    className = "",
    stagger = 0,
}: ScrollRevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!elementRef.current) return;

        const el = elementRef.current;
        const x = direction === 'left' ? distance : direction === 'right' ? -distance : 0;
        const y = direction === 'up' ? distance : direction === 'down' ? -distance : 0;

        const childrenElements = el.children.length > 0 && stagger > 0
            ? Array.from(el.children)
            : el;

        gsap.fromTo(childrenElements,
            {
                opacity: 0,
                x: x,
                y: y,
            },
            {
                opacity: 1,
                x: 0,
                y: 0,
                duration: duration,
                delay: delay,
                stagger: stagger,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: 'play none none none', // Play only once
                },
            }
        );
    }, { scope: elementRef });

    return (
        <div ref={elementRef} className={className}>
            {children}
        </div>
    );
}
