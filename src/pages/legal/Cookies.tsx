import { Link } from "react-router-dom";
import { LegalPage, Sec, Table } from "../../components/legal/LegalPage";
import { getConsent, openConsentSettings } from "../../lib/consent";

export default function Cookies() {
  const c = getConsent();
  return (
    <LegalPage
      title="Cookie Policy"
      intro="Cookies and similar browser storage are small pieces of data kept on your device. This page lists exactly what this website uses."
    >
      <Sec title="Your choice">
        <p>
          Analytics is currently <strong>{c === null ? "not decided" : c.analytics ? "on" : "off"}</strong>.{" "}
          <button type="button" onClick={openConsentSettings} className="text-brand-gold underline underline-offset-4">
            Change your choice
          </button>
          . Essential storage cannot be switched off because the site needs it to work.
        </p>
      </Sec>

      <Sec title="What is used">
        <Table
          head={["Name", "Type", "Purpose", "Lasts"]}
          rows={[
            ["du-auth", "Essential (local storage)", "Keeps you signed in", "Until you sign out"],
            ["du-consent", "Essential (local storage)", "Remembers your cookie choice", "Until you clear it"],
            ["du-loader-seen", "Essential (session storage)", "Skips the intro animation after the first view", "Until you close the tab"],
            ["Site cache (service worker)", "Essential", "Lets the site load faster and work offline", "Until updated"],
            ["_ga, _ga_*", "Analytics (cookie), only with consent", "Google Analytics: counts visits and pages anonymously", "Up to 2 years"],
          ]}
        />
        <p>No advertising or social-media tracking cookies are used.</p>
      </Sec>

      <Sec title="Third parties">
        <p>
          Google Fonts loads typefaces from Google's servers, which means Google receives your IP address when a page loads. Google Analytics is loaded only if you accept analytics. More in the <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </Sec>

      <Sec title="Clearing it yourself">
        <p>You can delete all of this in your browser settings. Doing so will sign you out and make the site ask for your cookie choice again.</p>
      </Sec>
    </LegalPage>
  );
}
