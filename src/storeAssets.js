/**
 * Shared App Store, Google Play, Android mipmap/adaptive, and Store Graphics specifications.
 * Pure data + geometry helpers (no DOM / Svelte dependencies) so Web and CLI share one source of truth.
 */

export const IOS_APP_ICON_SIZES = Object.freeze([
  { filename: 'icon-20@2x.png', size: 40, idiom: 'iphone', pt: '20x20', scale: '2x' },
  { filename: 'icon-20@3x.png', size: 60, idiom: 'iphone', pt: '20x20', scale: '3x' },
  { filename: 'icon-29@2x.png', size: 58, idiom: 'iphone', pt: '29x29', scale: '2x' },
  { filename: 'icon-29@3x.png', size: 87, idiom: 'iphone', pt: '29x29', scale: '3x' },
  { filename: 'icon-40@2x.png', size: 80, idiom: 'iphone', pt: '40x40', scale: '2x' },
  { filename: 'icon-40@3x.png', size: 120, idiom: 'iphone', pt: '40x40', scale: '3x' },
  { filename: 'icon-60@2x.png', size: 120, idiom: 'iphone', pt: '60x60', scale: '2x' },
  { filename: 'icon-60@3x.png', size: 180, idiom: 'iphone', pt: '60x60', scale: '3x' },
  { filename: 'icon-20-ipad.png', size: 20, idiom: 'ipad', pt: '20x20', scale: '1x' },
  { filename: 'icon-20@2x-ipad.png', size: 40, idiom: 'ipad', pt: '20x20', scale: '2x' },
  { filename: 'icon-29-ipad.png', size: 29, idiom: 'ipad', pt: '29x29', scale: '1x' },
  { filename: 'icon-29@2x-ipad.png', size: 58, idiom: 'ipad', pt: '29x29', scale: '2x' },
  { filename: 'icon-40-ipad.png', size: 40, idiom: 'ipad', pt: '40x40', scale: '1x' },
  { filename: 'icon-40@2x-ipad.png', size: 80, idiom: 'ipad', pt: '40x40', scale: '2x' },
  { filename: 'icon-76.png', size: 76, idiom: 'ipad', pt: '76x76', scale: '1x' },
  { filename: 'icon-76@2x.png', size: 152, idiom: 'ipad', pt: '76x76', scale: '2x' },
  { filename: 'icon-83.5@2x.png', size: 167, idiom: 'ipad', pt: '83.5x83.5', scale: '2x' },
  { filename: 'icon-1024.png', size: 1024, idiom: 'ios-marketing', pt: '1024x1024', scale: '1x' },
]);

export const ANDROID_MIPMAP_SPECS = Object.freeze([
  { folder: 'mipmap-mdpi', density: 'mdpi', legacySize: 48, adaptiveSize: 108 },
  { folder: 'mipmap-hdpi', density: 'hdpi', legacySize: 72, adaptiveSize: 162 },
  { folder: 'mipmap-xhdpi', density: 'xhdpi', legacySize: 96, adaptiveSize: 216 },
  { folder: 'mipmap-xxhdpi', density: 'xxhdpi', legacySize: 144, adaptiveSize: 324 },
  { folder: 'mipmap-xxxhdpi', density: 'xxxhdpi', legacySize: 192, adaptiveSize: 432 },
]);

export const WEB_APP_ICON_SPECS = Object.freeze([
  { filename: 'favicon-16x16.png', size: 16 },
  { filename: 'favicon-32x32.png', size: 32 },
  { filename: 'apple-touch-icon.png', size: 180 },
  { filename: 'android-chrome-192x192.png', size: 192 },
  { filename: 'android-chrome-512x512.png', size: 512 },
]);

/**
 * Official Store Graphics & Screenshot Presets
 */
