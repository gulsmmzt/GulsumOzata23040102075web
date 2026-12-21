import "./Atmosphere.css"

const randomBetween = (min, max) =>
  Math.random() * (max - min) + min

const stars = Array.from({ length: 240 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${randomBetween(0.6, 2.5)}px`,
  delay: `${randomBetween(0, 7)}s`,
  duration: `${randomBetween(4, 8)}s`,
}))

const brightStars = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${randomBetween(0, 7)}s`,
  size: `${randomBetween(4, 9)}px`,
}))

const particles = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${randomBetween(0.8, 2.7)}px`,
  opacity: randomBetween(0.25, 0.88),
}))

export default function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">

      <div className="galaxy-base" />

      {/* Merkez kozmik hale ve derinlik ışığı */}
      <div className="cosmic-core-glow" />

      {/* Hafif altın ışık huzmeleri */}
      <div className="cosmic-rays" />

      {/* 3D VOLUMETRIC COSMIC CLOUDS */}
      <div className="volumetric-clouds">
        <div className="cloud cloud-distant" />
        <div className="cloud cloud-left" />
        <div className="cloud cloud-center" />
        <div className="cloud cloud-right" />
        <div className="cloud cloud-foreground" />
        <div className="cloud cloud-mist" />
      </div>

      {/* Original nebula background */}
      <div className="nebula-layer">
        <div className="nebula nebula-gold" />
        <div className="nebula nebula-plum" />
        <div className="nebula nebula-purple" />
        <div className="nebula nebula-indigo" />
        <div className="nebula nebula-rose" />
        <div className="nebula nebula-blue" />
      </div>

      <div className="nebula-texture">
        <div className="texture texture-one" />
        <div className="texture texture-two" />
        <div className="texture texture-three" />
      </div>

      {/* Volumetric moving clouds */}
      <div className="volumetric-clouds">
        <div className="cloud cloud-back" />
        <div className="cloud cloud-left" />
        <div className="cloud cloud-center" />
        <div className="cloud cloud-right" />
        <div className="cloud cloud-front" />
        <div className="cloud cloud-violet" />
      </div>

      {/* Celestial orbital rings & side crescents */}
      <div className="celestial-orbits">
        <div className="orbit-ring inner" />
        <div className="orbit-ring outer">
          <span className="orbit-node left-node" />
          <span className="orbit-node right-node" />
        </div>
      </div>

      {/* Constellations & Golden galaxy filaments */}
      <div className="gold-filaments">
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d9a94e" stopOpacity="0" />
              <stop offset="40%" stopColor="#e8c77f" stopOpacity=".65" />
              <stop offset="75%" stopColor="#d9a94e" stopOpacity=".4" />
              <stop offset="100%" stopColor="#d9a94e" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Akıcı altın iplikler */}
          <g stroke="url(#goldLine)" fill="none" strokeWidth="1.1">
            <path d="M-40 180 C120 70 190 120 270 210 S390 340 500 230 S640 90 750 150" />
            <path d="M-30 195 C130 85 200 135 280 225 S400 355 510 245 S650 105 760 165" />
            <path d="M970 70 C1080 10 1150 45 1200 125 S1320 210 1410 130 S1530 70 1650 115" />
            <path d="M980 85 C1090 25 1160 60 1210 140 S1330 225 1420 145 S1540 85 1660 130" />
            <path d="M-50 690 C80 600 170 620 230 700 S350 800 440 730" />
            <path d="M1160 690 C1250 610 1320 620 1390 690 S1510 760 1640 680" />
          </g>

          {/* Sol Üst ve Sol Alt Takımyıldızlar */}
          <g stroke="#e3c17b" fill="#f3dca8" strokeWidth="0.6" opacity="0.45">
            {/* Sol Üst Takımyıldız */}
            <polyline fill="none" points="290,140 345,165 415,155 435,205 365,215 345,165" />
            <circle cx="290" cy="140" r="2" />
            <circle cx="345" cy="165" r="2.5" />
            <circle cx="415" cy="155" r="2" />
            <circle cx="435" cy="205" r="2.2" />
            <circle cx="365" cy="215" r="1.8" />

            {/* Sol Alt Takımyıldız */}
            <polyline fill="none" points="95,740 165,715 195,775 145,845 95,740" />
            <circle cx="95" cy="740" r="2" />
            <circle cx="165" cy="715" r="2.5" />
            <circle cx="195" cy="775" r="2" />
            <circle cx="145" cy="845" r="2.2" />
          </g>
        </svg>
      </div>

      {/* Gold particles */}
      <div className="gold-particles">
        {particles.map((particle) => (
          <span
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              opacity: particle.opacity,
            }}
          />
        ))}
      </div>

      {/* Small stars */}
      <div className="space-stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="dust-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Four-point stars */}
      <div className="bright-stars">
        {brightStars.map((star) => (
          <span
            key={star.id}
            className="bright-star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

    </div>
  )
}