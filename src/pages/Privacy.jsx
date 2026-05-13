export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <p className="section-label">Legal</p>
      <h1 className="text-3xl font-bold text-navy-800 mb-8">Privacy Policy</h1>

      <div className="prose-clinical space-y-6">
        <h3>Overview</h3>
        <p>
          This website is designed with privacy as a core principle. We do not require account creation. There is no backend database. We do not intentionally collect or store personal health information.
        </p>

        <h3>Tracker data</h3>
        <p>
          Any data entered into the tracker tools on this website is intended to remain locally in your browser's in-memory state only. Tracker data is not transmitted to any server, stored in any database, or shared with any third party. Refreshing or closing the browser tab will clear tracker data. The print function sends your data only to your local device's print system — not to any external service.
        </p>

        <h3>What not to enter</h3>
        <p>
          Do not enter emergency symptoms, identifiable personal health information, Social Security numbers, financial information, or other sensitive data into any form on this site. This site does not currently use secure, HIPAA-compliant or otherwise healthcare-grade infrastructure. It is intended for general educational self-organization only.
        </p>

        <h3>Future changes</h3>
        <p>
          If third-party tools, email collection, analytics services, payment processors, or downloadable files are added in the future, this privacy policy will be updated before those features go live to reflect the relevant data practices and any controls available to users.
        </p>

        <h3>External links</h3>
        <p>
          This site links to external websites (journal articles, FDA pages, society resources). We are not responsible for the privacy practices of those external sites. Review each external site's own privacy policy.
        </p>

        <h3>Children</h3>
        <p>
          This website is intended for adults. It is not directed at individuals under 18. We do not knowingly collect information from minors.
        </p>

        <h3>Questions</h3>
        <p>
          Privacy questions can be directed to the contact information listed on this site when available.
        </p>

        <p className="text-sm text-slate-500">Last updated: May 2026</p>
      </div>
    </div>
  )
}
