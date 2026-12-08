import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Built for the drone community. No account, no ads, no cross-site tracking. All study content sourced from public FAA documents.",
  alternates: { canonical: "https://www.107license.com/privacy" },
  openGraph: {
    title: "Privacy · 107 License",
    description:
      "Built for the drone community. No account, no ads, no cross-site tracking.",
    url: "https://www.107license.com/privacy",
    images: [
      {
        url: "https://www.107license.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "107 License",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy · 107 License",
    description: "No account. No ads. Free forever.",
    images: ["https://www.107license.com/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <span className="eyebrow">Privacy</span>
        <h1 className="page-title">No account. No ads. Free forever.</h1>
        <p className="lede">
          This site exists to help people pass their FAA Part 107 exam without paying. Privacy is
          part of that promise — nothing about you is sold, and your study progress never leaves your
          device.
        </p>
      </header>

      <section className="card card-pad" style={{ marginBottom: "1rem" }}>
        <p className="tile-copy">
          <strong>Update, December 7, 2026:</strong> we added Vercel Web Analytics to count page views
          in aggregate. What it collects is described under &ldquo;Anonymous page-view
          analytics&rdquo; below.
        </p>
      </section>

      <section className="card card-pad" style={{ display: "grid", gap: "1.2rem" }}>
        <div>
          <h2 className="section-title">No account, no signup</h2>
          <p className="tile-copy">
            Every feature works without an account. We never ask for your name, email, phone, or
            payment. Open the site and start studying.
          </p>
        </div>

        <div>
          <h2 className="section-title">Anonymous page-view analytics. No ads.</h2>
          <p className="tile-copy">
            We use <strong>Vercel Web Analytics</strong> to count page views in aggregate, so we
            can see which study pages people actually use. According to Vercel&rsquo;s
            documentation, it works without third-party cookies and identifies visitors only by a
            hash of the incoming request, with visitor sessions discarded after 24 hours. Each page
            view records the time, page URL, referrer, approximate location (country, region, city),
            browser, operating system, and device type. That data is not tied to any individual or
            IP address and cannot be used to follow you across other websites. We see only
            aggregate counts.
          </p>
          <p className="tile-copy">
            There are no advertising pixels and no third-party ad or marketing trackers.
          </p>
        </div>

        <div>
          <h2 className="section-title">Where your study progress lives</h2>
          <p className="tile-copy">
            Your answers, bookmarks, and audio preferences are saved in your browser&rsquo;s{" "}
            <strong>localStorage</strong>. That data never leaves your device. Clear your browser
            data or hit the Reset button on the Review page to wipe it.
          </p>
        </div>

        <div>
          <h2 className="section-title">All content from public FAA sources</h2>
          <p className="tile-copy">
            Every question, citation, chart figure, and rule explanation is sourced from
            public-domain FAA documents — 14 CFR Parts 107, 48, 89; the FAA Remote Pilot Study Guide
            (FAA-G-8082-22); FAA-H-8083-25/28 handbooks; AC 00-45H; the AIM; the Aeronautical
            Chart Users Guide; and the FAA Airman Knowledge Testing Supplement (FAA-CT-8080-2H,
            a U.S. Government public-domain work). Nothing here is behind a paywall because the
            FAA didn&rsquo;t put it behind one.
          </p>
        </div>

        <div>
          <h2 className="section-title">Hosting</h2>
          <p className="tile-copy">
            The site is hosted on <strong>Vercel</strong>. Vercel collects standard request logs
            (IP, user-agent, requested URL) that any web server collects, used solely for
            operational purposes such as detecting abuse and routing traffic to the right region.
            Vercel also runs the page-view analytics described above. See Vercel&rsquo;s privacy
            policy for their handling.
          </p>
        </div>

        <div>
          <h2 className="section-title">Cookies</h2>
          <p className="tile-copy">
            We set no cookies. Vercel may set platform cookies for routing, but nothing the app
            controls or reads. Vercel states that its Web Analytics works without third-party
            cookies.
          </p>
        </div>

        <div>
          <h2 className="section-title">Audio narration</h2>
          <p className="tile-copy">
            HD audio files are pre-generated as static MP3s and served from our CDN. They contain
            no tracking. Backup voice playback uses your browser&rsquo;s built-in Web Speech API
            and stays entirely on your device.
          </p>
        </div>

        <div>
          <h2 className="section-title">Changes</h2>
          <p className="tile-copy">
            If anything changes about the data practices on this site, this page will be updated
            with a clear, dated note at the top, like the analytics note above.
          </p>
        </div>

        <div>
          <h2 className="section-title">Privacy questions?</h2>
          <p className="tile-copy">
            Email{" "}
            <a href="mailto:info@nuromind.io" className="email-link">
              info@nuromind.io
            </a>
            {" "}with any privacy concerns or data-related requests.
          </p>
        </div>
      </section>

      <div style={{ display: "flex", gap: "0.6rem", marginTop: "1rem", flexWrap: "wrap" }}>
        <Link href="/" className="btn">
          Back to home
        </Link>
        <Link href="/about" className="btn btn-secondary">
          About the project
        </Link>
      </div>
    </div>
  );
}
