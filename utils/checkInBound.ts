export function checkInBound(
  posX: number,
  posY: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
): boolean {
  return (
    posX > left && posX < right
    &&
    posY > top && posY < bottom
  );
}