/**
 * Zero-download festive celesta/music-box audio engine using Web Audio API.
 * Strictly triggered after a user gesture to honor mobile browser autoplay rules.
 */
class FestiveAudio {
  private ctx: AudioContext | null = null
  private enabled = true

  public isEnabled(): boolean {
    return this.enabled
  }

  public setEnabled(next: boolean): void {
    this.enabled = next
  }

  public toggle(): boolean {
    this.enabled = !this.enabled
    if (this.enabled) {
      this.playSparkle()
    }
    return this.enabled
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtor) return null
      this.ctx = new AudioCtor()
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Ignore browser resume rejection when autoplay is restricted
      })
    }
    return this.ctx
  }

  private playTone(freq: number, startOffset: number, duration: number, peakGain: number, type: OscillatorType = 'sine'): void {
    if (!this.enabled) return
    const ctx = this.getContext()
    if (!ctx) return

    const now = ctx.currentTime + startOffset
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.025)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + duration + 0.04)
  }

  public playOpenChime(): void {
    // Warm golden major-9th arpeggio (C5 - E5 - G5 - B5 - D6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]
    notes.forEach((freq, i) => {
      this.playTone(freq, i * 0.11, 1.4, 0.055, 'sine')
      this.playTone(freq * 2, i * 0.11, 0.7, 0.015, 'triangle')
    })
  }

  public playCelebrationChord(): void {
    // Gentle joyful sparkle burst
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98]
    chord.forEach((freq, i) => {
      this.playTone(freq, i * 0.075, 1.25, 0.04, 'sine')
    })
  }

  public playSparkle(): void {
    this.playTone(1046.5, 0, 0.45, 0.04, 'sine')
    this.playTone(1318.5, 0.06, 0.55, 0.032, 'triangle')
  }
}

export const festiveAudio = new FestiveAudio()
