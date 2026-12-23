import type { RequestHandler } from './$types';

export const prerender = true;

const SITE = 'https://devaraeko.com';

export const GET: RequestHandler = () => {
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<url>
		<loc>${SITE}/</loc>
	</url>
	<url>
		<loc>${SITE}/id</loc>
	</url>
</urlset>
`;

	return new Response(body, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
};
