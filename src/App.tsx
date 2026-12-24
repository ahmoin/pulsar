import { useEffect, useState } from 'react'

type Screen =
  | 'menu'
  | 'setup'
  | 'gameplay'
  | 'multiplayer'
  | 'shop'
  | 'stats'
  | 'settings'
  | 'customize';

type ThemeId = 'default' | 'ice' | 'lilac' | 'mono';
type Appearance = 'dark' | 'light';

function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [theme, setTheme] = useState<ThemeId>('default');
  const [appearance, setAppearance] = useState<Appearance>('dark');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'default') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    root.setAttribute('data-appearance', appearance);
  }, [theme, appearance])
  
  const accentTextClass = theme === 'mono' ? 'text-black' : 'text-white';

 if (screen === 'menu') {
    return (
      <div className="flex h-full w-full flex-col bg-bg text-fg">
        <header className="flex items-center justify-between border-b border-line px-6 py-4">
          <button
            type="button"
            onClick={() => setScreen('stats')}
            className="flex items-center gap-3 border border-line bg-surface px-4 py-2 text-sm transition-colors hover:bg-surface-hover"
          >
            <span className="inline-block h-3 w-3 rotate-45 border border-fg-muted" />
            <span>Player</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScreen('settings')}
              className="border border-line bg-surface px-4 py-2 text-sm transition-colors hover:bg-surface-hover"
            >
              Settings
            </button>
            <button
              type="button"
              onClick={() => setScreen('customize')}
              className="border border-line bg-surface px-4 py-2 text-sm transition-colors hover:bg-surface-hover"
            >
              Customize
            </button>
            <button
              type="button"
              onClick={() => setScreen('shop')}
              className="border border-line bg-surface px-4 py-2 text-sm font-mono transition-colors hover:bg-surface-hover"
            >
              0 +
            </button>
          </div>
        </header>

        <main className="flex flex-1 flex-col justify-center px-10 md:px-20">
          <div className="mb-10">
            <h1 className="text-6xl font-black tracking-tight italic">
              PULSAR
            </h1>
            <p className="mt-2 text-sm text-fg-muted">Hello!</p>
          </div>

          <nav className="flex w-full max-w-md flex-col gap-3">
            <button
              type="button"
              onClick={() => setScreen('setup')}
              className={`clip-menu-btn bg-accent px-8 py-5 text-left text-2xl font-bold tracking-wide transition-opacity hover:opacity-90 ${accentTextClass}`}
            >
              PLAY
            </button>
            <button
              type="button"
              onClick={() => setScreen('multiplayer')}
              className="clip-menu-btn border border-line bg-surface px-8 py-4 text-left text-lg font-medium tracking-wide transition-colors hover:bg-surface-hover"
            >
              MULTIPLAYER
            </button>
            <button
              type="button"
              onClick={() => setScreen('shop')}
              className="clip-menu-btn border border-line bg-surface px-8 py-4 text-left text-lg font-medium tracking-wide transition-colors hover:bg-surface-hover"
            >
              SHOP
            </button>
          </nav>
        </main>
      </div>
    );
  }
}

export default App
