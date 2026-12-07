export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Transform (origen arriba-izquierda) que lleva la caja `to` a ocupar la caja `from`. */
export function flipTransform(from: Box, to: Box): string {
  const sx = to.width ? from.width / to.width : 1;
  const sy = to.height ? from.height / to.height : 1;
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${sx}, ${sy})`;
}

export function isInViewport(box: Box, width: number, height: number): boolean {
  return (
    box.width > 0 &&
    box.height > 0 &&
    box.left < width &&
    box.top < height &&
    box.left + box.width > 0 &&
    box.top + box.height > 0
  );
}
