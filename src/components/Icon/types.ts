export interface IconPath {
  /** SVG path data. */
  d: string;
  /** Duotone accent layer. Primary layers use currentColor. */
  tone?: 'secondary';
  /** Solid shape (no stroke). */
  filled?: boolean;
  /** Overrides the default 1.5 stroke width. */
  strokeWidth?: number;
}

export interface IconDef {
  /** Intrinsic size in px (width and height). */
  size: number;
  viewBox: string;
  paths: readonly IconPath[];
}
