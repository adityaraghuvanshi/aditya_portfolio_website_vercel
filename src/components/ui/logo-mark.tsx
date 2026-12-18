/** Brand mark: a heavy geometric "A". Same vector as /icon.svg. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path fill="currentColor" fillRule="evenodd" d="M14 50 27 14h10l13 36h-9l-2.5-8h-13L23 50Zm14-15.5h8L32 22.5Z" />
    </svg>
  );
}
