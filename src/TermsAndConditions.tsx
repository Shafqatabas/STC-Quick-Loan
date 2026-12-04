export default function TermsAndConditions({ onBack, onPrivacy }: { onBack: () => void; onPrivacy: () => void }) {
  return <article className="legalContent">
    <p className="eyebrow">IMPORTANT INFORMATION</p>
    <h1>Terms &amp; Conditions</h1>
    <p className="legalUpdated">Last updated: 4 December 2026</p>
    <p>These terms govern your use of the STC Quick Loan application website and submission of an application or enquiry. By using the website, you agree to these terms. If you do not agree, do not submit an application.</p>

    <h2>1. Service and lender identity</h2>
    <p>“STC Quick Loan” is the service name displayed on this website. It must not be interpreted as proof that the website is operated by, affiliated with or endorsed by any bank, telecom operator, government body or licensed financial institution. The responsible legal operator and any actual lender/finance provider must be identified in the final offer and customer agreement. No loan should be advertised or disbursed unless the responsible provider is legally authorized to offer it in the relevant jurisdiction.</p>

    <h2>2. Submitting an application does not mean approval</h2>
    <p>Submitting the form is only a request for review. It is not a loan approval, promise to lend, credit commitment, offer, or signed finance agreement. Every application may be:</p>
    <ul>
      <li><b>Pending:</b> received and awaiting review.</li>
      <li><b>Under review:</b> being checked or awaiting verification/additional information.</li>
      <li><b>Approved:</b> the application has passed the relevant review stage, subject to any final checks, offer documents and signed agreement.</li>
      <li><b>Rejected:</b> the application has not been accepted. No loan will be provided on the basis of that application.</li>
    </ul>
    <p>The operator or lender may approve, decline, pause or request further information in accordance with its lawful criteria. A displayed status is not a substitute for a formal written offer and executed agreement.</p>

    <h2>3. General eligibility and review factors</h2>
    <p>Eligibility requirements depend on the actual lender, product, jurisdiction and applicable regulations. Depending on the product, review may consider:</p>
    <ul>
      <li>Valid identity and residency documentation, including Iqama validity where relevant.</li>
      <li>Age and legal capacity to enter into a finance agreement.</li>
      <li>Employment status, employer or income source, and verifiable monthly income.</li>
      <li>Requested amount, affordability, existing financial commitments and repayment capacity.</li>
      <li>Identity checks, document authenticity, credit information where lawfully available, fraud checks and the lender’s internal risk criteria.</li>
      <li>Any additional documents or conditions lawfully required by the actual finance provider.</li>
    </ul>
    <p>These are general review factors, not a promise that meeting them guarantees approval. This website does not publish a guaranteed minimum salary, guaranteed maximum amount or guaranteed approval threshold. The lender’s current written criteria and applicable law control.</p>

    <h2>4. Information you provide</h2>
    <p>You confirm that the information you submit is accurate, current and belongs to you or that you are legally authorized to provide it. You agree to update the operator if material information changes during review. False, incomplete, misleading or unauthorized information may result in delay, rejection or further lawful action.</p>

    <h2>5. Indicative rate and financial terms</h2>
    <p>The website may display an indicative interest rate of 2% yearly. This is illustrative only and is not a personalized quote, APR disclosure, final profit/interest rate, fee schedule or binding offer. The actual rate, calculation method, total repayment, instalment schedule, fees, charges, late-payment consequences, early settlement rules and any other terms must be provided by the responsible lender in formal documents before you accept or sign. Do not rely on the indicative figure as the final cost of borrowing.</p>

    <h2>6. Verification and contact</h2>
    <p>You authorize the operator and the actual finance provider, where lawfully permitted and necessary for your request, to contact you using the mobile number you provide, request supporting documents, and perform identity, income and eligibility checks. Any credit-bureau inquiry or disclosure must have the required legal basis and notices/consents.</p>

    <h2>7. Data protection</h2>
    <p>Your personal information is handled as described in the <button className="inlineLegal" onClick={onPrivacy}>Privacy Policy</button>. The current system stores application records in Supabase in the Mumbai, India region; the Iqama number is encrypted before database storage. A limited application summary (name, mobile, requested amount and monthly income) is sent to a private Telegram channel for internal notification; the Iqama number is not sent to Telegram. Only the authorized administrator account is permitted to access the admin dashboard. Please read the Privacy Policy before submitting.</p>

    <h2>8. No fees through this website</h2>
    <p>Do not pay any person or account claiming that payment will guarantee approval, increase your chances or release a loan unless the responsible lender has independently confirmed the fee and payment instructions in official written documentation. No application submission fee or advance payment should be assumed from this website.</p>

    <h2>9. Website use and availability</h2>
    <p>You must not misuse the website, submit malicious content, attempt unauthorized access, interfere with the service or impersonate another person. The website may be updated, suspended or made unavailable for maintenance, security or operational reasons. We do not guarantee uninterrupted availability or error-free operation.</p>

    <h2>10. Decisions and liability</h2>
    <p>Application decisions are made by the responsible operator/lender under its applicable policies and law. Nothing on this website is financial, legal or tax advice. To the extent permitted by applicable law, the operator is not responsible for losses arising from inaccurate information supplied by an applicant, third-party service outages, or reliance on an indicative website statement instead of formal finance documents. Nothing in these terms excludes liability that cannot lawfully be excluded.</p>

    <h2>11. Changes and governing law</h2>
    <p>These terms may be updated by publishing a revised version with a new date. The governing law, dispute forum and responsible operator’s legal details must be expressly stated in the final customer agreement by the actual legal entity. Nothing here chooses a governing law or court where the responsible entity has not yet been identified.</p>

    <h2>12. Contact and legal notices</h2>
    <p>Before accepting live applications, the operator must publish its full legal name, registered address, customer-support contact, privacy contact and the identity/licensing details of the actual finance provider. Do not treat the service name alone as those legal details.</p>
    <p className="legalNotice">Important: These are operational website terms and a draft customer notice, not a legal opinion. The responsible operator and lender must have a Saudi/local legal review, confirm licensing and product terms, and complete the missing legal identity and contact details before collecting real applicant data or offering finance.</p>
    <button className="secondary" onClick={onBack}>Back to application</button>
  </article>;
}