import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false }

  public static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unexpected UI error:', error, info)
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-dvh bg-[#050816] text-slate-100 flex items-center justify-center p-6 text-center">
          <div className="glass-panel max-w-sm rounded-3xl p-8">
            <p className="font-display text-2xl font-bold text-[#F5C76B]">WishGlow 2027</p>
            <h1 className="mt-3 text-lg font-semibold text-white">Something went softly wrong</h1>
            <p className="mt-2 text-sm text-slate-300">
              Please reload the page to continue opening your New Year 2027 greeting.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="gold-btn mt-6 w-full rounded-full px-5 py-3 text-sm font-bold cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
