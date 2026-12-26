import { Link } from "react-router-dom";
import { LegalPage, Sec, Table } from "../../components/legal/LegalPage";
import { LEGAL, hasAddress, hasPhone } from "../../data/legal";
import { openConsentSettings } from "../../lib/consent";

export default function Privacy() {
  const o = LEGAL.operator;
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This explains what personal data ${LEGAL.siteName} (${LEGAL.siteUrl.replace("https://", "")}) collects, why, who sees it, how long it is kept, and what you can do about it. It is written to follow India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 and its rules.`}
    >
      <Sec title="1. Who is responsible">
        <p>
          This website is run by <strong>{o.name}</strong>, {o.description}. For privacy matters I am the data fiduciary (the person who decides why and how your data is used).
        </p>
        <p>
          Email: <a href={`mailto:${o.email}`}>{o.email}</a>
          {hasPhone() && <> · Phone: {o.phone}</>}
          {hasAddress() && <> · Address: {o.address}</>}
        </p>
      </Sec>

      <Sec title="2. What I collect, and why">
        <Table
          head={["What", "When", "Why", "Basis"]}
          rows={[
            ["Email, password (stored only as a one-way hash), display name", "You create an account", "To let you sign in, and to show your name beside your comments", "Your consent"],
            ["Terms version and the time you agreed; whether you confirmed you are 18+", "You create an account", "To keep a record of your consent", "Your consent / legal obligation"],
            ["Likes, saved posts, reading history (up to the latest 500 pieces)", "You use those features while signed in", "To give you the feature and show it back to you", "Your consent"],
            ["Comments you write, and the time they were posted", "You post a comment", "To publish your comment. Comments are public.", "Your consent"],
            ["Reports you file about a comment", "You report a comment", "To review the comment", "Legitimate use"],
            ["Email address", "You join the newsletter", "To send you news about my writing", "Your consent"],
            ["Name, email and message", "You use the contact form", "To reply to you", "Your consent"],
            ["Basic technical data (IP address, browser, pages requested)", "Every visit, in hosting and security logs", "To deliver the site, keep it secure and fix faults", "Legitimate use / security"],
            ["Anonymous usage statistics (Google Analytics)", "Only if you click \"Accept analytics\"", "To learn which pages are read", "Your consent"],
          ]}
        />
        <p>I do not ask for, and do not collect, payment card or UPI details on this site. I do not sell your data and do not use it for advertising.</p>
      </Sec>

      <Sec title="3. Cookies and similar storage">
        <p>
          Details are in the <Link to="/cookies">Cookie Policy</Link>. You can change your analytics choice at any time:{" "}
          <button type="button" onClick={openConsentSettings} className="text-brand-gold underline underline-offset-4">
            open cookie settings
          </button>
          .
        </p>
      </Sec>

      <Sec title="4. Who else handles your data">
        <p>I use these service providers to run the site. They process data only on my instructions, to provide their service.</p>
        <Table
          head={["Provider", "What for", "Where"]}
          rows={[
            ["Supabase", "Database and sign-in (accounts, likes, saves, history, comments, newsletter, contact messages)", "Singapore"],
            ["Vercel", "Hosting and delivery of the website", "Global network"],
            ["Resend (with Amazon SES)", "Sending account emails such as confirmations and password resets", "United States"],
            ["Google Analytics", "Anonymous statistics, only with your consent", "Global"],
            ["Google Fonts", "Loads the typefaces used on the site, so Google receives your IP address when a page loads", "Global"],
          ]}
        />
        <p>
          Because some providers are outside India, your data may be processed abroad. I do not transfer it to any country the Government of India has restricted. I may also disclose data if the law or a court or authority requires it.
        </p>
        <p>Links to other sites (Substack, Medium, LinkedIn, GitHub) lead to services with their own privacy policies.</p>
      </Sec>

      <Sec title="5. How long I keep it">
        <ul>
          <li>Account, likes, saves, history and comments: until you delete your account or ask me to remove them.</li>
          <li>Reading history: the most recent {LEGAL.retention.historyEntriesMax} items only. You can clear it at any time.</li>
          <li>Newsletter email: until you ask to be removed.</li>
          <li>Contact messages: up to {LEGAL.retention.contactMessagesMonths} months after the conversation ends.</li>
          <li>Hosting and security logs: for the short period set by the hosting provider, and as long as the law requires for security records.</li>
        </ul>
      </Sec>

      <Sec title="6. Your rights">
        <ul>
          <li><strong>Access:</strong> download everything linked to your account from <Link to="/account">your account page</Link> (Profile, then Download my data).</li>
          <li><strong>Correction:</strong> change your display name on the same page, or ask me to fix anything else.</li>
          <li><strong>Erasure:</strong> delete your account on the same page. That permanently removes your profile, likes, saves, history and comments.</li>
          <li><strong>Withdraw consent:</strong> change your cookie choice any time, unsubscribe from the newsletter by emailing me, or delete your account.</li>
          <li><strong>Grievance:</strong> use the <Link to="/grievance">Grievance page</Link>. If you are not satisfied you may complain to the Data Protection Board of India once it is operating.</li>
          <li><strong>Nominate someone</strong> to exercise these rights for you if you die or become unable to: tell me by email.</li>
        </ul>
      </Sec>

      <Sec title="7. Children">
        <p>
          Accounts are for people aged <strong>18 or over</strong>. I do not knowingly collect data from anyone younger. You can read the website without an account at any age. If you believe a child has made an account, email me and I will delete it.
        </p>
      </Sec>

      <Sec title="8. Security">
        <p>
          Connections use HTTPS. Passwords are stored only as hashes. The database enforces row-level security, so one person cannot read another person's likes, saves or history. No system is perfectly secure; if a breach affects your data I will tell you and the authorities as the law requires.
        </p>
      </Sec>

      <Sec title="9. Changes to this policy">
        <p>I will update this page when things change and will tell account holders at least once a year about the current Terms and this Policy. The date at the top shows the latest version.</p>
      </Sec>

      <Sec title="10. Contact">
        <p>
          Questions or requests: <a href={`mailto:${o.email}`}>{o.email}</a>. Formal complaints: <Link to="/grievance">Grievance page</Link>.
        </p>
      </Sec>
    </LegalPage>
  );
}
