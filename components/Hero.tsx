import Link from "next/link";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <span className="hero-badge">🔥 Live Deals</span>
        <h1>Today's Best Amazon Deals &amp; Discounts</h1>
        <p>Curated lightning deals, top discounts, and trending offers across Electronics, Fashion, Home &amp; more. Updated daily.</p>
        <div className="countdown" id="deal-countdown">
          <div className="countdown-unit">
            <div className="number" id="cd-hours">23</div>
            <div className="label">Hours</div>
          </div>
          <div className="countdown-unit">
            <div className="number" id="cd-mins">59</div>
            <div className="label">Mins</div>
          </div>
          <div className="countdown-unit">
            <div className="number" id="cd-secs">59</div>
            <div className="label">Secs</div>
          </div>
        </div>
        <Link href="/categories/electronics" className="hero-cta">
          Explore Deals →
        </Link>
      </div>
    </section>
  );
}
