"use client";

import { usePathname, useRouter } from "next/navigation";
import { Logo } from "./Logo";

export function NavbarLogo() {
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = () => {
    if (pathname === "/") {
      // Already on home — just scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="cursor-pointer bg-transparent border-none p-0"
      aria-label="Ir al inicio"
    >
      <Logo size={36} variant="white" />
    </button>
  );
}
