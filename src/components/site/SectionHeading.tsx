import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** Render the title as h1 — use once per page, for the page header. */
  titleAs?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleAs: Title = "h2",
}: Props) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p className="eyebrow">{eyebrow}</p>
      <Title className="display-serif mt-5 text-4xl text-foreground md:text-6xl">{title}</Title>
      <div className={cn("hairline mt-7", align === "center" ? "mx-auto max-w-[180px]" : "w-[180px]")} />
      {description && (
        <p className="mt-7 text-sm leading-relaxed tracking-wide text-muted-foreground md:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
