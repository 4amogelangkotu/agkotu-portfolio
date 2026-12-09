// components/ProjectGallery.tsx
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faExpand, faXmark } from '@fortawesome/free-solid-svg-icons';
import type { GalleryImage } from '../data/projectsData';

interface ProjectGalleryProps {
    images: GalleryImage[];
}

const SWIPE_THRESHOLD_PX = 50;

// "Main Dashboard: The central hub..." -> title "Main Dashboard", description "The central hub..."
const splitCaption = (caption: string) => {
    const match = caption.match(/^([^:.]{2,40}):\s+(.*)$/);
    return match ? { title: match[1], description: match[2] } : { title: null, description: caption };
};

const pad = (n: number) => String(n).padStart(2, '0');

// Segmented "← prev | 01 / 08 | next →" control, shared by the inline gallery and the full-screen view.
function GalleryControls({ index, count, onPrev, onNext }: {
    index: number;
    count: number;
    onPrev: () => void;
    onNext: () => void;
}) {
    const buttonClass = 'inline-flex items-center gap-2 px-3 h-9 text-gray-300 transition-colors duration-300 hover:bg-green-900/40 hover:text-green-400 focus-visible:outline-none focus-visible:bg-green-900/40 focus-visible:text-green-400';

    return (
        <div className="inline-flex items-stretch rounded-md border border-gray-700 bg-[#0d0e0e] text-xs overflow-hidden shrink-0">
            <button type="button" onClick={onPrev} aria-label="Previous screenshot" className={`${buttonClass} border-r border-gray-700`}>
                <FontAwesomeIcon icon={faChevronLeft} className="w-3 h-3" />
                prev
            </button>
            <span className="inline-flex items-center px-3 tabular-nums text-gray-500">
                <span className="text-green-400">{pad(index + 1)}</span>
                <span className="mx-1">/</span>
                {pad(count)}
            </span>
            <button type="button" onClick={onNext} aria-label="Next screenshot" className={`${buttonClass} border-l border-gray-700`}>
                next
                <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
            </button>
        </div>
    );
}

