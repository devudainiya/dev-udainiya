import { Link } from "react-router-dom";
import { LegalPage, Sec } from "../../components/legal/LegalPage";
import { LEGAL, courts } from "../../data/legal";

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={`These terms apply when you use ${LEGAL.siteUrl.replace("https://", "")} (the "Site"). They are the user agreement and rules for the Site under India's Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021. By using the Site you agree to them.`}
    >
      <Sec title="1. Using the Site">
        <p>You may read the Site freely. Some features (likes, saves, reading history, comments) need an account. Use the Site lawfully and do not try to break, overload or probe it, or to access other people's data.</p>
      </Sec>

      <Sec title="2. Accounts">
        <ul>
          <li>You must be <strong>18 or older</strong> to create an account.</li>
          <li>Give accurate details and keep your password safe. You are responsible for activity under your account.</li>
          <li>You may delete your account at any time from your account page. I may suspend or close accounts that break these terms.</li>
        </ul>
      </Sec>

      <Sec title="3. Content you post (comments)">
        <p>You keep ownership of what you write. By posting a comment you give me a free, non-exclusive licence to display it on the Site for as long as it is there. You are responsible for it, and you promise that you have the right to post it.</p>
      </Sec>

      <Sec title="4. Community rules">
        <p>Do not post content that:</p>
        <ul>
          <li>is unlawful, defamatory, obscene, pornographic, or invades someone's privacy;</li>
          <li>harasses, threatens, or promotes hatred or violence against a person or group, or insults on grounds such as religion, caste, gender or nationality;</li>
          <li>involves or sexualises children, or shares someone's intimate images without consent;</li>
          <li>impersonates another person, or deceives people about where a message comes from;</li>
          <li>infringes someone else's copyright, trademark or other rights;</li>
          <li>contains malware, spam, advertising or scams;</li>
          <li>threatens the unity, integrity, defence, security or sovereignty of India, public order, or friendly relations with other countries, or is otherwise prohibited by Indian law;</li>
          <li>knowingly spreads false or misleading information.</li>
        </ul>
        <p>Keep disagreement respectful. Argue with ideas, not people.</p>
      </Sec>

      <Sec title="5. Moderation and takedown">
        <p>
          Comments can be reported with the Report button. I may hide or remove content, and suspend accounts, that break these rules or that I am required by law, court or authority to remove. Complaints about content go to the <Link to="/grievance">Grievance Officer</Link>, who will acknowledge them within 24 hours and resolve them within the time the law allows. I keep account registration records for 180 days after an account is deleted, as the IT Rules require.
        </p>
      </Sec>

      <Sec title="6. My writing and the Site's content">
        <p>
          The essays, stories, poems, novels, designs and code on the Site belong to {LEGAL.operator.name} or the credited author unless stated otherwise, and are protected by copyright. You may read them, share links, and quote short extracts with credit. Please do not copy, republish, sell, or use them to train AI systems without written permission.
        </p>
      </Sec>

      <Sec title="7. Third-party links">
        <p>The Site links to other websites (for example Substack and Medium). I do not control them and am not responsible for their content or practices.</p>
      </Sec>

      <Sec title="8. Paid features">
        <p>
          Some features may become paid in future. Prices, what you get, and how to cancel will be shown before you pay, and the <Link to="/refunds">Refund and Cancellation Policy</Link> will apply.
        </p>
      </Sec>

      <Sec title="9. No guarantees">
        <p>
          The Site and its content are provided "as is". I try to keep it accurate and available but cannot promise it will be error-free or always online. Essays express opinions and are not professional, legal, financial or medical advice. To the extent the law allows, I am not liable for indirect or consequential losses from using the Site. Nothing here limits any right you have under law that cannot be limited.
        </p>
      </Sec>

      <Sec title="10. Privacy">
        <p>How I handle personal data is explained in the <Link to="/privacy">Privacy Policy</Link> and <Link to="/cookies">Cookie Policy</Link>.</p>
      </Sec>

      <Sec title="11. Changes">
        <p>I may update these terms. The date above shows the latest version, and I will tell account holders at least once a year about the current terms. Continuing to use the Site after a change means you accept it.</p>
      </Sec>

      <Sec title="12. Governing law">
        <p>These terms are governed by the laws of India. Disputes will be handled by {courts()}.</p>
      </Sec>

      <Sec title="13. Contact">
        <p>
          <a href={`mailto:${LEGAL.operator.email}`}>{LEGAL.operator.email}</a> · <Link to="/grievance">Grievance page</Link>
        </p>
      </Sec>
    </LegalPage>
  );
}
