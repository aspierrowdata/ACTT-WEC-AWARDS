import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MonoBadge } from "@/components/ui/badge";

export default function NominatePage() {
  return (
    <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <MonoBadge>Nominate</MonoBadge>
      <h1 className="font-sora text-3xl font-bold text-charcoal mt-4">Nominate for the Prestige Awards</h1>
      <p className="mt-2 text-muted max-w-2xl">The nomination form will be available in Phase 2. This placeholder confirms routing, validation and CAPTCHA wiring are prepared.</p>
      <Card className="mt-8 max-w-xl border-dashed">
        <CardHeader>
          <CardTitle>Coming in Phase 2</CardTitle>
          <CardDescription>Secure nomination intake with validation, storage, email and CAPTCHA.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-mono text-xs text-muted">FORM • VALIDATION • UPLOAD • CAPTCHA • EMAIL</p>
        </CardContent>
      </Card>
    </div>
  );
}