export default function ProjectGallery({ images }: ProjectGalleryProps) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);
    const touchStartX = useRef<number | null>(null);
    const thumbStripRef = useRef<HTMLDivElement | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement | null>(null);
    const count = images.length;

    const nextImage = () => setCurrentIdx((prev) => (prev + 1) % count);
    const prevImage = () => setCurrentIdx((prev) => (prev - 1 + count) % count);

    // Arrow keys page through the gallery from anywhere on the page; Escape closes the full-screen view.
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
            // Leave arrow keys alone while typing (e.g. in the command palette)
            if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select')) return;
            if (event.key === 'Escape') {
                setIsExpanded(false);
            } else if (count > 1 && event.key === 'ArrowRight') {
                setCurrentIdx((prev) => (prev + 1) % count);
            } else if (count > 1 && event.key === 'ArrowLeft') {
                setCurrentIdx((prev) => (prev - 1 + count) % count);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [count]);

    // Keep the active thumbnail centred in the strip (scrolls the strip only, never the page).
    useEffect(() => {
        const strip = thumbStripRef.current;
        const thumb = strip?.children[currentIdx] as HTMLElement | undefined;
        if (!strip || !thumb) return;
        strip.scrollTo({
            left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2,
            behavior: 'smooth',
        });
    }, [currentIdx]);

    // Lock page scroll and move focus to the close button while the full-screen view is open.
    useEffect(() => {
        if (!isExpanded) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isExpanded]);

    const handleTouchStart = (event: React.TouchEvent) => {
        touchStartX.current = event.touches[0].clientX;
    };

    const handleTouchEnd = (event: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const deltaX = event.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;

        if (deltaX <= -SWIPE_THRESHOLD_PX) nextImage();
        else if (deltaX >= SWIPE_THRESHOLD_PX) prevImage();
    };

    if (count === 0) return null;

    const current = images[currentIdx];
    const { title, description } = splitCaption(current.caption);
    const closeButtonClass = 'inline-flex items-center justify-center w-9 h-9 rounded-md border border-gray-700 bg-[#0d0e0e] text-gray-300 transition-colors duration-300 hover:border-green-500 hover:text-green-400 focus-visible:border-green-500';

    return (
        <div role="region" aria-roledescription="carousel" aria-label="Project screenshots">
            {/* --- Main image (click to expand) --- */}
            <button
                type="button"
                onClick={() => setIsExpanded(true)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                aria-label={`Expand screenshot: ${title ?? description}`}
                className="group relative block w-full aspect-video bg-black rounded-md border border-gray-800 overflow-hidden cursor-zoom-in touch-pan-y"
            >
                <img
                    src={current.src}
                    alt={current.caption}
                    className="w-full h-full object-contain"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-2 bg-black/70 border border-gray-700 text-gray-300 text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                    <FontAwesomeIcon icon={faExpand} className="w-3 h-3" />
                    expand
                </span>
            </button>

            {/* --- Caption + controls --- */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mt-4">
                <div aria-live="polite" className="min-w-0">
                    {title && (
                        <p className="text-green-400 font-semibold">
                            <span className="text-gray-600 mr-2">&gt;</span>
                            {title}
                        </p>
                    )}
                    <p className="text-gray-400 text-sm leading-relaxed mt-1">{description}</p>
                </div>

                {count > 1 && (
                    <GalleryControls index={currentIdx} count={count} onPrev={prevImage} onNext={nextImage} />
                )}
            </div>

            {/* --- Thumbnail strip --- */}
            {count > 1 && (
                <div ref={thumbStripRef} className="flex gap-3 overflow-x-auto mt-5 pb-2 snap-x">
                    {images.map((image, idx) => {
                        const isActive = idx === currentIdx;
                        return (
                            <button
                                key={image.src}
                                type="button"
                                onClick={() => setCurrentIdx(idx)}
                                aria-label={`Show screenshot ${idx + 1}: ${splitCaption(image.caption).title ?? image.caption}`}
                                aria-current={isActive}
                                className={`shrink-0 w-28 md:w-32 aspect-video rounded-md overflow-hidden border-2 bg-black snap-start transition-all duration-300 ${isActive ? 'border-green-500 opacity-100' : 'border-gray-800 opacity-50 hover:opacity-100'}`}
                            >
                                <img src={image.src} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
                            </button>
                        );
                    })}
                </div>
            )}

            {count > 1 && (
                <p className="hidden md:block text-xs text-gray-600 mt-2">
                    Tip: use the &larr; &rarr; arrow keys to browse, click the image to expand
                </p>
            )}

            {/* --- Full-screen view --- */}
            {isExpanded && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Screenshot viewer"
                    className="fixed inset-0 z-60 bg-black/95 flex flex-col font-mono"
                    onClick={() => setIsExpanded(false)}
                >
                    <div className="flex items-center justify-between px-4 md:px-8 h-14 border-b border-gray-800 shrink-0">
                        <span className="text-sm text-gray-400 truncate">
                            <span className="text-green-400">$ open</span> ./screenshots/{pad(currentIdx + 1)}
                            {title && <span className="text-green-400 ml-2">{title}</span>}
                        </span>
                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={() => setIsExpanded(false)}
                            aria-label="Close screenshot viewer"
                            className={closeButtonClass}
                        >
                            <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
                        </button>
                    </div>

                    <div
                        className="flex-1 min-h-0 flex items-center justify-center p-4 md:p-8"
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                    >
                        <img
                            src={current.src}
                            alt={current.caption}
                            onClick={(event) => event.stopPropagation()}
                            className="max-w-full max-h-full object-contain rounded-md"
                        />
                    </div>

                    <div
                        className="px-4 md:px-8 py-4 border-t border-gray-800 shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
                        {count > 1 && (
                            <GalleryControls index={currentIdx} count={count} onPrev={prevImage} onNext={nextImage} />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
