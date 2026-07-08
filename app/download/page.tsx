const checks = [
  "Confirm that the APK file name and version look correct before opening it.",
  "Scan the APK with your phone security app or a trusted scanner.",
  "Allow unknown-source install only for the browser or file manager you use.",
  "Turn the unknown-source permission off again after installation.",
  "Avoid mirror buttons, popups, and files with unusual names or extensions."
];

const details = [
  ["App", "PikaShow APK"],
  ["Version", "v94"],
  ["File Type", "APK"],
  ["Platform", "Android"],
  ["Updated", "July 8, 2026"]
];

export const metadata = {
  title: "Download PikaShow APK Latest v94 for Android 2026 | PikShows",
  description:
    "Download PikaShow APK latest v94 for Android with file details, safe install checks, Android setup steps, and APK safety notes."
};

export default function DownloadPage() {
  return (
    <main>
      <section className="download-page-hero">
        <h1>PikaShow APK Download Latest v94 for Android 2026</h1>
        <p>
          Use this page to access the PikaShow APK download information, safety
          checks, and Android installation notes. Always install APK files
          carefully and use legal content sources in your region.
        </p>
        <a className="download-btn" href="/downloads/pikshows-latest.apk">
          Download APK File
        </a>
      </section>

      <article className="article-wrap">
        <section className="black-section">
          <h2>APK File Information</h2>
          <div className="info-table">
            {details.map(([label, value]) => (
              <div key={label}>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="black-section">
          <h2>Before You Install</h2>
          <p>
            APK files are installed outside normal app stores, so users should
            be careful. This PikaShow APK download page keeps the steps simple
            and avoids fake multiple-button layouts.
          </p>
          <ul className="safe-list">
            {checks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </section>

        <section className="black-section">
          <h2>Installation Steps</h2>
          <ol className="steps-list">
            <li>Tap the download button and wait for the APK file to finish.</li>
            <li>Open the downloaded file from your Android file manager.</li>
            <li>Allow installation permission only if Android asks for it.</li>
            <li>Install the app, open it, and review app permissions.</li>
          </ol>
        </section>
      </article>
    </main>
  );
}
