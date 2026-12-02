import type { Metadata } from 'next'
import Image from 'next/image'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Our Portfolio | Atlantis Fire Protection Companies',
  description:
    'Discover our portfolio of proven fire protection companies including Allied Fire Protection, McCoy Fire, Keller\'s, Palmetto Fire Services, and Armor Fire Services. Each company brings decades of expertise and strong regional reputations.',
  openGraph: {
    title: 'Our Portfolio | Atlantis Fire Protection Companies',
    description:
      'Discover our portfolio of proven fire protection companies with decades of expertise.',
    url: 'https://atlantisfire.com/companies',
    images: [
      {
        url: '/images/og-companies.png',
        width: 1200,
        height: 630,
        alt: 'Atlantis Fire Protection Portfolio Companies',
      },
    ],
  },
}

export default function CompaniesPage() {
  return (
    <>
      {/* ============================================================
          SECTION 1: HERO / INTRO
          Centered heading and body text on cream background
          ============================================================ */}
      <section className="w-full bg-cream py-[80px]">
        <div className="max-w-[1200px] mx-auto px-[40px] text-center">
          <h1 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
            A Strong Portfolio of Proven Fire Protection Companies
          </h1>
          <p className="body-palatino-18 text-black max-w-[900px] mx-auto">
            Atlantis Fire is proud to support a growing family of fire protection brands with decades of expertise and strong reputations in their regions. Each company retains its identity while benefiting from the strength and scale of the Atlantis operating platform.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: ALLIED FIRE PROTECTION
          All blue background, logo on right, quote below
          ============================================================ */}
      <section className="w-full bg-[#E5EEF8]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row">
            {/* Left Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                ALABAMA, MISSISSIPPI, & TENNESSEE
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                Allied Fire Protection
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                A rapidly growing fire protection company built on exceptional people and a strong service culture.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[32px]">
                Founded in 2022, Allied delivers full-scope fire protection services, including engineering, design, installation, inspection, and service of sprinkler, fire alarm, and special hazard systems. Known for their outstanding team, Allied has quickly become a preferred provider in Alabama, Mississippi, & Tennessee. Their culture attracts high-performing technicians and fosters long-term customer relationships, making Allied one of the most promising emerging companies in the region.
              </p>

              {/* VISIT SITE Button */}
              <Button href="https://www.alliedfireprotectionllc.com" variant="primary" size="md">
                VISIT SITE
              </Button>
            </div>

            {/* Right Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[300px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/allied_logo.png"
                  alt="Allied Fire Protection"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;Over the last several years, I built Allied Fire Protection into one of the fastest-growing, full-service fire protection service serving Alabama and the surrounding area. After hearing Patrick and the Atlantis Fire Protection team&apos;s vision for deeply investing in operators, treating them as partners, and celebrating the individual brands, I knew I wanted to join the Atlantis Fire Protection platform. I look forward to working with Stella Black, Vince McCoy and the other operators at Atlantis Fire Protection to build one of the best-run, fastest growing platforms in the fire protection industry.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Tony Thomas, Chief Executive Officer, Allied Fire Protection
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2B: BAMA FIRE PROTECTION
          All blue background, logo on left, quote below
          ============================================================ */}
      <section className="w-full bg-[#E5EEF8]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row-reverse">
            {/* Right Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                ALABAMA
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                Bama Fire Protection
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                A trusted leader in fire extinguisher and suppression services across Alabama.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[32px]">
                Founded in 2006 by Owner Danny Dickinson, Bama Fire Protection has built an outstanding reputation across Alabama as a leading provider of fire safety, extinguisher, and suppression services. Now operating in conjunction with Allied Fire Protection while retaining the Bama Fire brand, the company combines decades of specialized expertise with Allied&apos;s exceptional fire alarm and sprinkler capabilities to deliver a full suite of fire protection services throughout the state.
              </p>
            </div>

            {/* Left Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[300px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/bama_logo.png"
                  alt="Bama Fire Protection"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;For over 20 years, we built Bama Fire into a company our customers can trust and one the community can rely upon to deliver best-in-class fire extinguisher and suppression. As I heard Patrick Lynch&apos;s and Atlantis Fire Protection&apos;s vision for combining Bama Fire and Allied Fire to service customers for all their fire safety needs, I decided I wanted Bama Fire to be part of that. I look forward to now being a partner in Atlantis Fire, and supporting where I can, as we build one of the best-run, fastest growing platforms in the fire protection industry.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Danny Dickinson, Founder and Owner, Bama Fire Protection
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: MCCOY FIRE
          All cream background, logo on left, quote below
          ============================================================ */}
      <section className="w-full bg-cream">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row-reverse">
            {/* Right Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                SOUTH EASTERN UNITED STATES
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                McCoy Fire
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                The trusted problem-solver for complex fire protection challenges.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[32px]">
                Since 2000, McCoy Fire has been recognized by fire marshals, inspectors, and industry professionals as the go-to source for resolving difficult sprinkler and fire alarm issues. With over 25 years of service across Alabama, Florida, Georgia, Tennessee, Mississippi, and South Carolina, McCoy provides engineering, design, installation, inspection, and service for sprinkler, fire alarm, and special hazard systems. Their deep technical expertise and reputation for solving challenging problems make McCoy a cornerstone in the Atlantis Fire portfolio.
              </p>

              {/* VISIT SITE Button */}
              <Button href="https://www.mccoyfire.com" variant="primary" size="md">
                VISIT SITE
              </Button>
            </div>

            {/* Left Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[300px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/mccoy_fire_logo.png"
                  alt="McCoy Fire"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;Over the 20-plus years in business, we have had our share of highs and lows in the industry, but with our team&apos;s hard work and dedication, we have managed to build one of the fastest-growing fire protection companies in our market. Having put so much of myself into McCoy Fire and Safety, it was a difficult decision to consider selling and partnering with anyone. However, when Patrick described their approach, I saw how unique it would be in the industry. I did not want to miss the opportunity to be one of the first companies and owner-operators on the platform. I am extremely excited to see what the future holds for Atlantis Fire.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Vince McCoy, President, McCoy Fire And Safety
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: KELLER'S
          All white background, logo on right, quote below
          ============================================================ */}
      <section className="w-full bg-white">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row">
            {/* Left Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                WILMINGTON, NC (Global Capabilities)
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                Keller&apos;s
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                Industry-leading expertise in the world&apos;s most complex fire alarm environments.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[32px]">
                Established in 1973, Keller&apos;s is known for its unmatched strength in fire alarm engineering, design, and service. With multiple NICET IV-certified professionals and more than 50 years of history, Keller&apos;s is trusted by nuclear facilities, government agencies, industrial campuses, and other highly specialized environments. Their longevity, technical excellence, and long-tenured team make Keller&apos;s one of the most respected fire alarm companies in the industry, serving clients locally, nationally, and globally.
              </p>
            </div>

            {/* Right Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[400px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/kellers_logo.png"
                  alt="Keller&apos;s LLC"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;My family started Keller&apos;s 50 years ago, and ever since then, we built our reputation. I care deeply about. I constantly get approached to sell our business to financial firms, and it never feels like the right fit. I&apos;ve known Patrick Lynch for nearly a decade, and the vision for Atlantis Fire and how they want the operators deeply involved, treat them as partners, and celebrate the individual brands was what I wanted for the next chapter of Keller&apos;s. I couldn&apos;t be more excited for Keller&apos;s to join the Atlantis Fire platform.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Stella Black, President, Keller&apos;s Inc.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: PALMETTO FIRE SERVICES
          All blue background, logo on left, quote below
          ============================================================ */}
      <section className="w-full bg-[#E5EEF8]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row-reverse">
            {/* Right Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                SOUTH CAROLINA
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                Palmetto Fire Services
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                A trusted provider of fire alarm, security, and life safety solutions known for its hands-on approach and commitment to customer relationships.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[32px]">
                With more than 17 years of experience, Palmetto delivers comprehensive services including design, installation, inspection, monitoring, and maintenance of fire alarm and low-voltage systems. Their expertise spans fire alarm systems, mass notification, access control, video surveillance, and UL-listed central station monitoring. Known for professionalism, reliability, and responsive service, Palmetto has built a strong reputation across South Carolina. Now part of the Atlantis Fire platform, the company continues to expand its capabilities while maintaining the high standards and personal service its customers trust.
              </p>

              {/* VISIT SITE Button */}
              <Button href="https://pfsen.com/" variant="primary" size="md">
                VISIT SITE
              </Button>
            </div>

            {/* Left Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[475px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/PalmettoFireLogo.png"
                  alt="Palmetto Fire Services"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;Over 17 years, my family and our team have built Palmetto into a company our customers can trust, and a company the community could rely upon to deliver best-in-class fire alarm protection. We weren&apos;t in the market to join a bigger fire protection platform, but as I heard Patrick and the Atlantis Fire team&apos;s vision for how they support operators and companies and position them to grow, I knew I wanted Palmetto Fire to be part of Atlantis Fire Protection. I look forward to working with Patrick, Stella Black, Vince McCoy, Tony Thomas, Mike Jaggers and others at Atlantis Fire to build one of the best-run, fastest growing platforms in the fire protection industry.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Paul Brown, President and Founder of Palmetto Fire Services
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: ARMOR FIRE SERVICES
          All cream background, logo on right, quote below
          ============================================================ */}
      <section className="w-full bg-cream">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row">
            {/* Left Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                NORTH CAROLINA, SOUTH CAROLINA, VIRGINIA & GEORGIA
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                Armor Fire Services
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                A trusted provider of fire protection services focused on reliability, responsiveness, and customer care.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[32px]">
                Armor Fire Services is headquartered in Charlotte, North Carolina, and serves customers across the Southeast with a strong commitment to quality and service. The company specializes in the design, installation, and service of fire sprinkler systems, along with backflow prevention and underground piping inspection and repair, including camera diagnostics. With a hands-on approach and a customer-first mindset, Armor has built long-standing relationships with clients who rely on their team to protect people, property, and operations. Their addition to Atlantis Fire strengthens our shared commitment to service excellence and expands our capabilities across a growing Southeast footprint.
              </p>

              {/* VISIT SITE Button */}
              <Button href="https://www.armorfireservices.com/" variant="primary" size="md">
                VISIT SITE
              </Button>
            </div>

            {/* Right Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[425px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/AFP Armor LG.png"
                  alt="Armor Fire Services"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;Armor Fire Services has always been about taking care of our customers and standing behind our work. Joining Atlantis Fire allows the company to continue growing while staying true to the values we built it on. We&apos;re proud of what our team has accomplished and confident they are in great hands moving forward.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Mike Jaggers Jr., President at Armor Fire Services
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6B: AUSTIN MORGAN FIRE & SAFETY
          All blue background, logo on left, quote below
          ============================================================ */}
      <section className="w-full bg-[#E5EEF8]">
        <div className="max-w-[1440px] mx-auto">
          {/* Top Section: Logo and Content Side by Side */}
          <div className="flex flex-col lg:flex-row-reverse">
            {/* Right Content */}
            <div className="flex-1 p-[60px] lg:p-[80px]">
              {/* Location Label */}
              <p className="font-avenir font-bold text-navy text-[14px] uppercase tracking-wide mb-[16px]">
                NORTH TEXAS
              </p>

              {/* Company Name */}
              <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
                Austin Morgan Fire &amp; Safety, Inc.
              </h2>

              {/* Tagline */}
              <p className="body-palatino-18 text-black font-semibold mb-[24px]">
                A North Texas fire alarm specialist serving the Dallas–Fort Worth area since 1993.
              </p>

              {/* Body Text */}
              <p className="body-palatino-18 text-black mb-[24px]">
                Austin Morgan Fire installs fire alarm systems for new construction and helps property owners and facility managers keep existing systems in service through inspections, testing, repairs, and 24/7 monitoring. The team also provides portable fire extinguisher service and has worked with hotels, multifamily communities, schools, healthcare facilities, and commercial properties.
              </p>

              <p className="body-palatino-18 text-black mb-[32px]">
                Austin Morgan Fire brings more than three decades of fire alarm experience to the Atlantis Fire family and extends its presence into North Texas.
              </p>

              {/* VISIT SITE Button */}
              <Button href="https://www.austinmorganfire.com/" variant="primary" size="md">
                VISIT SITE
              </Button>
            </div>

            {/* Left Logo */}
            <div className="flex-1 flex items-center justify-center p-[60px] lg:p-[80px]">
              <div className="relative w-full max-w-[300px]" style={{ aspectRatio: '1/1' }}>
                <Image
                  src="/austin_morgan_logo.png"
                  alt="Austin Morgan Fire &amp; Safety"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Quote Section Below */}
          <div className="max-w-[1200px] mx-auto px-[60px] lg:px-[80px] pb-[60px] lg:pb-[80px]">
            <p className="font-serif italic text-navy text-[16px] leading-relaxed mb-[16px]">
              &quot;Austin Morgan has been serving customers in the Dallas-Fort Worth area since 1993, and I am incredibly proud of the business and relationships we have built over the years. Finding the right partner was important to me. I wanted to align with a company that understands this industry, values its people, and shares our commitment to taking care of customers.&quot;
            </p>
            <p className="font-avenir font-semibold text-navy text-[14px]">
              - Clint McKinney, President, Austin Morgan Fire &amp; Safety, Inc.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7: INTERESTED IN JOINING
          Centered CTA on cream background
          ============================================================ */}
      <section className="w-full bg-cream py-[80px]">
        <div className="max-w-[1000px] mx-auto px-[40px] text-center">
          <h2 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
            Interested in Joining the Atlantis Fire Family?
          </h2>
          <p className="body-palatino-18 text-black mb-[16px]">
            Atlantis Fire partners with strong fire protection companies that share our values and commitment to operational excellence.
          </p>
          <p className="body-palatino-18 text-black mb-[40px]">
            Contact us to start the conversation.
          </p>
          <a
            href="mailto:info@atlantisfire.com?subject=Inquiry from Atlantis Fire Website"
            className="inline-flex items-center justify-center h-[34px] px-[24px] bg-coral text-white font-semibold text-[14px] tracking-[0.5px] rounded-[2px] hover:bg-[#FF8C42] transition-colors duration-200 no-underline"
          >
            GET IN TOUCH
          </a>
        </div>
      </section>

      {/* ============================================================
          SECTION 8: ORANGE DECORATIVE IMAGE
          ============================================================ */}
      <section className="w-full">
        <div className="w-full relative" style={{ height: '180px' }}>
          <Image
            src="/orange_horizontal_bar.jpg"
            alt="Decorative background"
            fill
            className="object-cover"
          />
        </div>
      </section>
    </>
  )
}
