import './Partners.css'

const partners = [
  {
    category: 'TECHNICAL PARTNER',
    name: 'AIMOTOR',
    description:
      'AI-powered motorsport engineering platform that transforms telemetry and video data into actionable coaching insights for karting and sim racing performance.',
    logo: 'aimotor-logo.png',
    website: 'https://aimotor.eu/',
  },
  {
    category: 'SPONSOR',
    name: 'POPULAR MORTGAGE',
    description:
      'Popular Mortgage, a division of Banco Popular de Puerto Rico, provides mortgage financing solutions for home purchases and refinancing, offering personalized guidance throughout the home-buying process.',
    logo: 'popular-mortgage-logo.png',
    website: 'https://www.popular.com/en/mortgages/',
  },
  {
    category: 'SPONSOR',
    name: 'AACA',
    description:
      'The biggest antique car club in America that preserves the history and original state of some of the rarest cars in the world.',
    logo: 'aaca-logo.webp',
    website: 'https://aaca.org',
  },
  {
    category: 'PARTNER',
    name: 'ACTIVE ASSETS AGENCY',
    description:
      'Insurance agency specializing in health, life, property, and commercial insurance, offering personalized coverage and financial protection for individuals, families, and businesses.',
    logo: 'active-assets-logo.png',
    website: 'https://activeassetspr.com',
  },
]

export default function Partners() {
  const baseUrl = import.meta.env.BASE_URL
  const partnersWithLogos = partners.map((partner) => ({
    ...partner,
    logo: `${baseUrl}${partner.logo}`,
  }))

  return (
    <section id="partners" className="partners">
      <div className="partners-container">
        <div className="partners-hero-card">
          <div className="partners-hero-content">
            <p className="partners-kicker">PARTNERS</p>
            <h2 className="partners-title">OFFICIAL SPONSORS AND TECHNICAL PARTNERS</h2>
            <p className="partners-subtitle">
              Proudly supported by trusted organizations helping power Fernando Davila&apos;s racing season.
            </p>
          </div>

          <div className="partners-hero-image-wrap">
            <img
              src={`${baseUrl}partners.jpeg`}
              alt="Fernando racing kart number 525 on track"
              className="partners-hero-image"
            />
          </div>
        </div>

        <div className="partners-grid">
          {partnersWithLogos.map((partner) => (
            <article key={partner.name} className="partner-card">
              <div className="partner-logo-wrap">
                <img src={partner.logo} alt={`${partner.name} logo`} className="partner-logo" />
              </div>

              <div className="partner-info">
                <p className="partner-category">{partner.category}</p>
                <h3 className="partner-name">{partner.name}</h3>
                <p className="partner-description">{partner.description}</p>
                {partner.website && (
                  <a href={partner.website} target="_blank" rel="noreferrer" className="partner-link">
                    VISIT WEBSITE
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
