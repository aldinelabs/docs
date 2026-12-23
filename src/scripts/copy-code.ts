/** Gives every code block in long-form text a copy button. The labels are on the body, in the page's language. */
const icon = (paths: string) =>
	`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const copyIcon = icon('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>');
const doneIcon = icon('<path d="M20 6 9 17l-5-5"/>');

const { copyLabel = '', copiedLabel = '' } = document.body.dataset;

for (const pre of document.querySelectorAll<HTMLPreElement>('.prose pre')) {
	const block = document.createElement('div');
	block.className = 'code-block';
	pre.replaceWith(block);
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'code-copy';
	block.append(pre, button);

	const show = (html: string, label: string) => {
		button.innerHTML = html;
		button.setAttribute('aria-label', label);
		button.title = label;
	};
	show(copyIcon, copyLabel);

	let timer: number | undefined;
	button.addEventListener('click', async () => {
		try {
			await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
		} catch {
			return;
		}
		show(doneIcon, copiedLabel);
		clearTimeout(timer);
		timer = window.setTimeout(() => show(copyIcon, copyLabel), 1800);
	});
}
