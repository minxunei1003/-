interface RenderCardOptions {
  title: string;
  body: string;
  badgeText: string;
  theme: 'beige' | 'green' | 'white';
  imageUrl: string;
  dateLabel: string;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    let currentLine = '';
    for (const char of Array.from(para)) {
      const testLine = currentLine + char;
      if (ctx.measureText(testLine).width > maxWidth && currentLine.length > 0) {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines;
}

function loadImageWithCors(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export async function downloadShareCardPng(options: RenderCardOptions): Promise<void> {
  const width = 900;
  const height = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bgColors = {
    beige: '#F6EDDE',
    green: '#C5ECCF',
    white: '#FFFFFF',
  };

  ctx.fillStyle = bgColors[options.theme];
  ctx.fillRect(0, 0, width, height);

  // Outer border frame
  ctx.strokeStyle = '#115237';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, width - 10, height - 10);

  // Header illustration area
  const headerHeight = 380;
  const loadedImg = await loadImageWithCors(options.imageUrl);
  if (loadedImg) {
    const imgRatio = loadedImg.width / loadedImg.height;
    const targetRatio = width / headerHeight;
    let drawW = width;
    let drawH = headerHeight;
    let offsetX = 0;
    let offsetY = 0;
    if (imgRatio > targetRatio) {
      drawW = headerHeight * imgRatio;
      offsetX = (width - drawW) / 2;
    } else {
      drawH = width / imgRatio;
      offsetY = (headerHeight - drawH) / 2;
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(10, 10, width - 20, headerHeight - 10);
    ctx.clip();
    ctx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);
    ctx.restore();
  } else {
    const grad = ctx.createLinearGradient(0, 0, width, headerHeight);
    grad.addColorStop(0, '#2E6B4E');
    grad.addColorStop(1, '#115237');
    ctx.fillStyle = grad;
    ctx.fillRect(10, 10, width - 20, headerHeight - 10);
  }

  // Verified badge pill inside header
  ctx.fillStyle = '#92F7BC';
  ctx.beginPath();
  ctx.roundRect(44, 42, 340, 56, 28);
  ctx.fill();
  ctx.fillStyle = '#002111';
  ctx.font = '600 26px "Noto Sans TC", sans-serif';
  ctx.fillText(`✓ ${options.badgeText}`, 70, 79);

  // Content area
  const padX = 56;
  const maxTextWidth = width - padX * 2;
  let cursorY = headerHeight + 86;

  // Title
  ctx.fillStyle = '#115237';
  ctx.font = '700 48px "Noto Serif TC", "Noto Sans TC", serif';
  const titleLines = wrapTextLines(ctx, options.title, maxTextWidth);
  for (const line of titleLines.slice(0, 2)) {
    ctx.fillText(line, padX, cursorY);
    cursorY += 64;
  }

  cursorY += 20;

  // Body
  ctx.fillStyle = '#1F1B12';
  ctx.font = '400 34px "Noto Sans TC", sans-serif';
  const bodyLines = wrapTextLines(ctx, options.body, maxTextWidth);
  for (const line of bodyLines.slice(0, 6)) {
    ctx.fillText(line, padX, cursorY);
    cursorY += 52;
  }

  // Footer divider
  const footerY = height - 96;
  ctx.strokeStyle = '#BFC9C1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, footerY - 38);
  ctx.lineTo(width - padX, footerY - 38);
  ctx.stroke();

  ctx.fillStyle = '#404943';
  ctx.font = '500 24px "Noto Sans TC", sans-serif';
  ctx.fillText('康健查核 AI 實證圖卡', padX, footerY);

  ctx.fillStyle = '#115237';
  ctx.font = '600 24px "Noto Sans TC", sans-serif';
  const dateWidth = ctx.measureText(options.dateLabel).width;
  ctx.fillText(options.dateLabel, width - padX - dateWidth, footerY);

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `康健查核_善意圖卡_${options.dateLabel.replace(/\./g, '')}.png`;
  link.href = dataUrl;
  link.click();
}
