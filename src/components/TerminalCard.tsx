// components/TerminalCard.tsx
import type { ReactNode } from 'react';
import TerminalWindowBar from './TerminalWindowBar';

interface TerminalCardProps {
    command: string;
    children: ReactNode;
    className?: string;
}

// A terminal-window card: traffic-light bar, a "$ command" prompt, then the output.
export default function TerminalCard({ command, children, className = 'border-gray-700' }: TerminalCardProps) {
    return (
        <div className={`bg-[#0d0e0e] p-6 md:p-8 rounded-lg border ${className}`}>
            <TerminalWindowBar />
            <div className="mb-4">
                <span className="text-green-400 break-all">$ {command}</span>
            </div>
            {children}
        </div>
    );
}
