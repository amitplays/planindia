import { Reveal } from "./Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  align = "left",
}: PageHeaderProps) {
  return (
    <header className="border-b border-line">
      <div
        className={`container-rh pb-12 pt-16 md:pb-16 md:pt-24 ${
          align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-4xl"
        }`}
      >
        <Reveal>
          <span className={`eyebrow ${align === "center" ? "is-centered" : ""}`}>
            {eyebrow}
          </span>
          <h1 className="mt-5 h-display">{title}</h1>
          {intro && (
            <p
              className={`lede mt-6 max-w-2xl ${
                align === "center" ? "mx-auto" : ""
              }`}
            >
              {intro}
            </p>
          )}
        </Reveal>
      </div>
    </header>
  );
}
