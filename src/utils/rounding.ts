/** 0.5刻みに丸める */
export function roundToHalf(value: number): number {
  return Math.round(value * 2) / 2;
}

/** 小数1桁に丸める */
export function roundToOne(value: number): number {
  return Math.round(value * 10) / 10;
}
