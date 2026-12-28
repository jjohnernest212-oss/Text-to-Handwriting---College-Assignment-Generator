/**
 * Dynamic Font Loader for custom uploaded handwriting font files (.ttf, .otf, .woff, .woff2)
 * Injects @font-face rules into document.head and document.fonts for full CSS & html2canvas support.
 */

const ALLOWED_FONT_EXTENSIONS = new Set(['ttf', 'otf', 'woff', 'woff2']);
const MAX_FONT_BYTES = 5 * 1024 * 1024; // 5 MB safety limit

export async function loadCustomFontFile(file: File): Promise<{ fontId: string; fontFamily: string; fontName: string }> {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (!ALLOWED_FONT_EXTENSIONS.has(ext)) {
    throw new Error('Please upload a valid .ttf, .otf, .woff, or .woff2 font file.');
  }

  if (file.size === 0 || file.size > MAX_FONT_BYTES) {
    throw new Error('Font file must be smaller than 5 MB.');
  }

  const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[^\w\s-]/g, '').trim().slice(0, 48);
  const rawName = baseName || 'Custom Handwriting';
  const stamp = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  const cleanId = `custom-font-${stamp}`;
  const fontNameSafe = `CustomFont_${stamp}`;

  try {
    const arrayBuffer = await file.arrayBuffer();

    let format = 'truetype';
    let mime = 'font/ttf';
    if (ext === 'woff2') {
      format = 'woff2';
      mime = 'font/woff2';
    } else if (ext === 'woff') {
      format = 'woff';
      mime = 'font/woff';
    } else if (ext === 'otf') {
      format = 'opentype';
      mime = 'font/otf';
    }

    // Convert arrayBuffer to base64 in chunks to avoid call-stack issues on larger fonts
    const bytes = new Uint8Array(arrayBuffer);
    const chunkSize = 0x8000;
    const chunks: string[] = [];
    for (let i = 0; i < bytes.byteLength; i += chunkSize) {
      chunks.push(String.fromCharCode(...bytes.subarray(i, i + chunkSize)));
    }
    const base64 = btoa(chunks.join(''));
    const dataUri = `data:${mime};base64,${base64}`;

    // Inject @font-face into document.head using safe generated identifiers only
    const styleEl = document.createElement('style');
    styleEl.id = `style-${cleanId}`;
    styleEl.textContent = `
      @font-face {
        font-family: '${fontNameSafe}';
        src: url('${dataUri}') format('${format}');
        font-weight: normal;
        font-style: normal;
        font-display: swap;
      }
    `;
    document.head.appendChild(styleEl);

    if (typeof FontFace !== 'undefined') {
      try {
        const fontFace = new FontFace(fontNameSafe, arrayBuffer);
        const loadedFace = await fontFace.load();
        document.fonts.add(loadedFace);
        await document.fonts.ready;
      } catch (fontFaceErr) {
        console.warn('FontFace API failed, falling back to injected @font-face rule:', fontFaceErr);
      }
    }

    return {
      fontId: cleanId,
      fontFamily: `"${fontNameSafe}", cursive`,
      fontName: `Custom: ${rawName}`,
    };
  } catch (err) {
    console.error('Failed to parse and load custom font file:', err);
    throw new Error(`Could not load font file "${rawName}". Please ensure it is a valid .ttf, .otf, .woff, or .woff2 file.`);
  }
}
