export const metadata = {
  title: "Privacy Policy | PikShows",
  description:
    "Read the PikShows privacy policy, including what information this informational APK guide may collect and how users can contact us."
};

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <h1>Privacy Policy</h1>
      <p>
        PikShows.com is an informational website. We do not own PikaShow and we
        do not ask users to submit sensitive personal data to read our guides.
      </p>
      <h2>Information We May Collect</h2>
      <p>
        Basic analytics, browser information, device type, and pages visited may
        be used to improve website performance and user experience.
      </p>
      <h2>Cookies</h2>
      <p>
        Cookies may be used for analytics, security, and remembering basic site
        preferences. You can disable cookies in your browser settings.
      </p>
      <h2>Contact</h2>
      <p>
        For privacy questions, visit our <a href="/contact-us">contact page</a>.
      </p>
    </main>
  );
}
