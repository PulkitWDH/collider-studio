/**
 * Collider Studio — site configuration.
 *
 * This is the single place to update when a new version ships:
 * bump `version` and point `dmgDownloadUrl` at the new release asset.
 * Nothing else in the site needs to change.
 */
export const siteConfig = {
  appName: 'Collider Studio',
  version: '1.0',
  /** Minimum macOS version, shown under the download button (e.g. '13.0'). Update when confirmed. */
  minMacOsVersion: '13.0',
  /**
   * Direct-download link for ColliderStudio.dmg, built from the Google Drive file ID:
   * https://drive.google.com/uc?export=download&id=<FILE_ID>
   * When a new version ships, upload the new DMG to Drive and replace the file ID below.
   */
  dmgDownloadUrl:
    'https://drive.google.com/uc?export=download&id=18oSlS00bFlktgeBYigs5LsMM_6G-zFlK',
  githubRepoUrl: 'https://github.com/collider-studio/collider-studio',
  contactEmail: 'hello@collider.studio',
  /**
   * Description under the download button, before the version line.
   * The min-macOS and version lines are appended automatically from the fields above.
   */
  tagline: 'Scientific particle accelerator and collider simulation software.',
} as const;
