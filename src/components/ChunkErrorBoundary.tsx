import { Component, type ReactNode } from 'react';

const RELOAD_FLAG = 'vm-chunk-reload';

interface Props {
  children: ReactNode;
  lang: 'en' | 'pt';
}

interface State {
  failed: boolean;
}

/**
 * Captura falha ao carregar uma seção sob demanda (ex.: arquivo de uma versão antiga
 * após um deploy). Recarrega a página uma vez; se falhar de novo, mostra aviso em vez
 * de deixar a página inteira em branco.
 */
export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch() {
    try {
      if (!sessionStorage.getItem(RELOAD_FLAG)) {
        sessionStorage.setItem(RELOAD_FLAG, '1');
        window.location.reload();
      }
    } catch {
      // Sem sessionStorage: apenas mostra o aviso.
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const pt = this.props.lang === 'pt';
    return (
      <div role="alert" className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-slate-600 dark:text-slate-400">
        <p>{pt ? 'Não foi possível carregar esta seção. Talvez uma nova versão do site tenha sido publicada.' : 'This section could not be loaded. A new version of the site may have been published.'}</p>
        <button
          type="button"
          onClick={() => {
            sessionStorage.removeItem(RELOAD_FLAG);
            window.location.reload();
          }}
          className="mt-4 rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-800 dark:border-slate-700 dark:text-slate-100"
        >
          {pt ? 'Recarregar para ver a versão atual' : 'Reload to see the latest version'}
        </button>
      </div>
    );
  }
}
