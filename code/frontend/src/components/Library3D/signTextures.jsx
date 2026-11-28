import * as THREE from 'three';

const textureCache = new Map();

/**
 * Creates or retrieves a cached CanvasTexture for 3D architectural signage.
 * Fast, synchronous, 100% stable across all WebGL rasterizers (no OpenType/GPOS/GSUB crashes).
 */
export function getSignTexture(title, subtitle = '', options = {}) {
  const key = `${title}__${subtitle}__${options.bg || ''}__${options.fg || ''}__${options.width || 512}`;
  if (textureCache.has(key)) {
    return textureCache.get(key);
  }

  const width = options.width || 512;
  const height = options.height || 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const bg = options.bg || '#780000';
  const fg = options.fg || '#FFFFFF';
  const subFg = options.subFg || '#CCA855';
  const border = options.border || null;

  if (bg === 'transparent') {
    ctx.clearRect(0, 0, width, height);
  } else {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
  }

  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = options.borderWidth || 6;
    ctx.strokeRect(6, 6, width - 12, height - 12);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (subtitle) {
    ctx.fillStyle = fg;
    ctx.font = `900 ${options.fontSize || 38}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(title, width / 2, height * 0.38);

    ctx.fillStyle = subFg;
    ctx.font = `700 ${options.subFontSize || 22}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(subtitle, width / 2, height * 0.72);
  } else {
    ctx.fillStyle = fg;
    ctx.font = `900 ${options.fontSize || 42}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    ctx.fillText(title, width / 2, height / 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

/**
 * Convenience component for a textured 3D sign plane
 */
export function ArchitecturalSignPlane({ 
  title, 
  subtitle = '', 
  options = {}, 
  width = 1.0, 
  height = 0.25, 
  position = [0, 0, 0], 
  rotation = [0, 0, 0] 
}) {
  const texture = getSignTexture(title, subtitle, options);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial 
        map={texture} 
        transparent={options.bg === 'transparent'} 
        side={THREE.DoubleSide} 
      />
    </mesh>
  );
}
