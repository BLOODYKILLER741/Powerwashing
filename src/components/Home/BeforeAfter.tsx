import { useState, useRef, useEffect } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

const BeforeAfter = () => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);

    const handleMove = (event: MouseEvent | TouchEvent) => {
        if (!containerRef.current) return;

        const { left, width } = containerRef.current.getBoundingClientRect();
        const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
        const position = ((clientX - left) / width) * 100;

        setSliderPosition(Math.min(100, Math.max(0, position)));
    };

    const handleMouseDown = () => {
        isDragging.current = true;
    };

    useEffect(() => {
        const handleGlobalMove = (e: MouseEvent | TouchEvent) => {
            if (isDragging.current) {
                handleMove(e);
            }
        };

        const handleGlobalUp = () => {
            isDragging.current = false;
        };

        window.addEventListener('mousemove', handleGlobalMove);
        window.addEventListener('touchmove', handleGlobalMove);
        window.addEventListener('mouseup', handleGlobalUp);
        window.addEventListener('touchend', handleGlobalUp);

        return () => {
            window.removeEventListener('mousemove', handleGlobalMove);
            window.removeEventListener('touchmove', handleGlobalMove);
            window.removeEventListener('mouseup', handleGlobalUp);
            window.removeEventListener('touchend', handleGlobalUp);
        };
    }, []);

    return (
        <section className="py-24 relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        See the <span className="text-gradient">Difference</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Drag the slider to see the transformation.
                    </p>
                </div>

                <div
                    ref={containerRef}
                    className="relative w-full max-w-5xl mx-auto aspect-video rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-2xl border border-glass-border"
                    onMouseDown={handleMouseDown}
                    onTouchStart={handleMouseDown}
                >
                    {/* After Image (Background) */}
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                            alt="After Cleaning"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-primary/80 backdrop-blur text-background px-3 py-1 rounded-full text-sm font-bold">
                            AFTER
                        </div>
                    </div>

                    {/* Before Image (Foreground, clipped) */}
                    <div
                        className="absolute inset-0 overflow-hidden"
                        style={{ width: `${sliderPosition}%` }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                            alt="Before Cleaning"
                            className="w-full h-full object-cover max-w-none"
                            style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
                        />
                        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur text-white px-3 py-1 rounded-full text-sm font-bold">
                            BEFORE
                        </div>
                    </div>

                    {/* Slider Handle */}
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
                        style={{ left: `${sliderPosition}%` }}
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <ChevronsLeftRight className="w-6 h-6 text-primary" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeforeAfter;
