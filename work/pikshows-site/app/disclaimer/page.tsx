export const metadata = {
  title: "Disclaimer | PikShows",
  description:
    "PikShows disclaimer explaining that this website is an informational APK guide and is not affiliated with PikaShow."
};

export default function DisclaimerPage() {
  return (
    <main className="legal-page">
      <h1>Disclaimer</h1>
      <p>
        PikShows.com is an independent informational APK guide. We are not the
        official owner, developer, or publisher of PikaShow.
      </p>
      <h2>Content and Copyright</h2>
      <p>
        Users should access only content they are legally allowed to watch. We
        encourage respecting copyright rules and using official sources when
        available.
      </p>
      <h2>APK Safety</h2>
      <p>
        APK installation is done at the user&apos;s own risk. Always scan files,
        review permissions, and download software carefully.
      </p>
    </main>
  );
}
