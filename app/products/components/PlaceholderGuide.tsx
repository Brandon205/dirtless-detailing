import { Section } from "../../components/ui/Section";

export default function PlaceholderGuide({ categoryName }: { categoryName: string }) {
  // "All" doesn't get a guide.
  if (categoryName === "All") return null;

  return (
    <Section tone="surface">
      <div className="rounded-2xl border border-dashed border-panel-line p-8 text-center">
        <h2 className="text-card font-bold">{categoryName} guide</h2>
        <p className="mt-2 text-muted">Tips and guides for {categoryName.toLowerCase()} are coming soon.</p>
      </div>
    </Section>
  );
}
