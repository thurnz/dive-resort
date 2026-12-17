import { MinusIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { EditorialFaqSection } from "@/content/types";
import { Section } from "@/components/ui/Section";

type EditorialFaqProps = {
  content: EditorialFaqSection;
};

/** Heading block left, hairline question list right; the first question starts open (DESIGN.md §7, FAQ).
 * Answers grow open and shut: `disclosure` utility in globals.css. */
export function EditorialFaq({ content }: EditorialFaqProps) {
  const { help } = content;

  return (
    <Section id="faq" labelledBy="faq-heading" container="editorial">
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-16">
        <div className="max-w-110">
          <h2 id="faq-heading" className="display-2 text-ink">
            {content.heading}
          </h2>
          <p className="mt-6 body text-ink-muted">
            {help.before}{" "}
            <Link
              href={help.link.href}
              className="body-strong text-ink underline underline-offset-4 transition-colors duration-300 ease-out-expo hover:text-accent"
            >
              {help.link.label}
            </Link>{" "}
            {help.after}
          </p>
        </div>

        <div className="border-b border-hairline lg:col-span-2">
          {content.items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group disclosure border-t border-hairline"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 title text-ink">
                {item.question}
                <span
                  aria-hidden="true"
                  className="relative size-5 shrink-0 text-accent"
                >
                  <MinusIcon size={20} className="absolute inset-0" />
                  {/* The vertical bar turns flat and fades, leaving the minus. */}
                  <PlusIcon
                    size={20}
                    className="absolute inset-0 transition duration-300 ease-out-expo group-open:rotate-90 group-open:opacity-0"
                  />
                </span>
              </summary>
              <p className="max-w-160 pb-6 body text-ink-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
