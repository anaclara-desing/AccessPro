import { useEffect, useRef, useState } from 'react';
import { Type, Plus, Minus, RotateCcw, Contrast, Volume2, VolumeX, ChevronDown, Move, Pause, Play } from 'lucide-react';
import { useAccessibility } from '../contexts/AccessibilityContext';

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function AccessibilityToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ x: 24, y: 24 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef({ x: 0, y: 0 });

  const {
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    highContrast,
    toggleHighContrast,
    readAloud,
    isPaused,
    toggleReadAloud,
    pauseReadAloud,
    resumeReadAloud,
  } = useAccessibility();

  useEffect(() => {
    const storedPosition = window.localStorage.getItem('accessibility-panel-position');
    if (storedPosition) {
      try {
        const parsed = JSON.parse(storedPosition) as { x?: number; y?: number };
        setPosition({
          x: clamp(parsed.x ?? 24, 12, window.innerWidth - 280),
          y: clamp(parsed.y ?? 24, 12, window.innerHeight - 220),
        });
      } catch {
        // ignore malformed saved position
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('accessibility-panel-position', JSON.stringify(position));
  }, [position]);

  useEffect(() => {
    if (!isDragging) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const deltaX = event.clientX - dragOriginRef.current.x;
      const deltaY = event.clientY - dragOriginRef.current.y;

      dragOriginRef.current = { x: event.clientX, y: event.clientY };

      setPosition((current) => ({
        x: clamp(current.x + deltaX, 12, window.innerWidth - 280),
        y: clamp(current.y + deltaY, 12, window.innerHeight - 220),
      }));
    };

    const handlePointerUp = () => setIsDragging(false);

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging]);

  const startDragging = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    dragOriginRef.current = { x: event.clientX, y: event.clientY };
    setIsDragging(true);
  };

  return (
    <div className="fixed z-50" style={{ left: `${position.x}px`, top: `${position.y}px` }}>
      <div className="rounded-2xl border border-border/60 bg-background/95 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2 px-2 py-1">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex flex-1 items-center gap-3 rounded-2xl px-2 py-2 text-sm font-semibold transition-colors hover:bg-accent/70"
            aria-expanded={isOpen}
            aria-controls="accessibility-panel"
          >
            <Type className="h-4 w-4 text-primary" />
            <span>Acessibilidade</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onPointerDown={startDragging}
            className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-accent/70 active:cursor-grabbing"
            aria-label="Mover painel de acessibilidade"
            title="Mover painel de acessibilidade"
          >
            <Move className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>

        {isOpen && (
          <div id="accessibility-panel" className="border-t border-border/60 px-3 pb-3 pt-2">
            <div className="flex items-center gap-2 rounded-xl bg-muted/30 p-1">
              <button
                type="button"
                onClick={decreaseFontSize}
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-accent transition-colors"
                aria-label="Diminuir fonte"
                title="Diminuir fonte"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[3.25rem] text-center text-sm font-semibold">{fontSize}px</span>
              <button
                type="button"
                onClick={increaseFontSize}
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-accent transition-colors"
                aria-label="Aumentar fonte"
                title="Aumentar fonte"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={resetFontSize}
                className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-accent transition-colors"
                aria-label="Resetar fonte"
                title="Resetar fonte"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>

            <div className="mt-2 space-y-2">
              <button
                type="button"
                onClick={toggleHighContrast}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  highContrast ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                }`}
                aria-label={highContrast ? 'Desativar alto contraste' : 'Ativar alto contraste'}
                title={highContrast ? 'Desativar alto contraste' : 'Ativar alto contraste'}
                aria-pressed={highContrast}
              >
                <Contrast className="h-4 w-4" />
                <span>Alto contraste</span>
              </button>

              <button
                type="button"
                onClick={toggleReadAloud}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                  readAloud ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                }`}
                aria-label={readAloud ? 'Parar leitura por voz' : 'Iniciar leitura por voz'}
                title={readAloud ? 'Parar leitura por voz' : 'Iniciar leitura por voz'}
                aria-pressed={readAloud}
              >
                {readAloud ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                <span>{readAloud ? 'Parar leitura' : 'Leitura por voz'}</span>
              </button>

              <button
                type="button"
                onClick={isPaused ? resumeReadAloud : pauseReadAloud}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-accent"
                aria-label={isPaused ? 'Continuar leitura por voz' : 'Pausar leitura por voz'}
                title={isPaused ? 'Continuar leitura por voz' : 'Pausar leitura por voz'}
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                <span>{isPaused ? 'Continuar leitura' : 'Pausar leitura'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
