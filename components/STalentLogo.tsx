import Image from "next/image";

interface STalentLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

const SIZE_MAP = {
  sm: { box: "h-8 w-8", px: 32, text: "text-[20px]" },
  md: { box: "h-10 w-10", px: 40, text: "text-[21px] sm:text-[23px]" },
  lg: { box: "h-12 w-12", px: 48, text: "text-[26px]" },
};

export function STalentLogo({
  size = "md",
  showWordmark = true,
}: STalentLogoProps) {
  const dims = SIZE_MAP[size];

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`relative inline-flex shrink-0 items-center justify-center ${dims.box}`}
      >
        <Image
          src="/images/logo-stalent-sq.png"
          alt="Logo S-Talent AI"
          width={dims.px}
          height={dims.px}
          priority
          className="h-full w-full rounded-xl object-contain"
        />
      </span>

      {showWordmark && (
        <span
          className={`font-bold leading-none tracking-[-0.03em] text-[#0F172A] ${dims.text}`}
        >
          S-Talent <span className="text-[#0A74B8]">AI</span>
          <span className="text-[#0A74B8]">.</span>
        </span>
      )}
    </span>
  );
}
