import { BuilderCardData, ThemePreset } from '../types';
import { THEMES } from '../constants/templates';
import { calculateBuilderRank } from './rankCalculator';

/**
 * Renders the Builder ID Card or PFP Frame to a high-DPI HTML5 Canvas
 * and returns a PNG Data URL or Blob.
 */
export async function renderCardToCanvas(
  data: BuilderCardData,
  themeOverride?: ThemePreset
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch (e) {
      // Ignore font readiness errors
    }
  }

  const theme = themeOverride || THEMES.find((t) => t.id === data.themeId) || THEMES[0];
  const isPfp = data.format === 'pfp';

  // Output Dimensions
  const canvasWidth = 1600;
  const canvasHeight = isPfp ? 1600 : 2000;

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context not available');
  }

  // 1. Draw Solid Dark Background
  ctx.fillStyle = theme.cardBg;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Draw Technical Grid Pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 2;
  const gridSize = 40;
  for (let x = 0; x < canvasWidth; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvasHeight);
    ctx.stroke();
  }
  for (let y = 0; y < canvasHeight; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvasWidth, y);
    ctx.stroke();
  }

  // Draw Abstract Goa Contour Curve in Background (Subtle)
  ctx.strokeStyle = theme.accentColor;
  ctx.globalAlpha = 0.08;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, canvasHeight * 0.4);
  ctx.bezierCurveTo(canvasWidth * 0.3, canvasHeight * 0.3, canvasWidth * 0.7, canvasHeight * 0.5, canvasWidth, canvasHeight * 0.35);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, canvasHeight * 0.45);
  ctx.bezierCurveTo(canvasWidth * 0.4, canvasHeight * 0.35, canvasWidth * 0.6, canvasHeight * 0.55, canvasWidth, canvasHeight * 0.4);
  ctx.stroke();
  ctx.globalAlpha = 1.0;

  // Outer Technical Frame Border
  ctx.strokeStyle = theme.cardBorder;
  ctx.lineWidth = 16;
  ctx.strokeRect(30, 30, canvasWidth - 60, canvasHeight - 60);

  // Corner Registration Marks & Brackets (Requirement 8A)
  drawRegistrationCrosshairs(ctx, 30, 30, canvasWidth - 60, canvasHeight - 60, theme.cardBorder);
  drawTechnicalCornerBrackets(ctx, 30, 30, canvasWidth - 60, canvasHeight - 60, theme.cardBorder);

  // 2. Header Bar
  const headerHeight = 170;
  ctx.fillStyle = theme.headerBg;
  ctx.fillRect(38, 38, canvasWidth - 76, headerHeight);

  // Header Bottom Border Line
  ctx.strokeStyle = theme.cardBorder;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(38, 38 + headerHeight);
  ctx.lineTo(canvasWidth - 38, 38 + headerHeight);
  ctx.stroke();

  // Header Title
  ctx.fillStyle = theme.accentColor;
  ctx.font = '700 58px "Space Grotesk", sans-serif';
  ctx.fillText('HH GOA 2026', 70, 108);

  ctx.fillStyle = theme.subtextColor;
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('HACKER HOUSE / GOA / INDIA • BUILDER ACCESS PASS', 70, 148);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('COORD: 15.2993° N  74.1240° E', 70, 182);

  // Status Badge on Top Right
  const badgeText = data.badgeLabel || 'VERIFIED BUILDER';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  const badgeWidth = ctx.measureText(badgeText).width + 40;
  const badgeX = canvasWidth - 70 - badgeWidth;
  const badgeY = 80;

  ctx.fillStyle = theme.badgeBg;
  roundRect(ctx, badgeX, badgeY, badgeWidth, 48, 8, true, false);

  ctx.fillStyle = theme.badgeText;
  ctx.fillText(badgeText, badgeX + 20, badgeY + 32);

  if (isPfp) {
    // ==========================================
    // PFP FRAME MODE (1600 x 1600)
    // ==========================================
    const photoSize = 1100;
    const photoX = (canvasWidth - photoSize) / 2;
    const photoY = 240;

    // Outer Circle / Frame for Photo
    ctx.save();
    ctx.beginPath();
    ctx.arc(canvasWidth / 2, photoY + photoSize / 2, photoSize / 2, 0, Math.PI * 2);
    ctx.clip();

    // Background behind photo
    ctx.fillStyle = '#111318';
    ctx.fill();

    // Draw User Image
    if (data.imageSrc) {
      await drawUserImage(ctx, data.imageSrc, photoX, photoY, photoSize, photoSize, data.crop);
    } else {
      drawPlaceholderAvatar(ctx, photoX, photoY, photoSize, photoSize, data.name, theme);
    }
    ctx.restore();

    // Photo Ring Border
    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(canvasWidth / 2, photoY + photoSize / 2, photoSize / 2 + 8, 0, Math.PI * 2);
    ctx.stroke();

    // Bottom PFP Banner
    const bannerY = canvasHeight - 200;
    ctx.fillStyle = theme.headerBg;
    ctx.fillRect(38, bannerY, canvasWidth - 76, 162);

    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 4;
    ctx.strokeRect(38, bannerY, canvasWidth - 76, 162);

    // User Name
    ctx.fillStyle = theme.textColor;
    ctx.font = '700 48px "Space Grotesk", sans-serif';
    const displayTitleName = (data.name || 'BUILDER PASS').toUpperCase();
    ctx.fillText(truncateText(ctx, displayTitleName, canvasWidth - 200), 70, bannerY + 65);

    // Role + Rank + Hashtag
    const rankPfp = calculateBuilderRank(data.stack);
    ctx.fillStyle = theme.accentColor;
    ctx.font = '600 28px "JetBrains Mono", monospace';
    const subText = `${data.stack || 'BUILDER'} • ${rankPfp.shortBadge}`;
    ctx.fillText(truncateText(ctx, subText, canvasWidth - 200), 70, bannerY + 115);

  } else {
    // ==========================================
    // BUILDER ID CARD MODE (1600 x 2000)
    // ==========================================

    // Photo Box Container
    const photoBoxWidth = 1460;
    const photoBoxHeight = 960;
    const photoX = (canvasWidth - photoBoxWidth) / 2;
    const photoY = 230;

    // Photo Box Base
    ctx.fillStyle = '#0f1117';
    ctx.fillRect(photoX, photoY, photoBoxWidth, photoBoxHeight);

    // Draw User Image inside Photo Frame
    ctx.save();
    ctx.beginPath();
    ctx.rect(photoX, photoY, photoBoxWidth, photoBoxHeight);
    ctx.clip();

    if (data.imageSrc) {
      await drawUserImage(ctx, data.imageSrc, photoX, photoY, photoBoxWidth, photoBoxHeight, data.crop);
    } else {
      drawPlaceholderAvatar(ctx, photoX, photoY, photoBoxWidth, photoBoxHeight, data.name, theme);
    }
    ctx.restore();

    // Photo Inner Border & Technical Brackets
    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 6;
    ctx.strokeRect(photoX, photoY, photoBoxWidth, photoBoxHeight);

    drawTechnicalCornerBrackets(ctx, photoX, photoY, photoBoxWidth, photoBoxHeight, theme.accentSecondary);

    // Registration Marks on Photo Frame Corners
    drawRegistrationCrosshairs(ctx, photoX, photoY, photoBoxWidth, photoBoxHeight, theme.accentColor);

    // Micro Metadata Overlay on Photo Box (Requirement 8B, 8C, 8D)
    // Deterministic Builder Number from Serial
    const builderNumber = getDeterministicBuilderNum(data.serialNumber || data.name);
    
    // Top Photo Bar Metadata
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(photoX + 16, photoY + 16, 320, 36);
    ctx.fillStyle = theme.accentColor;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(`BUILDER_${builderNumber}`, photoX + 28, photoY + 40);

    // Top Right Photo Status
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(photoX + photoBoxWidth - 260, photoY + 16, 244, 36);
    ctx.fillStyle = '#10b981';
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('STATUS / SHIPPING', photoX + photoBoxWidth - 248, photoY + 40);

    // Bottom Photo Watermark Bar
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(photoX + 20, photoY + photoBoxHeight - 56, 420, 42);
    ctx.fillStyle = theme.accentColor;
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(`SERIAL: ${data.serialNumber || 'HHG-2026-8942'}`, photoX + 32, photoY + photoBoxHeight - 28);

    // ------------------------------------------
    // BUILDER DETAILS SECTION
    // ------------------------------------------
    const detailsY = photoY + photoBoxHeight + 35;

    // Calculate Deterministic Builder Rank
    const rank = calculateBuilderRank(data.stack);

    // Micro Typography Tag Line
    ctx.fillStyle = theme.subtextColor;
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText('01 // BUILDER IDENTITY • BUILD / SHIP / BREAK / REPEAT', 70, detailsY + 20);

    // Render Builder Rank Badge on Right
    ctx.fillStyle = rank.bgColor;
    roundRect(ctx, canvasWidth - 430, detailsY - 8, 360, 44, 8, true, false);

    ctx.strokeStyle = rank.borderColor;
    ctx.lineWidth = 2;
    roundRect(ctx, canvasWidth - 430, detailsY - 8, 360, 44, 8, false, true);

    ctx.fillStyle = rank.color;
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(`RANK: ${rank.shortBadge}`, canvasWidth - 410, detailsY + 20);

    // Name (Large Bold Display Typography)
    ctx.fillStyle = theme.textColor;
    ctx.font = '700 68px "Space Grotesk", sans-serif';
    const nameText = (data.name || 'ANONYMOUS BUILDER').toUpperCase();
    ctx.fillText(truncateText(ctx, nameText, 1440), 70, detailsY + 82);

    // Stack / Role
    ctx.fillStyle = theme.accentColor;
    ctx.font = '600 32px "JetBrains Mono", monospace';
    const stackText = (data.stack || 'FULL STACK BUILDER').toUpperCase();
    ctx.fillText(truncateText(ctx, stackText, 1440), 70, detailsY + 130);

    // Builder Title Callout Box
    const titleBoxY = detailsY + 160;
    const titleBoxHeight = 110;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    roundRect(ctx, 70, titleBoxY, 1460, titleBoxHeight, 12, true, false);

    ctx.strokeStyle = theme.cardBorder;
    ctx.lineWidth = 3;
    roundRect(ctx, 70, titleBoxY, 1460, titleBoxHeight, 12, false, true);

    ctx.fillStyle = theme.subtextColor;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText('02 // GENERATED BUILDER TITLE', 100, titleBoxY + 35);

    ctx.fillStyle = theme.textColor;
    ctx.font = '700 38px "Space Grotesk", sans-serif';
    const titleVal = `“${(data.builderTitle || 'THE DEBUGGING ARCHITECT').toUpperCase()}”`;
    ctx.fillText(truncateText(ctx, titleVal, 1400), 100, titleBoxY + 82);

    // Builder Vibe / Motto (If present)
    if (data.builderVibe) {
      ctx.fillStyle = theme.accentSecondary;
      ctx.font = 'italic 500 24px "Space Grotesk", sans-serif';
      ctx.fillText(`⚡ "${data.builderVibe}"`, 70, detailsY + 310);
    }

    // Barcode & QR Graphic + Event Info Footer
    const footerBoxY = canvasHeight - 200;

    // Draw Simulated Procedural Barcode
    drawProceduralBarcode(ctx, 70, footerBoxY, 480, 68, theme.textColor);

    // Draw Simulated Procedural QR Code
    drawProceduralQRCode(ctx, canvasWidth - 210, footerBoxY - 20, 140, theme.accentColor, theme.cardBg);

    // Event Date & Location Info
    ctx.fillStyle = theme.textColor;
    ctx.font = '700 28px "Space Grotesk", sans-serif';
    ctx.fillText('OCTOBER 28–31, 2026', 580, footerBoxY + 28);

    ctx.fillStyle = theme.subtextColor;
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillText('GOA, INDIA • HACKER HOUSE GOA', 580, footerBoxY + 62);

    // Hashtag Badge
    ctx.fillStyle = theme.badgeBg;
    roundRect(ctx, 580, footerBoxY + 76, 240, 44, 8, true, false);

    ctx.fillStyle = theme.badgeText;
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('#FrameInGoa', 600, footerBoxY + 106);
  }

  return canvas;
}

