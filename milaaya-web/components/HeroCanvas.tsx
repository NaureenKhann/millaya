'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroCanvas.module.css';

const TOTAL_FRAMES = 203;

function getFramePath(index: number) {
  const num = String(index).padStart(3, '0');
  return `/images/ezgif-frame-${num}.jpg`;
}

// Individual letters for the animated brand reveal
const BRAND_LETTERS = ['M', 'I', 'L', 'A', 'A', 'Y', 'A'];

export default function HeroCanvas() {
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const containerRef   = useRef<HTMLDivElement>(null);
  const imagesRef      = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const animFrameRef   = useRef<number | null>(null);

  const [loadProgress, setLoadProgress]   = useState(0);
  const [loaded, setLoaded]               = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Preload all frames
  useEffect(() => {
    let loadedCount = 0;
    imagesRef.current = new Array(TOTAL_FRAMES);

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
          // Give the progress bar a beat to hit 100%, then reveal
          setTimeout(() => setLoaderVisible(false), 900);
          drawFrame(0);
        }
      };
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setLoaded(true);
          setTimeout(() => setLoaderVisible(false), 900);
        }
      };
      imagesRef.current[i - 1] = img;
    }
  }, []);

  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const sw = img.naturalWidth  * scale;
    const sh = img.naturalHeight * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }

  // Scroll → frame mapping
  useEffect(() => {
    if (!loaded) return;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const scrollHeight = container.offsetHeight - window.innerHeight;
      const scrolled     = Math.max(0, -container.getBoundingClientRect().top);
      const progress     = Math.min(1, scrolled / scrollHeight);
      setScrollProgress(progress);

      const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * (TOTAL_FRAMES - 1)));
      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, [loaded]);

  // Resize canvas
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [loaded]);

  // Scroll text phases
  const phase =
    scrollProgress < 0.15 ? { label: 'THE ART OF',  sublabel: 'EMBROIDERY'  } :
    scrollProgress < 0.40 ? { label: 'WOVEN WITH',  sublabel: 'PRECISION'   } :
    scrollProgress < 0.65 ? { label: 'CRAFTED FOR', sublabel: 'ETERNITY'    } :
    scrollProgress < 0.85 ? { label: 'BORN FROM',   sublabel: 'TRADITION'   } :
                            { label: 'DISCOVER',     sublabel: 'MILAAYA'     };

  return (
    <div ref={containerRef} className={styles.container}>

      {/* ── AWARD-WINNING LOADER ───────────────────────────── */}
      {loaderVisible && (
        <div className={`${styles.loader} ${loaded ? styles.loaderExit : ''}`}>

          {/* Full-bleed background radial glow */}
          <div className={styles.loaderBg} />

          {/* Top ornamental line */}
          <div className={styles.loaderTopLine}>
            <span className={styles.loaderTopDash} />
            <span className={styles.loaderTopText}>EST. — LUXURY ATELIER</span>
            <span className={styles.loaderTopDash} />
          </div>

          {/* Main brand name — letters animate in one by one */}
          <div className={styles.loaderBrandWrap}>
            <div className={styles.loaderLetters}>
              {BRAND_LETTERS.map((letter, i) => (
                <span
                  key={i}
                  className={styles.loaderLetter}
                  style={{ animationDelay: `${i * 0.09}s` }}
                >
                  {letter}
                </span>
              ))}
            </div>
            <p className={styles.loaderTagline}>
              EXOTIC HAND EMBROIDERIES &amp; BEADING
            </p>
          </div>

          {/* Central ornament — SVG embroidery-inspired mandala */}
          <div className={styles.loaderOrnamentWrap}>
            <svg className={styles.loaderOrnament} viewBox="0 0 200 200" fill="none">
              {/* Rotating outer ring */}
              <circle className={styles.outerRing}  cx="100" cy="100" r="88" />
              {/* Static inner ring */}
              <circle className={styles.innerRing}  cx="100" cy="100" r="70" />
              {/* Dot ring */}
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i / 16) * Math.PI * 2;
                const x = 100 + 79 * Math.cos(angle);
                const y = 100 + 79 * Math.sin(angle);
                return <circle key={i} cx={x} cy={y} r="2" fill="#C9A063" opacity="0.6" />;
              })}
              {/* Cross lines */}
              <line x1="100" y1="12"  x2="100" y2="52"  className={styles.crossLine} />
              <line x1="100" y1="148" x2="100" y2="188" className={styles.crossLine} />
              <line x1="12"  y1="100" x2="52"  y2="100" className={styles.crossLine} />
              <line x1="148" y1="100" x2="188" y2="100" className={styles.crossLine} />
              {/* Diagonal lines */}
              <line x1="38"  y1="38"  x2="62"  y2="62"  className={styles.crossLine} />
              <line x1="138" y1="138" x2="162" y2="162" className={styles.crossLine} />
              <line x1="162" y1="38"  x2="138" y2="62"  className={styles.crossLine} />
              <line x1="38"  y1="162" x2="62"  y2="138" className={styles.crossLine} />
              {/* Center diamond */}
              <polygon
                points="100,82 118,100 100,118 82,100"
                className={styles.centerDiamond}
              />
              {/* Center dot */}
              <circle cx="100" cy="100" r="5" fill="#E3C18A" />
            </svg>
          </div>

          {/* Progress section */}
          <div className={styles.loaderProgressWrap}>
            <div className={styles.loaderProgressTrack}>
              <div
                className={styles.loaderProgressFill}
                style={{ width: `${loadProgress}%` }}
              />
              {/* Glowing head */}
              <div
                className={styles.loaderProgressHead}
                style={{ left: `${loadProgress}%` }}
              />
            </div>
            <div className={styles.loaderProgressLabels}>
              <span className={styles.loaderProgressText}>LOADING COLLECTION</span>
              <span className={styles.loaderProgressNum}>{loadProgress}%</span>
            </div>
          </div>

          {/* Bottom ornamental line */}
          <div className={styles.loaderBottomLine}>
            <span className={styles.loaderTopDash} />
            <span className={styles.loaderBottomDots}>
              {[0,1,2,3,4].map(i => (
                <span
                  key={i}
                  className={styles.loaderBottomDot}
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
            <span className={styles.loaderTopDash} />
          </div>

          {/* Curtain panels — slide up on exit */}
          <div className={styles.curtainLeft}  />
          <div className={styles.curtainRight} />
        </div>
      )}

      {/* ── STICKY CANVAS HERO ─────────────────────────────── */}
      <div className={styles.sticky}>
        <canvas ref={canvasRef} className={styles.canvas} />
        <div className={styles.overlay} />

        <div className={styles.topBar}>
          <div className={styles.topBarDivider} />
          <span className={styles.topBarText}>HAND EMBROIDERED · SINCE FOREVER</span>
          <div className={styles.topBarDivider} />
        </div>

        <div className={styles.centerText} style={{ opacity: loaded ? 1 : 0 }}>
          <div className={styles.preTitle}>
            <span className={styles.preTitleLine} />
            <span className={styles.preTitleLabel}>LUXURY EMBROIDERY ATELIER</span>
            <span className={styles.preTitleLine} />
          </div>

          <h1 className={styles.mainTitle}>
            <span className={styles.titleLine}  key={`l-${phase.label}`}>{phase.label}</span>
            <span className={styles.titleGold}  key={`s-${phase.sublabel}`}>{phase.sublabel}</span>
          </h1>

          <p className={styles.tagline}>
            Exotic collections · Superior craftsmanship · Timeless designs
          </p>
        </div>

        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${scrollProgress * 100}%` }} />
        </div>

        {scrollProgress < 0.05 && (
          <div className={styles.scrollHint}>
            <div className={styles.scrollMouse}>
              <div className={styles.scrollDot} />
            </div>
            <span className={styles.scrollText}>SCROLL TO EXPLORE</span>
          </div>
        )}

        <div className={styles.frameCounter}>
          <span className={styles.frameNum}>{String(currentFrameRef.current + 1).padStart(3, '0')}</span>
          <span className={styles.frameSep}>/</span>
          <span className={styles.frameTotal}>{String(TOTAL_FRAMES).padStart(3, '0')}</span>
        </div>
      </div>
    </div>
  );
}