export const STORE_GRAPHIC_PRESETS = Object.freeze([
  {
    id: 'play-feature',
    platform: 'google-play',
    width: 1024,
    height: 500,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 15360,
    labelEn: 'Google Play Feature Graphic',
    labelZh: 'Google Play 置顶大图 (Feature Graphic)',
    hintEn: 'Required 1024×500 banner (JPEG or 24-bit PNG, no alpha)',
    hintZh: '必填 1024×500 商店置顶横幅（JPEG 或无透明 PNG）',
  },
  {
    id: 'play-phone-portrait',
    platform: 'google-play',
    width: 1080,
    height: 1920,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 8192,
    labelEn: 'Google Play Phone (9:16 Portrait)',
    labelZh: 'Google Play 手机竖屏截图 (9:16)',
    hintEn: 'Standard 1080×1920 FHD portrait phone screenshot',
    hintZh: '标准 1080×1920 竖屏手机宣传图',
  },
  {
    id: 'play-phone-landscape',
    platform: 'google-play',
    width: 1920,
    height: 1080,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 8192,
    labelEn: 'Google Play Phone / Game (16:9 Landscape)',
    labelZh: 'Google Play 横屏游戏截图 (16:9)',
    hintEn: 'Standard 1920×1080 16:9 landscape screenshot',
    hintZh: '标准 1920×1080 横屏游戏/应用截图',
  },
  {
    id: 'play-tablet-10',
    platform: 'google-play',
    width: 1920,
    height: 1200,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 8192,
    labelEn: 'Google Play 10" Tablet',
    labelZh: 'Google Play 10 英寸平板截图',
    hintEn: '1920×1200 (16:10) tablet listing screenshot',
    hintZh: '1920×1200（16:10）平板商店展示图',
  },
  {
    id: 'ios-iphone-69',
    platform: 'app-store',
    width: 1320,
    height: 2868,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 10240,
    labelEn: 'App Store iPhone 6.9" (16 Pro Max)',
    labelZh: 'App Store iPhone 6.9 英寸',
    hintEn: '1320×2868 official App Store Connect primary iPhone size',
    hintZh: '1320×2868 苹果商店最新 6.9" 主提交尺寸',
  },
  {
    id: 'ios-iphone-67',
    platform: 'app-store',
    width: 1290,
    height: 2796,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 10240,
    labelEn: 'App Store iPhone 6.7" (15 Pro Max)',
    labelZh: 'App Store iPhone 6.7 英寸',
    hintEn: '1290×2796 portrait iPhone screenshot',
    hintZh: '1290×2796 竖屏 iPhone 6.7" 截图',
  },
  {
    id: 'ios-iphone-65',
    platform: 'app-store',
    width: 1242,
    height: 2688,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 10240,
    labelEn: 'App Store iPhone 6.5"',
    labelZh: 'App Store iPhone 6.5 英寸',
    hintEn: '1242×2688 fallback iPhone display size',
    hintZh: '1242×2688 兼容 6.5" 显示屏截图',
  },
  {
    id: 'ios-ipad-13',
    platform: 'app-store',
    width: 2064,
    height: 2752,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 10240,
    labelEn: 'App Store iPad Pro 13"',
    labelZh: 'App Store iPad Pro 13 英寸',
    hintEn: '2064×2752 official 13" iPad display screenshot',
    hintZh: '2064×2752 苹果商店 13" iPad 截图',
  },
  {
    id: 'chrome-small-promo',
    platform: 'chrome-store',
    width: 440,
    height: 280,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 2048,
    labelEn: 'Chrome Web Store Small Promo Tile',
    labelZh: 'Chrome 商店小宣传图 (440×280)',
    hintEn: '440×280 required promotional tile (no alpha)',
    hintZh: '440×280 Chrome 扩展商店必填宣传图',
  },
  {
    id: 'chrome-marquee',
    platform: 'chrome-store',
    width: 1400,
    height: 560,
    defaultFormat: 'png',
    requireOpaque: true,
    maxSizeKb: 4096,
    labelEn: 'Chrome Web Store Marquee Banner',
    labelZh: 'Chrome 商店大横幅 (1400×560)',
    hintEn: '1400×560 featured marquee promo tile',
    hintZh: '1400×560 扩展商店精选大横幅',
  },
]);

/**
 * Build Xcode AppIcon.appiconset/Contents.json payload.
 * @param {{ includeLegacy?: boolean }} [options]
 */
export function buildXcodeContentsJson(options = {}) {
  const includeLegacy = options.includeLegacy !== false;
  if (!includeLegacy) {
    return {
      images: [
        {
          filename: 'icon-1024.png',
          idiom: 'universal',
          platform: 'ios',
          size: '1024x1024',
        },
      ],
      info: { author: 'cloudcreate.ai', version: 1 },
    };
  }
  return {
    images: IOS_APP_ICON_SIZES.map((item) => ({
      filename: item.filename,
      idiom: item.idiom,
      scale: item.scale,
      size: item.pt,
    })),
    info: { author: 'cloudcreate.ai', version: 1 },
  };
}

/**
 * Build Android Adaptive Icon XML files (res/mipmap-anydpi-v26/ic_launcher.xml & res/values/ic_launcher_background.xml).
 * @param {string} backgroundHex
 */
export function buildAndroidAdaptiveXml(backgroundHex = '#FFFFFF') {
  const safeHex = normalizeHexColor(backgroundHex, '#FFFFFF');
  return {
    icLauncherXml: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
`,
    icLauncherBackgroundXml: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">${safeHex}</color>
</resources>
`,
  };
}

/**
 * Normalize hex color string to #RRGGBB.
 * @param {string | undefined | null} color
 * @param {string} [fallback]
 */
export function normalizeHexColor(color, fallback = '#ffffff') {
  const raw = String(color || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(raw)) return raw.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(raw)) {
    const [, r, g, b] = raw;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return fallback;
}

/**
 * Compute source crop and destination draw rects for rendering an image into a target box
 * with fit mode ('cover' | 'contain') and optional percentage padding (0..40).
 * @param {number} srcW
 * @param {number} srcH
 * @param {number} targetW
 * @param {number} targetH
 * @param {{ fitMode?: 'cover' | 'contain', paddingPercent?: number }} [options]
 */
export function computeFramedDrawRect(srcW, srcH, targetW, targetH, options = {}) {
  const fitMode = options.fitMode === 'contain' ? 'contain' : 'cover';
  const padPct = Math.min(40, Math.max(0, Number(options.paddingPercent) || 0));
  const padX = (targetW * padPct) / 100;
  const padY = (targetH * padPct) / 100;
  const innerW = Math.max(1, targetW - padX * 2);
  const innerH = Math.max(1, targetH - padY * 2);

  if (fitMode === 'contain') {
    const scale = Math.min(innerW / srcW, innerH / srcH);
    const dw = srcW * scale;
    const dh = srcH * scale;
    return {
      sx: 0,
      sy: 0,
      sw: srcW,
      sh: srcH,
      dx: (targetW - dw) / 2,
      dy: (targetH - dh) / 2,
      dw,
      dh,
    };
  }

  // cover: center-crop source to inner box aspect ratio, then draw into inner box
  const targetRatio = innerW / innerH;
  const srcRatio = srcW / srcH;
  let sx = 0;
  let sy = 0;
  let sw = srcW;
  let sh = srcH;
  if (srcRatio > targetRatio) {
    sw = srcH * targetRatio;
    sx = (srcW - sw) / 2;
  } else if (srcRatio < targetRatio) {
    sh = srcW / targetRatio;
    sy = (srcH - sh) / 2;
  }
  return {
    sx,
    sy,
    sw,
    sh,
    dx: padX,
    dy: padY,
    dw: innerW,
    dh: innerH,
  };
}
