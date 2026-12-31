export const ORG_NAME = 'Aldine Labs';
export const CONTACT = {
	github: 'https://github.com/aldinelabs',
	x: 'https://x.com/aldinelabs',
	email: 'inbound@aldine.cn',
};
/** The main site. Brand files stay there; this repository does not ship them. */
export const MAIN_URL = 'https://aldine.cn';

/** Octavo is on a site of its own; the main site does not serve it. */
export const OCTAVO_SITE_URL = 'https://aldinelabs.com';
export const BRAND = {
	logoOnLight: `${MAIN_URL}/brand/logo-dark.svg`,
	logoOnDark: `${MAIN_URL}/brand/logo-light.svg`,
	iconLight: `${MAIN_URL}/favicon.svg`,
	iconDark: `${MAIN_URL}/brand/favicon-dark.svg`,
	share: `${MAIN_URL}/brand/share-light.png`,
};
/** Aldine Account. Its account page sends a signed-out visitor to sign in. */
export const ACCOUNT_URL = 'https://account.aldine.cn';
/**
 * The flags of Aldine Account that pages anyone can read follow, each as its default is. Parts of the documentation are
 * behind one (see components/Flags.astro), so that switching it there changes the site without a deploy.
 */
export const FEATURES_URL = `${import.meta.env.PUBLIC_ACCOUNT_URL || ACCOUNT_URL}/api/features/public`;
/** ICP filing number, shown in the footer and linked to the MIIT filing system. */
export const ICP = { number: '沪ICP备2026052918号', href: 'https://beian.miit.gov.cn/' };
/** Where a page's `source` is edited. */
export const EDIT_URL = 'https://github.com/aldinelabs/docs/edit/main';
