import { Badge } from "../../components/ui/Badge";
import { Section } from "../../components/ui/Section";
import { SectionHeader } from "../../components/ui/SectionHeader";

const steps = [
  {
    title: "Pre-wash preparation",
    text: "Before touching your vehicle, remove any heavy contamination like bugs, tar, or sap. Typically a pressure washer is very helpful here but a hose can suffice if needed. This prevents dragging these contaminants across your paint.",
    products: ["Bug remover", "Tar and sap remover"]
  },
  {
    title: "Wheel and tire cleaning",
    text: "Clean your wheels and tires first to avoid splashing dirty water onto your freshly washed paint. Use a dedicated wheel brush and a pressure washer/hose to safely clean intricate wheel designs without scratching the finish.",
    products: ["Wheel & tire cleaner", "Wheel brush"]
  },
  {
    title: "Rinseless wash application",
    text: "Mix your Gyeon Eco Wash according to the manufacturer's instructions. This product serves as both a rinseless wash and waterless wash, making it perfect for ceramic coating maintenance. Work panel by panel, using the proper technique to avoid introducing scratches.",
    products: ["Gyeon Eco Wash"]
  },
  {
    title: "Drying",
    text: "Use a high-quality drying towel to safely remove moisture without scratching your ceramic coating. If washing in direct sunlight, consider using a dedicated drying aid to prevent streaking, as the Gyeon Eco Wash can be prone to streaking in hot conditions.",
    products: ["Drying towel", "Drying aid"]
  }
];

export default function CeramicMaintenance() {
  return (
    <Section tone="surface" id="ceramic-guide">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <SectionHeader
          eyebrow="Guide"
          title="Ceramic coating maintenance"
          lead="Follow these steps to properly wash your vehicle after getting a ceramic coating, or use them as the simple wash routine we recommend to everyone."
          className="mb-0 self-start"
        />
        <div className="space-y-4">
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-panel-line bg-panel p-6">
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-extrabold text-on-accent">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-zinc-300">{s.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.products.map((p) => (
                      <Badge key={p}>{p}</Badge>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="rounded-2xl border border-dashed border-accent/60 bg-accent/[0.04] p-6">
            <p className="text-eyebrow font-bold uppercase text-accent">Pro tips</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-zinc-300 marker:text-accent">
              <li>Always work in the shade when possible so products don't dry too quickly.</li>
              <li>
                If you need to work in the sun, go panel by panel. Rinseless washes can dry on the paint, but they don't leave water spots like traditional
                washes; just wet the area again and wipe it off.
              </li>
              <li>A maintenance wash every 2-4 weeks keeps your ceramic coating performing at its best.</li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
