import { expect, test } from '@playwright/test';

test('a visitor can navigate through the site map to a blog post', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1, name: 'Hi! 👋' })).toBeVisible();

	await page.getByRole('navigation').getByRole('link', { name: 'Whoami', exact: true }).click();
	await expect(page).toHaveURL(/\/whoami\/?$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Whoami' })).toBeVisible();

	await page.getByRole('link', { name: 'Blog', exact: true }).click();
	await expect(page).toHaveURL(/\/blog\/?$/);

	const post = page.getByRole('main').getByRole('link', { name: /Matt Pocock's AI Coding Crash Course/ });
	const title = await post.getByRole('heading').innerText();
	await post.click();

	await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
		'content',
		/matt-pocock-ai-coding-crash-course/,
	);
});

test('a visitor can load the inline images in Can a skill change the team?', async ({ page }) => {
	await page.goto('/blog/can-a-skill-change-the-team/');

	const images = page.getByRole('article').getByRole('img');
	await expect(images).toHaveCount(3);
	for (const image of await images.all()) {
		await image.scrollIntoViewIfNeeded();
		await image.evaluate((element: HTMLImageElement) => element.decode());
	}
});
