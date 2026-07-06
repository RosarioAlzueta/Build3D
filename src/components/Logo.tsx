import Link from "next/link";
import { IsoB } from "./IsoB";

interface LogoProps {
  size?: number;
  animated?: boolean;
  variant?: "color" | "mono" | "white";
  textColor?: string;
  linkClassName?: string;
}

export function Logo({
  size = 40,
  animated = true,
  variant = "color",
  textColor = "#0a0a0a",
  linkClassName,
}: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-3 no-underline ${linkClassName ?? ""}`}>
      <IsoB size={size} animated={animated} variant={variant} />
      <span
        className="font-syne text-xl leading-none"
        style={{ letterSpacing: "-0.02em", color: textColor }}
      >
        BUILD
        <span style={{ color: "#c8302a" }}>.</span>
        3D
      </span>
    </Link>
  );
}
