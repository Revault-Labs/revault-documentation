interface RevaultLogoProps {
  className?: string;
  size?: number;
}

/**
 * Official REVAULT site icon rendered from the provided brand asset.
 */
export function RevaultLogo({ className = '', size = 22 }: RevaultLogoProps) {
  return (
    <img
      src="/Artboard_1_95bbe4f5.png"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 object-contain select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
