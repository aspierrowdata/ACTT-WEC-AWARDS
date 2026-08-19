import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MonoBadge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <MonoBadge>About</MonoBadge>
      <h1 className="mt-4 font-sora text-3xl font-bold text-charcoal">About the Prestige Awards</h1>
      <p className="mt-3 max-w-2xl text-muted leading-relaxed">
        The ACTT-WEC Prestige Awards celebrate excellence and lasting impact. This is a foundation preview — full content will be published in Phase 2.
      </p>
      <Card className="mt-8 max-w-2xl">
        <CardHeader>
          <CardTitle>Institutional & Celebratory</CardTitle>
          <CardDescription>Elegant, trustworthy and modern by design.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted">Placeholder — real copy to follow.</CardContent>
      </Card>
    </div>
  );
}
