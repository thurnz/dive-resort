import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { FaqSection } from "@/content/types";
import { Section } from "@/components/ui/Section";

type FaqProps = {
  content: FaqSection;
};

export function Faq({ content }: FaqProps) {
  return (
    <Section id="faq" labelledBy="faq-heading">
      <h2 id="faq-heading" className="heading-2 text-ink">
        {content.heading}
      </h2>

      <div className="mt-8 grid items-start gap-4 md:mt-12 lg:grid-cols-2 lg:gap-6">
        {content.items.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-line-subtle bg-card elevation-card"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-6 title-2 text-ink">
              {item.question}
              <PlusIcon
                size={20}
                aria-hidden="true"
                className="shrink-0 text-ink-muted transition-transform duration-300 ease-out-expo group-open:rotate-45"
              />
            </summary>
            <p className="-mt-3 px-6 pb-6 body text-ink-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
