function Home() {
  return (
    <section className="home-page">
      <div className="home-hero">
        <p className="home-eyebrow">Company Showcase Portal</p>
        <h1 className="home-title">Showcase client wins, live work, and real business impact.</h1>
        <p className="home-description">
          A focused portal for completed projects, employee success stories,
          before-and-after results, testimonials, reviews, and the technologies
          powering delivery.
        </p>
      </div>

      <div className="home-section">
        <article className="home-feature-card">
          <span className="home-feature-number">01</span>
          <h2 className="home-feature-title">Completed Client Projects</h2>
          <p className="home-feature-text">
            Highlight delivered projects with clear goals, execution details,
            and measurable results.
          </p>
        </article>
        <article className="home-feature-card">
          <span className="home-feature-number">02</span>
          <h2 className="home-feature-title">Employee Success Stories</h2>
          <p className="home-feature-text">
            Celebrate team members who solved hard problems and created client
            value.
          </p>
        </article>
        <article className="home-feature-card">
          <span className="home-feature-number">03</span>
          <h2 className="home-feature-title">Before-and-After Results</h2>
          <p className="home-feature-text">
            Compare business outcomes before engagement and after successful
            implementation.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Home;
