import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Mail } from "@/components/ui/icons";
import { site } from "@/content/site";

export type EmailAction = {
  /** Button label. Say what the message is for, not "Email us". */
  label: string;
  /** Prefilled subject line, in plain text — encoded here. */
  subject: string;
  variant?: "primary" | "secondary" | "onDark" | "light";
};

/**
 * A row of email buttons that says out loud what it does.
 *
 * The buttons are mailto: links, which MailtoCopy (mounted in the root layout)
 * turns into "copy the address": a click copies it and pops up a "Copied!"
 * confirmation with the subject line to use. The row is labelled to match and
 * prints the address underneath, so the address is never hidden behind a
 * click. See CopyEmail for why that matters.
 */
export function EmailActions({
  actions,
  tone = "light",
  className = "",
  note = "Click to copy our address and the subject line to use.",
}: {
  actions: EmailAction[];
  tone?: "light" | "dark";
  className?: string;
  /** Sentence before the address. Pass "" to show the address alone. */
  note?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        {actions.map((action) => (
          <Button
            // Label alone is not unique: two actions may reasonably share a
            // label and differ only in subject, which React would reconcile as
            // one node. The pair is what identifies an action here.
            key={`${action.label}:${action.subject}`}
            href={`mailto:${site.email}?subject=${encodeURIComponent(action.subject)}`}
            variant={action.variant ?? "primary"}
            icon={<Mail className="size-4" />}
          >
            {action.label}
          </Button>
        ))}
      </div>
      <CopyEmail tone={tone} className="mt-4" label={note} />
    </div>
  );
}
