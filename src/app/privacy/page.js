const sections = [
  {
    title: 'Information We Collect',
    paragraphs: [
      `When you request a quote, submit a booking request, or contact us,
      we collect the information you provide. This may include your name,
      email address, phone number, pickup and drop-off locations, travel
      dates and times, passenger count, selected vehicle or package,
      flight details, and additional instructions.`,
      `Please do not include payment card numbers or other sensitive
      information in booking notes or ordinary email.`,
    ],
  },
  {
    title: 'How We Use Your Information',
    paragraphs: [
      `We use your information to respond to questions, prepare quotes,
      arrange transportation, coordinate pickups and drop-offs, and
      communicate with you about your requested service.`,
    ],
  },
  {
    title: 'Location and Address Suggestions',
    paragraphs: [
      `If you choose to allow location access, we use your device’s
      location to help suggest nearby pickup locations. You can decline
      the request and enter an address manually. You can also change
      location permissions in your browser settings.`,
      `Our address search uses Geoapify. Address text entered into the
      search field, and location coordinates when used to provide nearby
      suggestions, are sent to Geoapify to return relevant results.`,
    ],
  },
  {
    title: 'Booking Forms and Email',
    paragraphs: [
      `Booking requests and messages are processed through
      [INSERT THE BOOKING FORM AND/OR EMAIL PROVIDERS YOU USE].
      These providers process submitted information to deliver and
      store your request for Elite Limousine.`,
      `If you follow a link to a form hosted by another provider, that
      provider’s privacy policy also applies to your use of its service.`,
    ],
  },
  {
    title: 'How We Share Information',
    paragraphs: [
      `We share information as needed with staff and drivers involved
      in arranging and providing your transportation, and with service
      providers that support our website and booking communications.`,
      `We may also disclose information when required by law or when
      reasonably necessary to protect legal rights or the safety of
      customers, staff, or others.`,
      `[CONFIRM WHETHER PERSONAL INFORMATION IS SOLD, SHARED FOR
      TARGETED ADVERTISING, OR USED FOR MARKETING, AND DESCRIBE ANY
      SUCH PRACTICES HERE.]`,
    ],
  },
  {
    title: 'Website Data, Cookies, and Tracking',
    paragraphs: [
      `[DESCRIBE WHAT YOUR HOSTING PROVIDER, ANALYTICS TOOLS, AND
      EMBEDDED SERVICES COLLECT, SUCH AS IP ADDRESSES, DEVICE DATA,
      USAGE DATA, OR COOKIES. REMOVE SERVICES YOU DO NOT USE.]`,
      `[STATE WHETHER THIRD PARTIES COLLECT INFORMATION ABOUT
      VISITORS’ ACTIVITIES OVER TIME AND ACROSS OTHER WEBSITES,
      AND HOW YOUR WEBSITE RESPONDS TO DO NOT TRACK SIGNALS.]`,
    ],
  },
  {
    title: 'Information Retention and Security',
    paragraphs: [
      `Booking and contact information is retained for
      [INSERT YOUR RETENTION PERIOD OR THE CRITERIA USED TO DETERMINE
      HOW LONG RECORDS ARE KEPT].`,
      `No method of transmitting or storing information electronically
      is completely secure. Please contact us by phone if you are
      unsure whether particular information should be sent online.`,
    ],
  },
  {
    title: 'Access, Corrections, and Deletion Requests',
    paragraphs: [
      `To ask about your personal information or request a correction
      or deletion, contact us using the phone number below. We may
      need to verify your identity before handling your request.`,
      `Some records may need to be retained for legal or business
      obligations. We will explain any limitations that apply to
      your request.`,
    ],
  },
  {
    title: 'Changes to This Policy',
    paragraphs: [
      `We will post updates to this policy on this page and change
      the effective date. If additional notice is required by
      applicable law, we will provide it.`,
    ],
  },
]

export default function Privacy() {
  return (
    <main className="bg-[#F8F7F4] px-12 pb-24 pt-24 text-primary-dark">
      <div className="mx-auto max-w-4xl">
        <p className="mb-6 text-xs uppercase tracking-[0.25em] text-primary">Elite Limousine</p>

        <h1 className="font-serif text-7xl leading-tight">Privacy Policy</h1>

        <p className="mt-6 text-sm text-slate-500">Effective date: December 8, 2026</p>

        <p className="mt-8 text-lg leading-8 text-slate-600">
          This policy explains how Elite Limousine collects, uses, and shares personal information when you use our
          website, request transportation, or contact us.
        </p>

        <div className="mt-12">
          {sections.map((section) => (
            <section key={section.title} className="border-t border-divider py-8">
              <h2 className="mb-4 font-serif text-3xl">{section.title}</h2>

              <div className="space-y-4 leading-8 text-slate-600">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="border-t border-divider pt-8">
            <h2 className="mb-4 font-serif text-3xl">Contact Us</h2>

            <p className="leading-8 text-slate-600">
              For questions about this policy or your personal information, contact Elite Limousine at{' '}
              <a href="tel:5308935466" className="font-medium text-primary hover:underline">
                530-893-LIMO (5466)
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
