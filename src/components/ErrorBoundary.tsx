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
        <main className="min-h-dvh bg-[#fff8ee] text-[#2d1517] flex items-center justify-center p-6 text-center">
          <div className="festive-card max-w-sm rounded-2xl p-8">
            <p className="text-2xl font-bold text-[#C62828]">नव वर्ष 2027</p>
            <h1 className="mt-3 text-lg font-bold text-[#6D131B]">
              पेज लोड होने में समस्या आई
            </h1>
            <p className="mt-2 text-sm text-[#6B4B4E]">
              कृपया पेज को दोबारा लोड करें।
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="festive-btn mt-6 min-h-[48px] w-full rounded-full px-5 py-2.5 text-base font-bold cursor-pointer"
            >
              मुख्य पेज पर जाएँ
            </button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
