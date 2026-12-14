import React from "react";

export function UyconLogo({
  className = "h-10 w-10",
  variant = "emblem",
}: {
  className?: string;
  variant?: "emblem" | "full";
}) {
  const src =
    variant === "full"
      ? "/images/uycon-logo.png"
      : "/images/uycon-emblem.png";

  return (
    <img
      src={src}
      alt="United Youth Crew of Nepal (UYCON) Logo"
      className={`${className} ${
        variant === "emblem" ? "rounded-full bg-white p-0.5 object-contain" : "object-contain"
      }`}
    />
  );
}