/**
 * Generates a 3-digit padded builder number e.g. "042" deterministically from string
 */
function getDeterministicBuilderNum(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  const num = (Math.abs(hash) % 900) + 100;
  return String(num);
}

/**
 * Loads image from URL/DataURL and draws it with user crop parameters
 */
function drawUserImage(
  ctx: CanvasRenderingContext2D,
  src: string,
  targetX: number,
  targetY: number,
  targetW: number,
  targetH: number,
  crop: { zoom: number; panX: number; panY: number; rotate: number }
): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    if (src.startsWith('http://') || src.startsWith('https://')) {
      img.crossOrigin = 'anonymous';
    }

    img.onload = () => {
      try {
        ctx.save();

        // Translate to center of target container
        const centerX = targetX + targetW / 2;
        const centerY = targetY + targetH / 2;

        ctx.translate(centerX, centerY);

        // Apply Rotation
        if (crop.rotate) {
          ctx.rotate((crop.rotate * Math.PI) / 180);
        }

        // Calculate base object-cover dimensions
        const imgWidth = img.width || 1;
        const imgHeight = img.height || 1;
        const imgRatio = imgWidth / imgHeight;
        const targetRatio = targetW / targetH;

        let drawW = targetW;
        let drawH = targetH;

        if (imgRatio > targetRatio) {
          drawW = targetH * imgRatio;
          drawH = targetH;
        } else {
          drawW = targetW;
          drawH = targetW / imgRatio;
        }

        // Apply Zoom
        const zoom = crop.zoom || 1;
        drawW *= zoom;
        drawH *= zoom;

        // Apply Pan X/Y offsets
        const offsetX = ((crop.panX || 0) / 100) * (targetW / 2);
        const offsetY = ((crop.panY || 0) / 100) * (targetH / 2);

        // Draw centered
        ctx.drawImage(img, -drawW / 2 + offsetX, -drawH / 2 + offsetY, drawW, drawH);

        ctx.restore();
      } catch (err) {
        console.warn('Canvas drawImage failed:', err);
      }
      resolve();
    };

    img.onerror = () => {
      // Draw fallback error pattern
      ctx.fillStyle = '#27272a';
      ctx.fillRect(targetX, targetY, targetW, targetH);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 28px "JetBrains Mono", monospace';
      ctx.fillText('IMAGE LOAD ERROR', targetX + 40, targetY + targetH / 2);
      resolve();
    };

    img.src = src;
  });
}

