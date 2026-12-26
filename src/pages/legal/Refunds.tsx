import { Link } from "react-router-dom";
import { LegalPage, Sec } from "../../components/legal/LegalPage";
import { LEGAL } from "../../data/legal";

export default function Refunds() {
  const r = LEGAL.refunds;
  return (
    <LegalPage
      title="Refunds and Cancellation"
      intro={
        r.paidFeaturesLive
          ? "This policy applies to anything you pay for on this site."
          : "Everything on this site is currently free, so nothing can be bought yet. This policy is published in advance and will apply to any paid feature the moment one launches."
      }
    >
      <Sec title="What you are buying">
        <p>Paid features are digital: access to content or features on this website. They are delivered instantly or as described on the page where you buy them. Nothing is shipped, so there is no shipping or delivery charge.</p>
      </Sec>

      <Sec title="Prices and payment">
        <p>The full price in Indian rupees (including any taxes) is shown before you pay. Payments are processed by a licensed payment gateway. I never see or store your card, UPI or bank details.</p>
      </Sec>

      <Sec title="Cancelling">
        <p>For subscriptions, you can cancel at any time from your account page or by emailing me. You keep access until the end of the period you have paid for, and you will not be charged again.</p>
      </Sec>

      <Sec title="Refunds">
        <ul>
          <li>If you ask within <strong>{r.windowDays} days</strong> of paying and have not made substantial use of the paid feature, I will refund the full amount.</li>
          <li>If you were charged twice, charged the wrong amount, or the feature did not work as described and I cannot fix it, I will refund the affected amount whatever the time.</li>
          <li>Approved refunds go back to the original payment method within <strong>{r.processingDays}</strong> of approval. Your bank may take a little longer to show it.</li>
        </ul>
      </Sec>

      <Sec title="How to ask">
        <p>
          Email <a href={`mailto:${LEGAL.operator.email}?subject=Refund request`}>{LEGAL.operator.email}</a> from the address you used to pay, with the date and amount. I reply within 48 hours. If we cannot agree, use the <Link to="/grievance">Grievance page</Link>.
        </p>
      </Sec>
    </LegalPage>
  );
}
