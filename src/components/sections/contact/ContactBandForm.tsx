import { useId, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import PopWords from "@/components/animation/PopWords";
import WaveEdge from "@/components/animation/WaveEdge";
import NudgeOnLeave from "@/components/animation/NudgeOnLeave";
import PeelSticker from "@/components/animation/PeelSticker";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactData = { name: string; email: string; message: string };

type ContactBandFormProps = {
  title: string;
  fields?: Partial<ContactData>;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  imageSrc?: string;
  imageAlt?: string;
  sticker?: { imageSrc: string; imageAlt?: string; cutout?: boolean };
  edges?: "both" | "top" | "bottom" | "none";
  topColor?: string;
  ariaLabel?: string;
  className?: string;
};

const ContactBandForm = ({
  title,
  fields,
  submitText = "Send message",
  sentText = "Thanks, talk soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  onSubmit,
  imageSrc,
  imageAlt = "",
  sticker,
  edges = "both",
  topColor = "var(--background)",
  ariaLabel,
  className,
}: ContactBandFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm((fields) => {
    onSubmit?.({
      name: fields.name ?? "",
      email: fields.email ?? "",
      message: fields.message ?? "",
    });
    formRef.current?.reset();
  });
  const uid = useId();
  const labels = { name: "Your name", email: "Your best email", message: "Tell us what you need", ...fields };
  const top = edges === "both" || edges === "top";
  const bottom = edges === "both" || edges === "bottom";

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative isolate z-[1] overflow-x-clip bg-deep text-deep-foreground [--wave-h:clamp(5rem,16vw,18.75rem)]",
        top && "pt-[calc(var(--wave-h)*0.6)]",
        bottom && "mb-[calc(var(--wave-h)*0.55)]",
        className
      )}
    >
      {top && <WaveEdge side="top" inside color={topColor} />}
      {bottom && <WaveEdge side="bottom" className="text-deep" />}

      <div className="relative mx-auto w-[var(--container)] py-[var(--section-space)]">
        <PopWords
          text={title}
          tag="h2"
          size="var(--text-h2)"
          className="w-full text-balance font-[family-name:var(--font-heading)] font-[var(--heading-weight)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] uppercase text-deep-foreground [overflow-wrap:break-word]"
        />

        <div className={cn("mt-[calc(var(--section-space)*0.5)] grid grid-cols-1 items-stretch gap-[calc(var(--gap)*4)]", imageSrc && "md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]")}>
          <form ref={formRef} onSubmit={form.onSubmit} className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.4vw,2.25rem)]">
            {form.honeypot}
            <div className="flex flex-col">
              <label htmlFor={`${uid}-name`} className="sr-only">{labels.name}</label>
              <input
                id={`${uid}-name`}
                name="name"
                required
                autoComplete="name"
                placeholder={labels.name}
                className="w-full min-w-0 border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.1em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor={`${uid}-email`} className="sr-only">{labels.email}</label>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={labels.email}
                className="w-full min-w-0 border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.1em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor={`${uid}-message`} className="sr-only">{labels.message}</label>
              <textarea
                id={`${uid}-message`}
                name="message"
                required
                rows={4}
                placeholder={labels.message}
                className="w-full min-w-0 resize-none border-b-[1.5px] border-deep-foreground/30 bg-transparent py-[0.6em] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[0.1em] uppercase text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/60 focus:border-deep-foreground"
              />
            </div>
            <button type="submit" disabled={form.sent || form.sending} className="btn-primary mt-[0.5rem] w-full max-w-full cursor-pointer rounded-full bg-secondary shadow-none hover:rounded-full text-secondary-foreground disabled:cursor-default">
              {form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText}
            </button>
            <p role="status" className="sr-only">{form.sent ? sentText : form.failed ? errorText : ""}</p>
          </form>

          {imageSrc && (
            <div className="relative min-w-0">
              <NudgeOnLeave
                rotate={3}
                wobble
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] shadow-[0_0_0_clamp(3px,0.3vw,4.5px)_var(--title-stroke-color,var(--card))] md:aspect-auto md:h-full md:min-h-[18rem]"
              >
                <Media
                  src={imageSrc}
                  alt={imageAlt}
                  aria-hidden={!imageAlt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 size-full object-cover"
                />
              </NudgeOnLeave>
              {sticker && (
                <PeelSticker
                  imageSrc={sticker.imageSrc}
                  imageAlt={sticker.imageAlt}
                  cutout={sticker.cutout}
                  rotate={-12}
                  className="absolute -bottom-[clamp(1.5rem,3vw,3rem)] -left-[clamp(1rem,3vw,3rem)] z-10 aspect-square w-[clamp(7rem,14vw,13rem)]"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactBandForm;
