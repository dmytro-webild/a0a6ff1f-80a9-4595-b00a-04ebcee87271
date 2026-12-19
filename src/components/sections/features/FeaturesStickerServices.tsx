import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useImageReady } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords, { backOut } from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Service = {
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  cutout?: boolean;
  href?: string;
};

type FeaturesStickerServicesProps = {
  label?: string;
  title: string;
  items: Service[];
  linkText?: string;
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  ariaLabel?: string;
  className?: string;
};

const TILTS = [-3, 3.5, -2, 4, -4, 2.5];

const ServiceSticker = ({ item, index, linkText }: { item: Service; index: number; linkText: string }) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const ready = useImageReady(ref, inView);
  const tilt = TILTS[index % TILTS.length];
  const longest = Math.max(5, ...item.title.split(/\s+/).map((word) => word.length));

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, scale: 0.8, rotate: tilt * 2.4 }}
      animate={inView && ready ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
      transition={{ duration: 0.45, ease: backOut(2.2), delay: (index % 3) * 0.12 }}
      className="flex flex-col [container-type:inline-size]"
    >
      <NudgeOnLeave rotate={tilt} className="flex w-full flex-col">
        <div
          className={cn(
            "aspect-[3/2] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_1.4cqw_var(--title-stroke-color,var(--card))]",
            !item.imageSrc && "bg-[conic-gradient(var(--secondary)_25%,var(--card)_0_50%,var(--secondary)_0_75%,var(--card)_0)] [background-size:16cqw_16cqw]",
            item.imageSrc && item.cutout && "bg-secondary"
          )}
        >
          {item.imageSrc && (
            <Media
              src={item.imageSrc}
              alt={item.imageAlt || ""}
              aria-hidden={!item.imageAlt}
              loading="lazy"
              decoding="async"
              draggable={false}
              className={cn("size-full", item.cutout ? "object-contain p-[5cqw]" : "object-cover")}
            />
          )}
        </div>
        <h3
        style={{ fontSize: `min(calc(var(--text-h3)*0.95),${(100 / (longest * 0.72 + 1.4)).toFixed(2)}cqw)` }}
        className={cn(
          "relative z-10 -mt-[0.9em] ml-[4cqw] max-w-[92cqw] self-start rounded-[0.35em] bg-secondary px-[0.45em] pt-[0.3em] pb-[0.12em] font-[family-name:var(--font-display,var(--font-heading))] leading-[0.9] uppercase text-secondary-foreground shadow-[0_0_0_1.1cqw_var(--title-stroke-color,var(--card))] [overflow-wrap:anywhere]",
          index % 2 ? "rotate-[3deg]" : "-rotate-[4deg]"
        )}
      >
        {item.title}
        </h3>
      </NudgeOnLeave>
      {item.description && (
        <p className="mt-[calc(var(--gap)*1.5)] max-w-[30rem] text-[length:var(--text-body-lg)] leading-[1.3]">{item.description}</p>
      )}
      {item.href && (
        <a href={item.href} className="btn-link mt-[calc(var(--gap)*0.8)] self-start underline hover:text-secondary decoration-[0.08em] underline-offset-[0.2em]">
          {linkText}
        </a>
      )}
    </motion.div>
  );
};

const FeaturesStickerServices = ({ label, title, items, linkText = "Find out more", edges = "both", topColor = "var(--background)", ariaLabel, className }: FeaturesStickerServicesProps) => {
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";
  const pairs = items.length === 2 || items.length === 4;

  return (
    <section
      aria-label={ariaLabel || title}
      className={cn(
        "relative isolate z-[1] bg-deep text-deep-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        top && "pt-[calc(var(--wave-h)*0.6)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-deep" />}

      <div className="relative mx-auto w-full max-w-[var(--container)] px-[var(--gutter)] py-[var(--section-space)]">
        <div className="flex max-w-[64rem] flex-col items-start">
          {label && (
            <PopWords
              text={label}
              tag="p"
              className="relative z-10 mb-[0.5em] w-fit max-w-full -rotate-[6deg] font-[family-name:var(--font-display,var(--font-heading))] text-[length:var(--text-h3)] leading-[0.9] uppercase text-accent [-webkit-text-stroke:calc(var(--title-stroke,0em)*3)_var(--title-stroke-color,transparent)] [paint-order:stroke_fill]"
            />
          )}
          <PopWords
            text={title}
            tag="h2"
            size="var(--text-h1)"
            className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-deep-foreground [overflow-wrap:break-word]"
          />
        </div>

        <div
          className={cn(
            "mt-[calc(var(--section-space)*0.7)] grid grid-cols-1 gap-x-[calc(var(--gap)*4)] gap-y-[calc(var(--gap)*5)] md:grid-cols-2",
            !pairs && "lg:grid-cols-3",
            pairs && "lg:gap-x-[calc(var(--gap)*7)]"
          )}
        >
          {items.map((item, index) => (
            <ServiceSticker key={index} item={item} index={index} linkText={linkText} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesStickerServices;
