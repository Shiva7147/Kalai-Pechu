/**
 * Client-Side Acoustic Pre-processor for Rural Workshop Noise.
 * Implements a BiquadFilterNode bandpass filter (85 Hz to 3500 Hz)
 * to suppress low-frequency loom rumble, fan hum, and high-frequency metallic clicks.
 */
export class AcousticPreProcessor {
  private audioCtx: AudioContext | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private highpassFilter: BiquadFilterNode | null = null;
  private lowpassFilter: BiquadFilterNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private destinationNode: MediaStreamAudioDestinationNode | null = null;

  constructor() {}

  public async initialize(stream: MediaStream): Promise<{
    processedStream: MediaStream;
    analyser: AnalyserNode;
  }> {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.audioCtx = new AudioContextClass();

    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    this.sourceNode = this.audioCtx.createMediaStreamSource(stream);

    // 1. Highpass filter at 85 Hz (strips low floor vibrations, AC hum, distant motor rumble)
    this.highpassFilter = this.audioCtx.createBiquadFilter();
    this.highpassFilter.type = 'highpass';
    this.highpassFilter.frequency.value = 85;
    this.highpassFilter.Q.value = 0.707;

    // 2. Lowpass filter at 3500 Hz (strips high metal clangs, sharp shuttle clicks, whistles)
    this.lowpassFilter = this.audioCtx.createBiquadFilter();
    this.lowpassFilter.type = 'lowpass';
    this.lowpassFilter.frequency.value = 3500;
    this.lowpassFilter.Q.value = 0.707;

    // 3. Dynamic Range Compressor to even out voice distance & soften loud thumps
    this.compressor = this.audioCtx.createDynamicsCompressor();
    this.compressor.threshold.setValueAtTime(-24, this.audioCtx.currentTime);
    this.compressor.knee.setValueAtTime(30, this.audioCtx.currentTime);
    this.compressor.ratio.setValueAtTime(12, this.audioCtx.currentTime);
    this.compressor.attack.setValueAtTime(0.003, this.audioCtx.currentTime);
    this.compressor.release.setValueAtTime(0.25, this.audioCtx.currentTime);

    // 4. Analyser node for live visual waveform
    this.analyser = this.audioCtx.createAnalyser();
    this.analyser.fftSize = 256;
    this.analyser.smoothingTimeConstant = 0.8;

    // 5. Destination node to pipe filtered audio into MediaRecorder
    this.destinationNode = this.audioCtx.createMediaStreamDestination();

    // Connect audio graph
    this.sourceNode
      .connect(this.highpassFilter)
      .connect(this.lowpassFilter)
      .connect(this.compressor)
      .connect(this.analyser)
      .connect(this.destinationNode);

    return {
      processedStream: this.destinationNode.stream,
      analyser: this.analyser,
    };
  }

  public cleanup() {
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close().catch(() => {});
    }
  }
}
