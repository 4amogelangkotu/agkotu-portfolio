// src/components/RootLayout.tsx
import { useEffect, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "./Navbar";
import CommandPalette from "./CommandPalette";

const isTypingTarget = (target: EventTarget | null) =>
    target instanceof HTMLElement && !!target.closest("input, textarea, select, [contenteditable='true']");

export default function RootLayout() {
    const [paletteOpen, setPaletteOpen] = useState(false);

    // Ctrl/Cmd+K anywhere, or "/" when not typing in a field, opens the command palette
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setPaletteOpen((open) => !open);
            } else if (event.key === "/" && !paletteOpen && !isTypingTarget(event.target)) {
                event.preventDefault();
                setPaletteOpen(true);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [paletteOpen]);

    return (
        <>
            <ScrollRestoration />
            <Navbar onOpenPalette={() => setPaletteOpen(true)} />
            <Outlet />
            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        </>
    );
}
