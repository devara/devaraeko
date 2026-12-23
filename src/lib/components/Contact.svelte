<script lang="ts">
	import { asset } from '$app/paths';
	import { reveal } from '#lib/attachments.js';
	import { onDestroy } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { profile, type Locale, type ProfileContent } from '#lib/data/content.js';
	import Icon from './Icon.svelte';

	let { t, locale }: { t: ProfileContent; locale: Locale } = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	onDestroy(() => clearTimeout(timer));

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.links.email);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 1800);
		} catch {
			window.location.href = `mailto:${profile.links.email}`;
		}
	}
</script>

<section id="contact" class="relative mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-28">
	<div data-reveal {@attach reveal()}>
		<div
			class="rounded-[2rem] bg-gradient-to-br from-accent/60 via-accent-2/25 to-accent-3/50 p-px shadow-[0_30px_100px_-40px_rgba(59,130,246,0.7)]"
		>
			<div
				class="relative overflow-hidden rounded-[calc(2rem-1px)] bg-ink-2/95 px-6 py-14 text-center sm:px-14 sm:py-20"
			>
				<div
					class="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
					aria-hidden="true"
				></div>

				<span class="relative font-mono text-xs tracking-[0.2em] text-accent-2 uppercase">
					{m.eyebrow_contact({}, { locale })}
				</span>
				<h2
					class="relative mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl"
				>
					{t.contact.heading}
				</h2>
				<p class="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
					{t.contact.subheading}
				</p>

				<div class="relative mt-9 flex flex-wrap items-center justify-center gap-3">
					<a
						href="mailto:{profile.links.email}"
						class="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(59,130,246,0.9)] transition-transform hover:-translate-y-0.5"
					>
						<Icon name="mail" class="size-4" />
						{m.email_me({}, { locale })}
						<Icon
							name="arrow-right"
							class="size-4 transition-transform group-hover:translate-x-0.5"
						/>
					</a>

					<a
						href="https://linkedin.com/in/devaraeko"
						target="_blank"
						rel="noopener noreferrer"
						class="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-colors hover:border-accent-2/50 hover:text-accent-2"
					>
						<Icon name="linkedin" class="size-4" />
						LinkedIn
						<Icon name="external" class="size-3.5 opacity-60" />
					</a>

					<a
						href={asset(profile.links.cv)}
						download
						class="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition-colors hover:border-accent-2/50 hover:text-accent-2"
					>
						<Icon name="download" class="size-4" />
						{m.download_cv({}, { locale })}
					</a>
				</div>

				<div class="relative mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
					<a
						href="mailto:{profile.links.email}"
						class="font-mono text-muted transition-colors hover:text-white"
					>
						{profile.links.email}
					</a>
					<button
						type="button"
						class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-muted transition hover:border-accent/50 hover:text-white"
						onclick={copyEmail}
					>
						<Icon
							name={copied ? 'check' : 'copy'}
							class="size-3.5 {copied ? 'text-emerald-400' : ''}"
						/>
						{copied ? m.email_copied({}, { locale }) : m.copy_email({}, { locale })}
					</button>
				</div>
			</div>
		</div>
	</div>
</section>
