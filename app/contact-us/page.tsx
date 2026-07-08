export const metadata = {
  title: "Contact Us | PikShows",
  description:
    "Contact PikShows for feedback, corrections, or questions about our informational APK guides."
};

export default function ContactPage() {
  return (
    <main className="legal-page">
      <h1>Contact Us</h1>
      <p>
        Have feedback, correction requests, or questions about our PikaShow APK
        guide? You can contact the PikShows editorial team.
      </p>
      <h2>Email</h2>
      <p>
        Send your message to: <a href="mailto:admin@pikshows.com">admin@pikshows.com</a>
      </p>
      <h2>Content Updates</h2>
      <p>
        If app details change, share the updated information and we will review
        the page for accuracy.
      </p>
    </main>
  );
}
