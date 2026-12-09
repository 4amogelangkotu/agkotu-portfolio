// components/Navbar.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faDownload } from '@fortawesome/free-solid-svg-icons';

const navLinks = [
    { label: 'about', hash: '#about' },
    { label: 'experience', hash: '#experience' },
    { label: 'education', hash: '#education' },
    { label: 'projects', hash: '#projects' },
    { label: 'contact', hash: '#contact' },
];

export default function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="fixed top-0 inset-x-0 z-50 font-mono bg-black/70 backdrop-blur-md border-b border-gray-800">
            <nav aria-label="Main" className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="text-green-400 font-bold hover:text-green-300 transition-colors duration-300"
                >
                    ~/agkotu<span className="text-gray-500">$</span>
                </Link>

                <ul className="hidden md:flex items-center gap-6 text-sm">
                    {navLinks.map((link) => (
                        <li key={link.hash}>
                            <Link
                                to={{ pathname: '/', hash: link.hash }}
                                className="text-gray-300 hover:text-green-400 transition-colors duration-300"
                            >
                                ./{link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <button
                            type="button"
                            onClick={onOpenPalette}
                            aria-label="Open command palette (Ctrl+K)"
                            className="inline-flex items-center gap-1 text-xs text-gray-400 border border-gray-700 rounded-md px-2 py-1 hover:text-green-400 hover:border-green-500 transition-colors duration-300"
                        >
                            <kbd className="font-mono">Ctrl</kbd>
                            <kbd className="font-mono">K</kbd>
                        </button>
                    </li>
                    <li>
                        <a
                            href="/cv.pdf"
                            download="amogelang-kotu-cv.pdf"
                            className="inline-flex items-center gap-2 bg-green-900 text-green-100 px-3 py-1.5 rounded-md border border-transparent transition-all duration-300 ease-in-out hover:border-green-400 hover:bg-green-800"
                        >
                            <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
                            CV
                        </a>
                    </li>
                </ul>

                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-menu"
                    className="md:hidden text-gray-300 hover:text-green-400 p-2"
                >
                    <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} className="w-5 h-5" />
                </button>
            </nav>

            {menuOpen && (
                <ul id="mobile-menu" className="md:hidden border-t border-gray-800 px-6 py-4 space-y-3 bg-black/90">
                    {navLinks.map((link) => (
                        <li key={link.hash}>
                            <Link
                                to={{ pathname: '/', hash: link.hash }}
                                onClick={closeMenu}
                                className="block text-gray-300 hover:text-green-400"
                            >
                                <span className="text-green-700 mr-2">&gt;</span>
                                ./{link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <button
                            type="button"
                            onClick={() => { closeMenu(); onOpenPalette(); }}
                            className="block text-gray-300 hover:text-green-400"
                        >
                            <span className="text-green-700 mr-2">&gt;</span>
                            ./search
                        </button>
                    </li>
                    <li>
                        <a
                            href="/cv.pdf"
                            download="amogelang-kotu-cv.pdf"
                            onClick={closeMenu}
                            className="inline-flex items-center gap-2 bg-green-900 text-green-100 px-3 py-1.5 rounded-md"
                        >
                            <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
                            Download CV
                        </a>
                    </li>
                </ul>
            )}
        </header>
    );
}
