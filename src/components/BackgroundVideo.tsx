/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";

interface BackgroundVideoProps {
  videoUrl?: string;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({ videoUrl }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  const fallbackVideoUrl = "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-lines-background-loop-41973-large.mp4";
  const primaryUrl = videoUrl || "https://cdn.dribbble.com/userupload/13784870/file/original-ab92376a036ce37d9aaf4da058f93485.mp4";
  const [currentSrc, setCurrentSrc] = useState(primaryUrl);

  useEffect(() => {
    // Attempt play when source changes without forced .load() interruptions
    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // Play was blocked or interrupted gracefully - no warning noise
          console.log("Ambient video autoplay state:", err.message || err);
        });
      }
    }
  }, [currentSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle interface representing data blocks
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
    }

    const particles: Particle[] = [];
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12, // Ultra slow movement
        vy: (Math.random() - 0.5) * 0.12,
        radius: Math.random() * 1.2 + 0.4,
        alpha: Math.random() * 0.25 + 0.05,
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Create a gorgeous base radial background mimicking high-end lens focus
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        50,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8
      );
      
      if (!videoError) {
        grad.addColorStop(0, "rgba(12, 12, 14, 0.05)"); // Extremely subtle dark tint at center so video is bright
        grad.addColorStop(0.6, "rgba(3, 3, 3, 0.25)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0.85)");
      } else {
        grad.addColorStop(0, "#0c0c0e"); // Zinc 950 ambient center
        grad.addColorStop(0.6, "#030303");
        grad.addColorStop(1, "#000000");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw faint glowing layout guide lines representing printed margins
      ctx.strokeStyle = "rgba(255, 255, 255, 0.01)";
      ctx.lineWidth = 0.5;
      
      // Vertical rules
      ctx.beginPath();
      ctx.moveTo(width * 0.15, 0);
      ctx.lineTo(width * 0.15, height);
      ctx.moveTo(width * 0.85, 0);
      ctx.lineTo(width * 0.85, height);
      ctx.stroke();

      // Update and draw particles representing reporting details
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce/warp boundaries gently
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();

        // Connect particles with ultra-soft lines to suggest structured compiling
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            const lineAlpha = (1 - dist / 180) * 0.035;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [videoError]);

  const handleVideoError = () => {
    if (currentSrc === primaryUrl) {
      console.warn("Primary background video failed to load, trying premium ambient video fallback.");
      setCurrentSrc(fallbackVideoUrl);
    } else {
      console.warn("Alternative video background failed to load. Activating pure slate canvas fallback.");
      setVideoError(true);
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black select-none z-0">
      {/* HTML5 Video element */}
      {!videoError && (
        <video
          ref={videoRef}
          src={currentSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-1000 opacity-90"
          onError={handleVideoError}
        />
      )}

      {/* Interactive canvas grid guidelines & node graph lines */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block z-10 pointer-events-none" />
      
      {/* 
        Artistic Frosted Theme Overlays:
        1. Base linear gradient overlay.
        2. Slight vignetting.
      */}
      <div 
        className="absolute inset-0 z-20 pointer-events-none" 
        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 60%, rgba(0,0,0,0.75) 100%)" }}
      />
      
      <div 
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.75)_100%)] z-21 pointer-events-none" 
      />
    </div>
  );
};
