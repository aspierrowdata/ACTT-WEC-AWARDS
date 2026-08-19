import Link from "next/link";
import { Badge, MonoBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="animate-fadeIn">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-white to-ivory">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.10),transparent_55%)]" aria-hidden />
        <div className="relative mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col items-start gap-6 max-w-3xl">
            <div className="flex items-center gap-3">
              <MonoBadge>ACTT-WEC ’26</MonoBadge>
              <Badge>Prestige Awards</Badge>
            </div>
            <h1 className="font-sora text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[0.95] tracking-tight text-deepEmerald">
              Celebrating
              <br />
              <span className="text-primaryGreen">Excellence.</span> Honouring{" "}
              <span className="relative inline-block">
                Impact.
                <span className="absolute bottom-1 left-0 h-[6px] w-full bg-brightGold/40 -z-10 rounded-full" />
              </span>
            </h1>
            <p className="text-[17px] leading-relaxed text-muted max-w-xl">
              The ACTT-WEC Prestige Awards ’26 recognise outstanding leadership, service and community impact.
              Nominations are reviewed with integrity — approved nominees are published openly. Voting is handled externally via CastVote.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/nominate">
                <Button size="lg" variant="gold">Nominate Now</Button>
              </Link>
              <Link href="/nominees">
                <Button size="lg" variant="secondary">View Approved Nominees</Button>
              </Link>
            </div>
            <p className="text-xs text-muted/80">Foundation Phase — architecture, design system and access controls. Nomination & admin features land in Phase 2.</p>
          </div>
        </div>
      </section>

      {/* Token showcase / phases */}
      <section className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h2 className="font-sora text-2xl font-semibold text-charcoal">Foundation is Live</h2>
          <MonoBadge>PHASE 1 — STABLE</MonoBadge>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <div className="h-9 w-9 rounded-card-sm bg-deepEmerald text-brightGold grid place-items-center text-sm">✦</div>
              <CardTitle className="mt-4">Prestigious Design</CardTitle>
              <CardDescription>Deep emerald, luxury gold and ivory — generous whitespace, soft shadows and 20px radii.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <span className="h-8 w-8 rounded-full bg-deepEmerald border border-border" title="#063B27" />
                <span className="h-8 w-8 rounded-full bg-primaryGreen" title="#0B5D3B" />
                <span className="h-8 w-8 rounded-full bg-luxuryGold" title="#D4AF37" />
                <span className="h-8 w-8 rounded-full bg-ivory border border-border" title="#FCFBF7" />
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <div className="h-9 w-9 rounded-card-sm bg-primaryGreen text-white grid place-items-center text-sm">◈</div>
              <CardTitle className="mt-4">Clean Architecture</CardTitle>
              <CardDescription>public / admin / components / lib / config / types — strict TypeScript, validated env, auth guards ready.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-xs text-muted">src/app • src/components/ui • src/lib • src/config</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-card-hover transition-shadow">
            <CardHeader>
              <div className="h-9 w-9 rounded-card-sm bg-luxuryGold text-deepEmerald grid place-items-center text-sm font-bold">→</div>
              <CardTitle className="mt-4">What’s Next</CardTitle>
              <CardDescription>Nominations, nominee review and public nominee pages arrive in Phase 2. No voting here — CastVote externally.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">Mobile-first, accessible, production-ready foundation.</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 rounded-card border border-border bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-sora font-semibold text-charcoal">External Voting Notice</h3>
            <p className="text-sm text-muted mt-1">Voting is not handled by this application. All voting will be conducted via CastVote.</p>
          </div>
          <span className="text-xs font-mono text-muted border border-border rounded-md px-3 py-1.5 bg-ivory">CASTVOTE • EXTERNAL</span>
        </div>
      </section>
    </div>
  );
}
