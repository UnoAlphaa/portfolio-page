export default function WalkingAvatar() {
  return (
    <div className="walker" aria-label="3D cartoon model of Unoamaka walking toward you">
      <div className="walker-bubble" aria-hidden="true">
        Hey, I&apos;m Unoamaka 👋
        <span>Frontend · AI evaluation · Docs</span>
      </div>
      <div className="walker-stage" aria-hidden="true">
        <div className="walker-glow" />
        <div className="walker-body">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="walker-frame frame-a" src="/avatar/walk-1.webp" alt="" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="walker-frame frame-b" src="/avatar/walk-2.webp" alt="" />
        </div>
        <div className="walker-shadow" />
      </div>
    </div>
  );
}
