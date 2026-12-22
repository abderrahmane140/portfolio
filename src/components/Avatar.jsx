import { useEffect, useRef } from "react";

export default function Avatar() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const image = new Image();
    image.onload = () => {
      // Sample one pixel per glyph, then draw at twice the display resolution.
      const cols = 60;
      const rows = 42;
      ctx.drawImage(image, 0, 0, cols, rows);
      const pixels = ctx.getImageData(0, 0, cols, rows).data;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = "18px monospace";
      ctx.fillStyle = "#d8b4fe";
      const shades = ".:-=+*#%@";
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // Trace the hair, ears, neck and shoulders of m.png.
          const dx = Math.abs(x - 29.5);
          const head = ((y - 14) / 14) ** 2 + (dx / 16.5) ** 2 <= 1;
          const face = y >= 17 && y <= 32 && dx < 17 - Math.max(0, y - 22) * .65;
          const shoulders = y >= 29 && dx < 11 + Math.max(0, y - 33) * 4;
          if (!head && !face && !shoulders) continue;

          const i = (y * cols + x) * 4;
          const light = (pixels[i] * .3 + pixels[i + 1] * .6 + pixels[i + 2] * .1) / 255;
          ctx.globalAlpha = .43 + light * .57;
          ctx.fillText(shades[Math.floor(light * shades.length)], x * 12, y * 19 + 15);
        }
      }
    };
    image.src = "/m.png";
    return () => { image.onload = null; };
  }, []);

  return <canvas ref={ref} width="720" height="798" role="img" aria-label="ASCII portrait of Bsar Abderrahmane" />;
}
