import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      {eyebrow && (
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-electric-green">
          <span className="h-1.5 w-1.5 rounded-full bg-electric-green" />
          {eyebrow}
        </p>
      )}
      <HeadingTag
        className={cn(
          "font-display font-bold tracking-tight text-white",
          as === "h1" ? "text-3xl sm:text-4xl lg:text-5xl" : "text-3xl sm:text-4xl"
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="text-sm sm:text-base leading-relaxed text-muted-grey">
          {description}
        </p>
      )}
    </div>
  );
}
