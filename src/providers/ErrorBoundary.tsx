import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

/** App-wide safety net so a rendering error never shows a blank white screen. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('[ErrorBoundary]', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg-base px-6 text-center">
          <h1 className="font-display text-display-h2 text-text-primary">Something went wrong</h1>
          <p className="max-w-md text-text-secondary">
            An unexpected error occurred. Try reloading the page — if it keeps happening, let us
            know via the feedback link on the home page.
          </p>
          <button
            onClick={() => window.location.assign('/')}
            className="rounded-sm bg-action-primary-bg px-6 py-3 font-semibold text-action-primary-text"
          >
            Back to Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
