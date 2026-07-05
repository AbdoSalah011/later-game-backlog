export function LaterMark({ className = 'h-8 w-8' }: { className?: string }) {
  // Four rounded "tag" shapes in a pinwheel, alternating filled/outline —
  // uses currentColor so it inherits theme color automatically.
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 3.5a3 3 0 0 1 4.2 0l5.8 5.8a3 3 0 0 1 0 4.2l-8 8a3 3 0 0 1-4.2 0l-.5-.5V6.7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M22 36.5a3 3 0 0 1-4.2 0l-5.8-5.8a3 3 0 0 1 0-4.2l8-8a3 3 0 0 1 4.2 0l.5.5v13.8z"
        fill="currentColor"
      />
      <path
        d="M3.5 22a3 3 0 0 1 0-4.2l5.8-5.8a3 3 0 0 1 4.2 0l8 8a3 3 0 0 1 0 4.2l-.5.5H6.7z"
        fill="currentColor"
      />
      <path
        d="M36.5 18a3 3 0 0 1 0 4.2l-5.8 5.8a3 3 0 0 1-4.2 0l-8-8a3 3 0 0 1 0-4.2l.5-.5h13.8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      />
    </svg>
  );
}
