import {setMuted, useMuted} from '../sound.js';

/* Turns every sound on the page off or on. It is in the header and beside the
   die; both show the same thing, and the choice is remembered. */
export default function SoundButton({className = ''}) {
  const muted = useMuted();
  return (
    <button
      type="button" className={`btn-icon ${className}`.trim()} data-sound="none" onClick={() => setMuted(!muted)}
      aria-pressed={!muted} aria-label="Sound" title={muted ? 'Sound off' : 'Sound on'}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        <path d={muted ? 'M16 9l5 6M21 9l-5 6' : 'M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12'} stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    </button>
  );
}
