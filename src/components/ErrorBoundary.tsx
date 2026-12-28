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
        <main className="min-h-dvh bg-[#0c1119] text-[#f5efe2] flex items-center justify-center p-6 text-center">
          <div className="stationery-card max-w-sm rounded-xl p-8">
            <p className="font-display text-sm tracking-[0.22em] text-[#D9B878]">01 · 01 · 2027</p>
            <h1 className="font-display mt-3 text-2xl font-semibold text-[#F5EFE2]">
              Something didn&apos;t load properly
            </h1>
            <p className="mt-2 text-sm text-[#C9C1B2]">
              Please reload this page to open the New Year 2027 card.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="brass-btn mt-6 min-h-[46px] w-full rounded-md px-5 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Return to card
            </button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
