import { Link } from "react-router-dom";
import { LegalPage, Sec } from "../../components/legal/LegalPage";
import { LEGAL, hasAddress, hasPhone } from "../../data/legal";

export default function Grievance() {
  const g = LEGAL.grievanceOfficer;
  const o = LEGAL.operator;
  return (
    <LegalPage
      title="Grievance Redressal"
      intro="If something on this site troubles you, such as a comment, your data, or a purchase, tell me here. A real person reads every complaint."
    >
      <Sec title="Grievance Officer">
        <p>
          <strong>{g.name}</strong>, {g.designation}
          <br />
          Email: <a href={`mailto:${g.email}?subject=Grievance`}>{g.email}</a>
          {hasPhone() && (
            <>
              <br />
              Phone: {o.phone}
            </>
          )}
          {hasAddress() && (
            <>
              <br />
              Address: {o.address}
            </>
          )}
        </p>
      </Sec>

      <Sec title="How to complain">
        <ul>
          <li>Email the address above with the subject "Grievance".</li>
          <li>Tell me who you are (your name and the email on your account, if you have one), what happened, and a link to the page or comment if it is about content.</li>
          <li>You will get a reply with a reference.</li>
        </ul>
      </Sec>

      <Sec title="How fast I respond">
        <ul>
          <li>I acknowledge every complaint <strong>within 24 hours</strong>.</li>
          <li>Complaints about content are resolved <strong>within 15 days</strong>. Complaints about intimate images shared without consent, impersonation, and similar serious items are acted on <strong>within 24 to 72 hours</strong>.</li>
          <li>Complaints about a purchase (once paid features exist) are acknowledged within 48 hours and resolved within one month.</li>
          <li>Requests about your personal data are answered as quickly as I can, and in any case within the time the data protection law sets (currently up to 90 days).</li>
        </ul>
        <p>I will give reasons if I decide not to take an action.</p>
      </Sec>

      <Sec title="If you are not satisfied">
        <p>
          You can appeal a decision about content to the Grievance Appellate Committee set up by the Government of India (gac.gov.in) within 30 days. Data protection complaints can go to the Data Protection Board of India once it is operating. You may also approach a court or the consumer commission.
        </p>
      </Sec>

      <Sec title="Related">
        <p>
          <Link to="/terms">Terms of Use</Link> · <Link to="/privacy">Privacy Policy</Link> · <Link to="/refunds">Refunds</Link>
        </p>
      </Sec>
    </LegalPage>
  );
}
