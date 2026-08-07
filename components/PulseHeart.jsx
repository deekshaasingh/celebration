'use client';

export default function PulseHeart({ size = 90 }) {
  return (
    <div className="relative flex items-center justify-center">
      <span
        className="absolute rounded-full bg-rose/25 blur-2xl animate-heartbeat"
        style={{ width: size * 1.8, height: size * 1.8 }}
        aria-hidden="true"
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#e6516b"
        className="relative animate-heartbeat text-glow"
      >
        <path d="M12 21s-6.7-4.35-9.3-8.2C.8 9.9 1.5 6.4 4.4 4.9c2.2-1.15 4.6-.4 6 1.35C11.7 4.5 14.1 3.75 16.3 4.9c2.9 1.5 3.6 5 1.7 7.9C18.7 16.65 12 21 12 21z" />
      </svg>
    </div>
  );
}
