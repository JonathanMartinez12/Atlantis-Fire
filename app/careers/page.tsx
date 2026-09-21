import type { Metadata } from 'next'
import Image from 'next/image'
import Script from 'next/script'

export const metadata: Metadata = {
  title: 'Careers | Atlantis Fire Protection',
  description:
    'Explore career opportunities with Atlantis Fire Protection and our family of fire protection companies across the Southeastern United States.',
  openGraph: {
    title: 'Careers | Atlantis Fire Protection',
    description:
      'Explore career opportunities with Atlantis Fire Protection and our family of fire protection companies.',
    url: 'https://atlantisfire.com/careers',
  },
}

export default function CareersPage() {
  return (
    <>
      {/* ============================================================
          SECTION 1: HERO
          Cream background with centered headline
          ============================================================ */}
      <section className="w-full bg-cream py-[80px]">
        <div className="max-w-[1200px] mx-auto px-[40px] lg:px-[80px] text-center">
          {/* Label */}
          <p className="label-text text-navy mb-[16px]">JOIN OUR TEAM</p>

          {/* Heading */}
          <h1 className="font-serif text-navy text-[36px] md:text-[42px] lg:text-[48px] leading-tight mb-[24px]">
            Careers
          </h1>

          {/* Body */}
          <p className="body-palatino-18 text-black max-w-[900px] mx-auto mb-[24px]">
            Atlantis Fire Protection and our family of companies are always looking
            for talented people who share our commitment to safety, quality, and
            operational excellence. Explore our current openings below.
          </p>

          <p className="body-palatino-18 text-black max-w-[900px] mx-auto">
            If you don&apos;t see an opening that matches your experience, we&apos;d
            still love to hear from you as we&apos;re continually hiring for our
            growing team. Send your resume to{' '}
            <a
              href="mailto:HR@AtlantisFire.com?subject=Resume Submission - Atlantis Fire Careers"
              className="text-coral hover:underline"
            >
              HR@AtlantisFire.com
            </a>
            , and let us know you&apos;d like to join the Atlantis family.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: RIPPLING JOB BOARD
          White background — job listings are loaded from Rippling
          ============================================================ */}
      <section className="w-full bg-white py-[80px]">
        <div className="max-w-[1000px] mx-auto px-[40px] lg:px-[80px]">
          {/* Rippling Recruiting job board mounts here */}
          <div
            id="rr-job-board"
            data-job-board-id="atlantisfirecareers"
            style={{ minHeight: '300px' }}
          />

          {/* Rippling Recruiting embed script */}
          <Script
            src="https://static-assets.ripplingcdn.com/ats/embeds/job-board.v1.js"
            strategy="afterInteractive"
          />
        </div>
      </section>

      {/* ============================================================
          SECTION 3: CTA
          Navy background — fallback for candidates with questions
          ============================================================ */}
      <section className="w-full bg-navy py-[80px]">
        <div className="max-w-[1000px] mx-auto px-[40px] text-center">
          <h2 className="font-serif text-white text-[32px] md:text-[36px] lg:text-[42px] leading-tight mb-[24px]">
            Don&apos;t See the Right Role?
          </h2>
          <p className="body-palatino-18 text-white mb-[40px]">
            We&apos;re always interested in connecting with great people. Reach out
            and tell us about yourself.
          </p>
          <a
            href="mailto:info@atlantisfire.com?subject=Career Inquiry from Atlantis Fire Website"
            className="inline-flex items-center justify-center h-[40px] px-[32px] bg-coral text-white font-semibold text-[14px] tracking-[0.5px] rounded-[2px] hover:bg-[#FF8C42] transition-colors duration-200 no-underline"
          >
            GET IN TOUCH
          </a>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: DECORATIVE FOOTER
          Orange horizontal bar image
          ============================================================ */}
      <section className="w-full">
        <div className="w-full relative" style={{ height: '180px' }}>
          <Image
            src="/orange_horizontal_bar.jpg"
            alt="Decorative footer"
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>
      </section>
    </>
  )
}
