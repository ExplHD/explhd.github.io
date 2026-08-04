import { useEffect, useRef } from "react";

function CanvasBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let stars = [];

    // 1. Logika Inisialisasi Bintang
    const initStars = () => {
      stars = [];
      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.5,
          opacity: Math.random(),
          fadeSpeed: Math.random() * 0.02 + 0.01,
          state: Math.random() > 0.5 ? "fadeIn" : "fadeOut",
        });
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // 2. Variabel penampung warna bintang agar nilainya dinamis
    let starColor = document.documentElement.classList.contains("dark") ? "white" : "black";

    // 3. SIHIRNYA DI SINI: Pantau perubahan class dark mode di root HTML secara langsung
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains("dark");
      starColor = isDark ? "white" : "black";
    });
    
    // Mulai pantau elemen <html> khusus untuk perubahan atribut 'class'
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // 4. Logika Menggambar
    const drawStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = starColor; // Gunakan variabel dinamis yang diperbarui oleh observer

      stars.forEach((s) => {
        if (s.state === "fadeIn") {
          s.opacity += s.fadeSpeed;
          if (s.opacity >= 1) s.state = "fadeOut";
        } else {
          s.opacity -= s.fadeSpeed;
          if (s.opacity <= 0) {
            s.x = Math.random() * canvas.width;
            s.y = Math.random() * canvas.height;
            s.opacity = 0;
            s.state = "fadeIn";
          }
        }

        ctx.globalAlpha = Math.max(s.opacity, 0);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    // 5. Loop Animasi Utama
    const animate = () => {
      drawStars();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 6. Cleanup (Bersihkan semua listener dan observer saat ganti komponen)
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect(); // Matikan pemantau dark mode
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none block dark:bg-linear-to-br dark:from-slate-950 dark:to-slate-800 bg-linear-to-br from-slate-50 to-slate-300 transition-colors duration-500"
    />
  );
}

export default CanvasBackground;