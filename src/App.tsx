import { useRef } from 'react';
import { siteConfig } from '@/site.config';

function App() {
  const { appName, version, minMacOsVersion, dmgDownloadUrl, githubRepoUrl, contactEmail, tagline } = siteConfig;
  const confirmedRef = useRef(false);

  // Google Drive may return a confirmation page (virus-scan warning) instead of the file
  // for larger files. The fetch below follows that page, extracts the confirm token/uuid
  // and re-triggers the real download. If anything fails, the browser's default link
  // behavior takes over as a fallback.
  async function handleDownloadClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (confirmedRef.current) return;
    event.preventDefault();
    try {
      const response = await fetch(dmgDownloadUrl, { redirect: 'follow' });
      const html = await response.text();
      const isConfirmationPage = /<title>Google Drive - Virus scan warning<\/title>|confirm=|cancel_url/i.test(html);
      if (!isConfirmationPage) {
        confirmedRef.current = true;
        triggerDownload(dmgDownloadUrl);
        return;
      }
      const actionMatch = html.match(/action="([^"]*usercontent[^"]*)"/);
      const action = actionMatch ? actionMatch[1].replace(/&amp;/g, '&') : null;
      if (!action) throw new Error('Could not resolve Drive confirmation');
      const directUrl = new URL(action);
      const hiddenInputs = html.matchAll(/<input type="hidden" name="([^"]*)" value="([^"]*)"/g);
      for (const [, name, value] of hiddenInputs) {
        directUrl.searchParams.set(name, value);
      }
      confirmedRef.current = true;
      triggerDownload(directUrl.toString());
    } catch {
      triggerDownload(dmgDownloadUrl);
    }
  }

  function triggerDownload(url: string) {
    const link = document.createElement('a');
    link.href = url;
    // The download attribute can't rename cross-origin files, so the saved name comes
    // from Drive (ColliderStudio.dmg). Browsers that ignore it simply navigate, which
    // still lands on the file.
    link.download = 'ColliderStudio.dmg';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <div className="page">
      <header className="nav">
        <a href="/" className="nav__brand">{appName}</a>
        <nav className="nav__links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href={githubRepoUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <h1 className="hero__title">{appName}</h1>
          <p className="hero__subtitle">Explore the physics of particle collisions.</p>
          <p className="hero__description">
            A scientific environment for exploring particle accelerators, beam dynamics,
            relativistic physics, and collision events.
          </p>
          <a
            className="hero__button"
            href={dmgDownloadUrl}
            onClick={handleDownloadClick}
          >
            Download for Mac
          </a>
          <p className="hero__meta">
            macOS · Apple Silicon {minMacOsVersion ? `(${minMacOsVersion}+)` : ''}
          </p>
          <p className="hero__meta">Version {version}</p>
          <p className="hero__meta hero__meta--last">{tagline}</p>
        </section>

        <section id="about" className="about" aria-labelledby="about-heading">
          <h2 id="about-heading" className="about__heading">About</h2>
          <p className="about__text">
            {appName} is a scientific macOS application for simulating particle accelerators.
            It covers beam dynamics, collision physics, detector simulation, and scientific
            analysis in a single, focused environment.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p className="footer__brand">{appName}</p>
        <nav className="footer__links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <span aria-hidden="true">·</span>
          <a href={githubRepoUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${contactEmail}`}>Contact</a>
        </nav>
        <p className="footer__copyright">© 2026 {appName}</p>
      </footer>
    </div>
  );
}

export default App;
