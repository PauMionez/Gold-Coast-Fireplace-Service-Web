import { business, emailHref } from "@/lib/site";
import { Button, Wave } from "@/components/ui";
import { MailIcon, PhoneIcon } from "@/components/icons";

/** Closing call to action, repeated at the foot of every page. */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-sand-100">
      <div className="text-sand-50">
        <Wave flip />
      </div>

      {/* Soft sunset wash behind the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[26rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember-200/40 blur-3xl"
      />

      <div className="shell relative py-16 text-center md:py-20">
        <h2 className="text-3xl md:text-[2.6rem]">
          Ready to book your chimney service?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
          Call {business.phone} or send us a message — {business.hours}.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/contact" tone="ember">
            Contact Us
          </Button>
          <Button href={business.phoneHref} tone="outline">
            <PhoneIcon className="size-4" />
            {business.phone}
          </Button>
          <Button href={emailHref} tone="outline">
            <MailIcon className="size-4" />
            Email Us
          </Button>
        </div>
      </div>

      <div className="text-sea-900">
        <Wave />
      </div>
    </section>
  );
}