function drawPlaceholderAvatar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  name: string,
  theme: ThemePreset
) {
  ctx.fillStyle = '#181b22';
  ctx.fillRect(x, y, w, h);

  // Initials
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .substring(0, 2)
        .toUpperCase()
    : 'HH';

  ctx.fillStyle = theme.accentColor;
  ctx.font = `bold ${Math.floor(h / 3)}px "Space Grotesk", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(initials, x + w / 2, y + h / 2);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawRegistrationCrosshairs(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  const len = 16;

  const points = [
    [x, y],
    [x + w, y],
    [x, y + h],
    [x + w, y + h],
  ];

  points.forEach(([px, py]) => {
    ctx.beginPath();
    ctx.moveTo(px - len, py);
    ctx.lineTo(px + len, py);
    ctx.moveTo(px, py - len);
    ctx.lineTo(px, py + len);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function drawTechnicalCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  const size = 30;
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;

  // Top Left
  ctx.beginPath();
  ctx.moveTo(x - 4, y + size);
  ctx.lineTo(x - 4, y - 4);
  ctx.lineTo(x + size, y - 4);
  ctx.stroke();

  // Top Right
  ctx.beginPath();
  ctx.moveTo(x + w - size, y - 4);
  ctx.lineTo(x + w + 4, y - 4);
  ctx.lineTo(x + w + 4, y + size);
  ctx.stroke();

  // Bottom Left
  ctx.beginPath();
  ctx.moveTo(x - 4, y + h - size);
  ctx.lineTo(x - 4, y + h + 4);
  ctx.lineTo(x + size, y + h + 4);
  ctx.stroke();

  // Bottom Right
  ctx.beginPath();
  ctx.moveTo(x + w - size, y + h + 4);
  ctx.lineTo(x + w + 4, y + h + 4);
  ctx.lineTo(x + w + 4, y + h - size);
  ctx.stroke();
}

function drawProceduralBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  let currentX = x;

  const pattern = [3, 1, 4, 1, 2, 5, 2, 1, 3, 2, 4, 1, 2, 1, 3, 4, 2, 1, 5, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2];
  let idx = 0;

  while (currentX < x + w - 10) {
    const barWidth = pattern[idx % pattern.length];
    ctx.fillRect(currentX, y, barWidth * 3, h);
    currentX += barWidth * 3 + (idx % 2 === 0 ? 3 : 6);
    idx++;
  }
}

function drawProceduralQRCode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  fgColor: string,
  bgColor: string
) {
  ctx.fillStyle = bgColor;
  ctx.fillRect(x, y, size, size);

  ctx.strokeStyle = fgColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, size, size);

  const modules = 12;
  const modSize = size / modules;
  ctx.fillStyle = fgColor;

  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      const isTopLeft = r < 4 && c < 4;
      const isTopRight = r < 4 && c >= modules - 4;
      const isBottomLeft = r >= modules - 4 && c < 4;

      if (isTopLeft || isTopRight || isBottomLeft) {
        if ((r === 0 || r === 3 || c === 0 || c === 3 || (r === 1 && c === 1) || (r === 1 && c === 2) || (r === 2 && c === 1) || (r === 2 && c === 2)) &&
            !(isTopRight && (c === modules - 1 || c === modules - 4)) &&
            !(isBottomLeft && (r === modules - 1 || r === modules - 4))) {
          ctx.fillRect(x + c * modSize, y + r * modSize, modSize, modSize);
        }
      } else if ((r + c * 3) % 2 === 0 || (r * c) % 5 === 0) {
        ctx.fillRect(x + c * modSize + 1, y + r * modSize + 1, modSize - 2, modSize - 2);
      }
    }
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  fill: boolean,
  stroke: boolean
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();

  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }

  let truncated = text;
  while (truncated.length > 0 && ctx.measureText(truncated + '...').width > maxWidth) {
    truncated = truncated.slice(0, -1);
  }
  return truncated + '...';
}
