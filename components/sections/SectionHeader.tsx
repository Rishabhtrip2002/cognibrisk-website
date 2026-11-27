import { SplitText } from "@/components/animations/SplitText";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  className?: string;
  id?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "default",
  className,
  id,
}: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p data-reveal className={cn("eyebrow", tone === "light" && "text-orange")}>
        {eyebrow}
      </p>
      <SplitText
        id={id}
        text={title}
        className={cn("mt-4 text-h2", tone === "light" && "text-white")}
      />
      {lead && (
        <p
          data-reveal
          style={{ ["--d" as string]: 150 }}
          className={cn("mt-5 text-lead", tone === "light" ? "text-mauve" : "text-slate")}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
