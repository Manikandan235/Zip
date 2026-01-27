'use client';

import React, { useRef } from 'react';
import { useGSAP, gsap } from '@/lib/utils/gsap';

export default function PageWrapper({ children }: { children: React.ReactNode }) {
    const mainRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.fromTo(mainRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1, ease: 'power2.out' }
        );
    }, { scope: mainRef });

    return (
        <div ref={mainRef} className="opacity-0">
            {children}
        </div>
    );
}
