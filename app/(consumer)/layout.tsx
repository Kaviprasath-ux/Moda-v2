import { ConsumerShell } from "@/components/layout";

/**
 * Consumer Layout
 *
 * Wraps all consumer-facing pages with the ConsumerShell.
 * Provides consistent header, footer, and page structure.
 *
 * Route group: (consumer) - does not appear in URL
 */
export default function ConsumerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ConsumerShell>{children}</ConsumerShell>;
}
