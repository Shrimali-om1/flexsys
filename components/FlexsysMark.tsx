import Image from "next/image";

type Variant = "nav" | "hero" | "footer";

interface FlexsysMarkProps {
  variant?: Variant;
  className?: string;
  style?: React.CSSProperties;
}

export default function FlexsysMark({
  variant = "nav",
  className,
  style,
}: FlexsysMarkProps) {
  const classes = ["flexsys-mark", `flexsys-mark--${variant}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Image
      src="/flexsys-logo.png"
      alt="Flexsys"
      width={1243}
      height={642}
      className={classes}
      style={style}
      sizes={
        variant === "hero"
          ? "220px"
          : variant === "footer"
            ? "140px"
            : "120px"
      }
    />
  );
}
