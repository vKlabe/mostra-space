import T from "@/components/i18n/T";
import { getPremioApplicationDeadline, type Edition } from "@/lib/premio/config";
import { PremioDate } from "./PremioUi";

export default function PremioExtensionNotice({ edition, className }: { edition: Edition; className: string }) {
  return (
    <section className={`premio-status rounded-r-xl ${className}`} aria-labelledby="premio-extension-title">
      <h2 id="premio-extension-title" className="text-lg font-semibold text-[var(--museum-ivory)]">
        <T textKey="premio.extension.title" />
      </h2>
      <p className="mt-1 text-sm font-semibold text-[var(--museum-bronze-light)]">
        <T textKey="premio.extension.deadline" /> <PremioDate value={getPremioApplicationDeadline(edition)} /> · Europe/Rome
      </p>
      <p className="premio-note mt-1"><T textKey="premio.extension.description" /></p>
    </section>
  );
}
