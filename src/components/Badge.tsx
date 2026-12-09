// components/Badge.tsx
import type { ReactNode } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

// Two sizes site-wide: "lg" for the hero skills, "sm" for every supporting tag.
const sizeStyles = {
    lg: { badge: 'px-3 py-2 text-sm gap-2', icon: 'w-4 h-4' },
    sm: { badge: 'px-2.5 py-1 text-xs gap-1.5', icon: 'w-3 h-3' },
};

// Blue and red are based on the project logo colours (#007AFF and #FF0000), lightened for dark backgrounds.
const accentStyles = {
    green: { badge: 'bg-[#0e2016] border-green-800 text-green-100', icon: '' },
    blue: { badge: 'bg-[#007AFF]/15 border-[#3b9bff]/60 text-blue-50', icon: 'text-[#3b9bff]' },
    red: { badge: 'bg-[#ff0000]/15 border-[#ff4d4d]/60 text-red-50', icon: 'text-[#ff4d4d]' },
};

interface BadgeProps {
    children: ReactNode;
    icon?: IconDefinition;
    size?: keyof typeof sizeStyles;
    accent?: keyof typeof accentStyles;
}

export default function Badge({ children, icon, size = 'sm', accent = 'green' }: BadgeProps) {
    const styles = sizeStyles[size];

    return (
        <span className={`inline-flex items-center border rounded-md ${styles.badge} ${accentStyles[accent].badge}`}>
            {icon && <FontAwesomeIcon icon={icon} className={`${styles.icon} ${accentStyles[accent].icon} shrink-0`} />}
            {children}
        </span>
    );
}
