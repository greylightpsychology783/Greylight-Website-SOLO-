<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { site } from '#lib/data/site.ts';

	const updated = 'December 2026';
	/** Generated from this page by `npm run pdf:privacy`. Regenerate whenever the policy changes. */
	const pdfPath = '/docs/greylight-privacy-policy.pdf';

	const sections = [
		{ id: 'about', title: 'About this policy' },
		{ id: 'collect', title: 'Information I collect' },
		{ id: 'anonymity', title: 'Anonymity and pseudonyms' },
		{ id: 'how', title: 'How information is collected' },
		{ id: 'why', title: 'Why I collect it' },
		{ id: 'software', title: 'Practice software, session recordings and AI' },
		{ id: 'disclosure', title: 'Use and disclosure' },
		{ id: 'overseas', title: 'Overseas disclosure' },
		{ id: 'security', title: 'Storage and security' },
		{ id: 'breaches', title: 'Data breaches' },
		{ id: 'retention', title: 'How long records are kept' },
		{ id: 'access', title: 'Access and correction' },
		{ id: 'website', title: 'This website, cookies and analytics' },
		{ id: 'automated', title: 'Automated decision-making' },
		{ id: 'complaints', title: 'Complaints' },
		{ id: 'changes', title: 'Changes to this policy' },
		{ id: 'contact', title: 'Contact' }
	];
</script>

<Seo
	title="Privacy Policy"
	description="How Greylight Psychology collects, uses, discloses and protects your personal and health information under the Privacy Act 1988 (Cth) and the Health Records Act 2001 (Vic)."
/>

<div class="pg-privacy">
	<section class="page-hero page-hero--compact">
		<div class="container container-md">
			<div class="hero-text flow" style="--flow-space: var(--space-5);">
				<img class="print-only print-logo" src="/brand/greylight-logo.svg" alt="Greylight Psychology" />
				<h1>Privacy policy</h1>
				<p>
					How I collect, use, disclose and protect your personal and health information. Last updated
					{updated}.
				</p>
				<div class="hero-actions no-print">
					<a class="btn primary md" href={pdfPath} target="_blank" rel="noopener">View PDF</a>
				</div>
			</div>
		</div>
	</section>

	<section class="section section-tight">
		<div class="container container-lg">
			<div class="policy-layout">
				<nav class="toc surface-card no-print" aria-label="Contents">
					<p class="label-eyebrow">Contents</p>
					<ol>
						{#each sections as s, i (s.id)}<li><a href="#{s.id}">{i + 1}. {s.title}</a></li>{/each}
					</ol>
				</nav>

				<article class="policy flow">
					<section id="about">
						<h2>1. About this policy</h2>
						<p>
							This privacy policy explains how Jake J Ciminelli (ABN 50 779 562 383), trading as Greylight
							Psychology, collects, holds, uses and discloses your personal information, including health
							information. In this policy, "I", "me" and "my" refer to me and my practice.
						</p>
						<p>
							I handle personal information in accordance with the <em>Privacy Act 1988</em> (Cth) and the
							Australian Privacy Principles (APPs), the <em>Health Records Act 2001</em> (Vic) and its Health
							Privacy Principles, and my professional obligations of confidentiality as a registered
							psychologist.
						</p>
					</section>

					<section id="collect">
						<h2>2. Information I collect</h2>
						<p>The kinds of personal information I may collect and hold include:</p>
						<ul class="bullet-list">
							<li>your name, date of birth, address, phone number and email address</li>
							<li>emergency contact details</li>
							<li>Medicare number, Mental Health Treatment Plan and referral details, and private health insurance details</li>
							<li>WorkSafe Victoria (WorkCover) or TAC claim numbers and case manager details, where relevant</li>
							<li>medical, psychological and family history, and other health information you share with me</li>
							<li>session notes, assessments, outcome measures, treatment plans and correspondence</li>
							<li>reports and referrals from other health professionals</li>
							<li>appointment and booking history, including free connection calls booked online</li>
							<li>billing and payment records</li>
							<li>session audio, transcripts and draft notes, where you consent to a session being recorded (see section 6)</li>
							<li>reflections, completed tasks and questionnaire responses (such as the K10, DASS-21, PHQ-9 or GAD-7) that you submit through the client app or secure assessment links</li>
							<li>information you submit through this website's contact or referral forms</li>
							<li>enquiry details my practice team records when you contact us, including what you'd like help with, your funding, availability and any preferences for your psychologist (see section 6)</li>
						</ul>
						<p>
							Health information is sensitive information under the Privacy Act. I only collect it with your
							consent, or where otherwise permitted or required by law, and only where it is reasonably
							necessary to provide my services.
						</p>
					</section>

					<section id="anonymity">
						<h2>3. Anonymity and pseudonyms</h2>
						<p>
							You can make a general enquiry without identifying yourself, or using a pseudonym. To provide
							psychological treatment, process Medicare rebates or bill an insurer or scheme, I need to know
							who you are, so it isn't practical to receive ongoing care anonymously.
						</p>
					</section>

					<section id="how">
						<h2>4. How information is collected</h2>
						<p>Where possible, I collect information directly from you, for example when you:</p>
						<ul class="bullet-list">
							<li>contact me by phone, email or through this website</li>
							<li>talk with my practice team when they call you about your enquiry or a referral</li>
							<li>book an appointment or a free connection call online through Halaxy</li>
							<li>complete intake, consent or assessment forms</li>
							<li>attend sessions in person or by telehealth</li>
							<li>use the InterSession client app or complete an assessment through a secure link</li>
						</ul>
						<p>
							I may also receive information from others, such as your GP, psychiatrist or other treating
							practitioners (including through the health professional referral form on this website), your
							WorkSafe or TAC case manager, or a parent or guardian. I only do this with your consent or where
							it is otherwise permitted by law.
						</p>
					</section>

					<section id="why">
						<h2>5. Why I collect it</h2>
						<p>I collect, hold and use your information to:</p>
						<ul class="bullet-list">
							<li>assess your needs and provide psychological services</li>
							<li>keep accurate and complete clinical records</li>
							<li>manage bookings and send appointment confirmations and reminders</li>
							<li>communicate with you about appointments, fees and your care</li>
							<li>process Medicare rebates and invoices, and manage WorkSafe, TAC or insurer claims</li>
							<li>communicate with your referrer and other treating practitioners, with your consent</li>
							<li>meet my legal, regulatory and professional obligations</li>
							<li>respond to enquiries made through this website</li>
						</ul>
					</section>

					<section id="software">
						<h2>6. Practice software, session recordings and AI</h2>
						<h3>Practice management (Halaxy)</h3>
						<p>
							I use <strong>Halaxy</strong> (Halaxy Pty Ltd), an Australian practice management system, to keep your
							client record and to manage appointments and online bookings, confirmations and reminders,
							invoices and payments, and claims to Medicare, health funds, WorkSafe and the TAC.
						</p>
						<ul class="bullet-list">
							<li>Halaxy stores its data in Australia, encrypted at rest and in transit, with daily backups.</li>
							<li>Card details are held by Halaxy's payment partners, not by Halaxy or by me.</li>
							<li>
								Halaxy may use de-identified, aggregated data (which does not identify you) to analyse and improve
								its services. Halaxy states that it never sells identifiable personal information.
							</li>
						</ul>
						<h3>Enquiries and matching (PracFlow)</h3>
						<p>
							When you contact my practice, whether through this website's forms, by phone or email, in person, or
							after your GP or another practitioner refers you, my practice team calls you and records your enquiry in
							<strong>PracFlow</strong>, my own intake and matching system. PracFlow helps match you with the right
							psychologist and keeps track of your enquiry until you've finished seeing us.
						</p>
						<ul class="bullet-list">
							<li>
								<strong>What it keeps:</strong> your name, email address, phone number, how you'd like to be contacted, a
								parent or guardian's name and phone number if you're 16 or 17, anything you tell us about what's bringing
								you in, and your answers about your funding, when you're available and any preferences for your
								psychologist. If you've enquired before and give the same name and email address, your enquiries are
								linked so you don't have to start again. For website enquiries, it can also keep the campaign tags that
								show which advertisement or link brought you to the website (see section 13).
							</li>
							<li>
								<strong>Optional care preferences:</strong> we may ask whether you'd like a psychologist who offers
								culturally safe care for Aboriginal and Torres Strait Islander people, is LGBTQIA+-affirming or
								neurodiversity-affirming, is experienced with culturally and linguistically diverse, migrant or refugee
								clients, or is faith-sensitive, and which language you'd like sessions in. Some of these answers can say
								something about your cultural background, sexuality or religion, which the law treats as sensitive
								information. You don't have to answer. They're used only to suggest psychologists who suit you, and
								deleted 30 days after your enquiry closes or you finish seeing us.
							</li>
							<li>
								<strong>Who can see your details:</strong> me and my practice administrator; the psychologist we offer
								your enquiry to, while they decide whether they're the right fit (if they can't take you, or don't reply
								in time, they no longer see your details); and your psychologist, once they've agreed to see you. Every
								time someone opens your details, it's recorded.
							</li>
							<li>
								<strong>What it's used for:</strong> to reply to your enquiry, match you with a psychologist, email you an
								acknowledgement with your reference number, let you know when a psychologist has confirmed they can see
								you (or that you're on the waitlist, if you choose to wait), and, if you later want to change
								psychologist within the practice, to help with that without starting again.
							</li>
							<li>
								<strong>Where it's kept:</strong> PracFlow is hosted by Render (Render Services, Inc.) on servers in
								<strong>Singapore</strong> (see section 8). Emails PracFlow sends you go through Resend. Your information
								isn't used for advertising or shared outside the practice except as this policy describes.
							</li>
						</ul>
						<h3>Paying the psychologists who work with me</h3>
						<p>
							I also use appointment and payment records from Halaxy to work out what I pay the psychologists who work
							with me. PracFlow reads these records (it can't change them) and keeps only appointment dates, session types
							and amounts, with Halaxy's own reference numbers. Your name is shown to my practice team and your
							psychologist when they check a pay statement, but isn't copied or kept.
						</p>
						<h3>Clinical notes and between-session support (InterSession)</h3>
						<p>
							I use <strong>InterSession</strong> (InterSession Group Pty Ltd), an Australian practice platform built
							for mental health professionals, to keep clinical notes, draft session notes and documents, send
							questionnaires, and share between-session materials with you through its client app.
						</p>
						<h3>Session recordings</h3>
						<ul class="bullet-list">
							<li>
								I only record a session with your consent. You can say no, or change your mind at any time, and it
								won't affect your care.
							</li>
							<li>
								Audio is used only to create a transcript. It is processed briefly by InterSession's transcription
								providers and <strong>is not stored</strong> once the transcript is made.
							</li>
							<li>The transcript and the notes I finalise form part of your clinical record.</li>
						</ul>
						<h3>AI-assisted notes and materials</h3>
						<ul class="bullet-list">
							<li>
								InterSession uses artificial intelligence to draft transcripts, session notes, summaries, letters and
								between-session materials from the record.
							</li>
							<li>
								I review, edit and approve everything before it becomes part of your record or is shared with you.
								AI does not make clinical decisions; I do.
							</li>
							<li>Your information is <strong>never used to train AI models</strong>.</li>
						</ul>
						<h3>The client app</h3>
						<p>
							If you use the InterSession client app, you sign in with a secure link or one-time code sent to your
							email. I only see what you choose to submit. The app has no third-party analytics, tracking or
							advertising, and any voice-to-text reflections are converted on your own device, so no audio is sent.
						</p>
						<p>
							Using recordings, AI-assisted notes or the client app is optional. Let me know if you'd prefer I don't
							use them, and I'll keep notes the traditional way.
						</p>
					</section>

					<section id="disclosure">
						<h2>7. Use and disclosure</h2>
						<p>
							Everything discussed in therapy is confidential. I only use or disclose your information for the
							purpose it was collected, for a directly related purpose you would reasonably expect, or with
							your consent. I may disclose information without your consent only where permitted or required
							by law, for example:
						</p>
						<ul class="bullet-list">
							<li>where there is a serious threat to your life, health or safety, or that of another person</li>
							<li>under mandatory reporting obligations, such as child protection</li>
							<li>in response to a subpoena, court order or other legal requirement</li>
							<li>to Medicare, WorkSafe Victoria, the TAC or your insurer, to the extent needed to process a claim you have made</li>
							<li>to regulators such as the Psychology Board of Australia and AHPRA where required</li>
						</ul>
						<p>
							I also use trusted service providers to run my practice, such as practice management, telehealth,
							email and website hosting services. They handle information only to provide those services to me,
							under confidentiality and security obligations. I do not sell, rent or trade personal information,
							and I do not use it for direct marketing.
						</p>
					</section>

					<section id="overseas">
						<h2>8. Overseas disclosure</h2>
						<p>
							Your clinical records are stored in Australia: your client, appointment and billing records in Halaxy,
							and your clinical notes on InterSession's servers in Sydney. Halaxy only sends information overseas
							through integrations I choose to connect, such as accounting software. Some of my other service
							providers process information outside Australia, in <strong>Singapore</strong> and mainly in the
							<strong>United States</strong>:
						</p>
						<ul class="bullet-list">
							<li>
								<strong>Enquiries (PracFlow):</strong> your enquiry details, and the pay statement records described in
								section 6, are stored by Render on servers in Singapore. Emails PracFlow sends you are delivered by
								Resend, which may process them in the United States.
							</li>
							<li>
								<strong>Session transcription:</strong> recorded audio is transcribed by Soniox (with Deepgram as a
								backup) in the United States. Audio is processed transiently and not stored.
							</li>
							<li>
								<strong>AI-assisted notes:</strong> transcripts and notes may be sent to OpenAI in the United States to
								generate draft documentation. OpenAI does not train on this data, but may keep it for up to
								approximately 30 days for abuse monitoring before deleting it.
							</li>
							<li>
								<strong>This website:</strong> the site is hosted by Vercel, and messages and attachments sent through its
								contact and referral forms are delivered to my practice inbox by Resend. Both may process this
								information in the United States and other countries where they operate.
							</li>
							<li>
								<strong>Advertising:</strong> the website uses the Meta Pixel, which sends website visit information
								(not form contents or clinical information) to Meta Platforms in the United States. See section 13.
							</li>
							<li>
								<strong>Page analytics:</strong> my advertising landing page and the thank-you page use Microsoft Clarity,
								which processes how those pages are used (with anything typed hidden) in the United States. See section 13.
							</li>
						</ul>
						<p>
							Before using an overseas provider, I take reasonable steps to make sure it handles personal
							information in a way that is consistent with the APPs. If you would prefer not to send
							information through the website, you can email me directly instead.
						</p>
					</section>

					<section id="security">
						<h2>9. Storage and security</h2>
						<p>I take reasonable steps to protect your information from misuse, interference, loss, and unauthorised access, modification or disclosure, including:</p>
						<ul class="bullet-list">
							<li>storing client, appointment and billing records in Halaxy, on Australian servers, encrypted and backed up daily</li>
							<li>keeping enquiries in PracFlow, on servers in Singapore, sent over encrypted connections, with two-factor sign-in for everyone who uses it, access limited by role, and a record of every time someone views your details</li>
							<li>storing clinical notes in InterSession, on Australian servers, encrypted at rest (AES-256) and in transit (TLS 1.3)</li>
							<li>not keeping session audio once it has been transcribed</li>
							<li>using an encrypted telehealth platform</li>
							<li>keeping any paper records in a locked filing cabinet</li>
							<li>sending website form submissions over an encrypted (SSL/TLS) connection</li>
							<li>limiting access to your clinical records to me, and to service providers only as needed to operate their systems</li>
						</ul>
					</section>

					<section id="breaches">
						<h2>10. Data breaches</h2>
						<p>
							If a data breach occurs that is likely to result in serious harm, I will notify you and the Office
							of the Australian Information Commissioner (OAIC) in line with the Notifiable Data Breaches scheme,
							and take steps to contain the breach and reduce any harm.
						</p>
					</section>

					<section id="retention">
						<h2>11. How long records are kept</h2>
						<p>
							As required by the <em>Health Records Act 2001</em> (Vic), I keep health records for at least
							7 years after my last contact with you or, if you were under 18 when I last provided a service,
							until you turn 25, whichever is later. After that, records are securely destroyed or de-identified.
						</p>
						<p>
							Your enquiry details in PracFlow are kept while you're a client, and for 7 years after you finish seeing
							us or your enquiry closes (9 years if you were 16 or 17 when you enquired). I then confirm they're
							deleted. Answers used only for matching, including any care preferences, are deleted sooner: 30 days
							after your enquiry closes or you finish. Emails sent through this website's forms are kept in my
							practice inbox under the same rules as other correspondence.
						</p>
					</section>

					<section id="access">
						<h2>12. Access and correction</h2>
						<p>
							You can ask to access the personal information I hold about you, or ask me to correct information
							you believe is inaccurate, out of date, incomplete or misleading. Please email
							<a href="mailto:{site.email}">{site.email}</a>. There is no charge to make a request, and I will
							respond within 30 days.
						</p>
						<p>
							This includes the details recorded about your enquiry in PracFlow, which I can show you or correct. Once
							you've finished seeing us, or your enquiry has closed, you can also ask me to delete your enquiry details
							sooner; I'll do so unless the law requires me to keep them.
						</p>
						<p>
							In limited circumstances the law allows me to refuse access, for example where giving access
							would pose a serious threat to someone's life, health or safety. If I refuse, I will explain why in
							writing and let you know how to complain.
						</p>
					</section>

					<section id="website">
						<h2>13. This website, cookies and analytics</h2>
						<p>
							Like most websites, the host automatically records basic technical information (such as your IP
							address and browser type) to keep the site secure and running. Fonts are loaded from Google Fonts,
							which means your browser shares your IP address with Google.
						</p>
						<p>
							<strong>Meta Pixel.</strong> This website uses the Meta Pixel, an advertising tool from Meta
							Platforms (Facebook and Instagram), to measure and improve my online advertising. When you visit, it
							sends Meta information such as the pages you view, your IP address, browser and device details, and
							cookie identifiers, which Meta may link to your Facebook or Instagram account. It also tells Meta when
							someone sends an enquiry, clicks to book a free call or taps a phone number, so I can see which ads
							lead to contact (only that the action happened, not anything you type or book). Meta processes this
							information in the United States and other countries under its own
							<a href="https://www.facebook.com/privacy/policy/" rel="noopener">privacy policy</a>. The pixel does not
							receive anything you type into the website's forms, and nothing from your clinical records.
						</p>
						<p>
							I have set the pixel up to share as little as possible:
						</p>
						<ul class="bullet-list">
							<li>
								Meta's "automatic advanced matching" is turned off, so your name, email address or phone number are
								not collected from forms or sent to Meta, in any form.
							</li>
							<li>
								Meta's "core setup" is on, which can restrict what is shared, such as the parts of web addresses
								after the domain that show which page you looked at. Meta also applies its own restrictions to data
								from health-related websites like this one.
							</li>
							<li>The pixel only accepts data from this website's own domain.</li>
							<li>
								Meta may use first-party cookies set on this website, and may measure whether you visited after
								seeing one of my ads partly on your own device rather than only on Meta's servers.
							</li>
						</ul>
						<p>
							<strong>Microsoft Clarity.</strong> On my advertising landing page and the thank-you page you see after
							sending an enquiry (and only those two pages), I use Microsoft Clarity to see how people use them, such
							as clicks, scrolling and replays of visits with what's typed hidden, so I can improve them. Anything you
							type into the enquiry form is masked and isn't recorded. Clarity uses cookies, and Microsoft processes this
							information in the United States and other countries under its own
							<a href="https://privacy.microsoft.com/privacystatement" rel="noopener">privacy statement</a>.
						</p>
						<p>
							You can limit this by adjusting your
							<a href="https://www.facebook.com/adpreferences/ad_settings" rel="noopener">Meta ad preferences</a>,
							blocking third-party cookies in your browser, or using a tracker-blocking browser or extension. The
							website works normally either way.
						</p>
						<p>
							Some links to this website, such as those in online advertisements, also include campaign tags that
							show which ad or link you followed. Your browser keeps these tags only for your current visit, and
							if you send an enquiry or referral, they are included with it so I can see which campaign it came
							from.
						</p>
						<p>
							Please don't include urgent safety concerns in website forms. They are not monitored for urgent
							situations. If you or someone else is in immediate danger, call 000.
						</p>
					</section>

					<section id="automated">
						<h2>14. Automated decision-making</h2>
						<p>
							I use AI to help draft documentation (see section 6). Every draft is reviewed by your psychologist, and
							all clinical decisions about your care are made by your psychologist.
						</p>
						<p>
							PracFlow uses your enquiry answers (what you'd like help with, your age group, state, funding,
							availability and preferences) to suggest which of our psychologists suit you. A psychologist isn't
							suggested if they don't work with something you described, don't see your age group or accept your
							funding, are on leave or have no room for new clients, or, if you asked for a psychologist of a particular
							gender, aren't that gender (while one is available). If you're 16 or 17, they also need a current Working
							With Children Check for your state. Your availability, language and optional care preferences only change
							the order; they never rule anyone out. A person on my practice team always decides who to offer your
							enquiry to, after talking with you, and the psychologist decides whether to take you on.
						</p>
					</section>

					<section id="complaints">
						<h2>15. Complaints</h2>
						<p>
							If you have a concern about how your information has been handled, please contact me first so I can
							try to resolve it. I will acknowledge your complaint promptly and respond within 30 days.
						</p>
						<p>If you're not satisfied with my response, you can contact:</p>
						<ul class="bullet-list">
							<li>
								the <strong>Office of the Australian Information Commissioner</strong>:
								<a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">oaic.gov.au</a>, 1300 363 992
							</li>
							<li>
								the <strong>Health Complaints Commissioner (Victoria)</strong>, for health information handled under the
								<em>Health Records Act 2001</em> (Vic):
								<a href="https://hcc.vic.gov.au" target="_blank" rel="noopener noreferrer">hcc.vic.gov.au</a>, 1300 582 113
							</li>
						</ul>
					</section>

					<section id="changes">
						<h2>16. Changes to this policy</h2>
						<p>
							I review this policy regularly and may update it to reflect changes in the law or my practice. The
							current version is always available on this page, and the date at the top shows when it was last updated.
						</p>
					</section>

					<section id="contact">
						<h2>17. Contact</h2>
						<address class="contact-card surface-card">
							<strong>Jake J Ciminelli</strong><br />
							Greylight Psychology<br />
							Email: <a href="mailto:{site.email}">{site.email}</a><br />
							Website: <a href={site.url}>greylightpsychology.com.au</a>
						</address>
					</section>
				</article>
			</div>
		</div>
	</section>
</div>

<style>
	.policy-layout {
		display: grid;
		gap: var(--space-8);
		align-items: start;
	}
	@media (min-width: 62rem) {
		.policy-layout {
			grid-template-columns: 16rem minmax(0, 1fr);
			gap: var(--space-12);
		}
		.toc {
			position: sticky;
			top: calc(var(--nav-height) + var(--space-6));
		}
	}
	.toc {
		padding: var(--space-5);
	}
	.toc ol {
		list-style: none;
		padding: 0;
		margin-top: var(--space-3);
		display: grid;
		gap: var(--space-1);
	}
	.toc li {
		max-width: none;
	}
	.toc a {
		font-size: var(--font-size-200);
		color: var(--color-text-muted);
		text-decoration: none;
	}
	.toc a:hover {
		color: var(--color-primary-active);
		text-decoration: underline;
	}
	.policy {
		--flow-space: var(--space-10);
		max-width: 46rem;
	}
	.policy section {
		scroll-margin-top: calc(var(--nav-height) + var(--space-6));
	}
	.policy section > :global(* + *) {
		margin-top: var(--space-4);
	}
	.policy h2 {
		font-size: var(--font-size-600);
		letter-spacing: var(--tracking-snug);
		padding-top: var(--space-4);
		border-top: 1px solid var(--color-border);
	}
	.policy h3 {
		font-family: var(--font-family-base);
		font-size: var(--font-size-300);
		font-weight: var(--font-weight-semibold);
		padding-top: var(--space-2);
	}
	.policy p,
	.policy li {
		color: var(--color-text);
	}
	.contact-card {
		display: block;
		font-style: normal;
		padding: var(--space-5);
		line-height: 1.8;
	}
	.print-only {
		display: none;
	}
	@media print {
		:global(.site-header),
		:global(.site-footer),
		.no-print {
			display: none !important;
		}
		:global(main) {
			padding-top: 0 !important;
		}
		.print-only {
			display: block;
		}
		@page {
			size: A4;
			margin: 16mm 18mm;
		}
		:global(html) {
			font-size: 14px !important;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}
		.print-logo {
			width: 9rem;
			margin: 0 auto var(--space-4);
		}
		:global(.section) {
			padding-block: var(--space-4) !important;
		}
		.policy h2 {
			break-after: avoid-page;
		}
		.policy-layout {
			display: block;
		}
		.policy {
			max-width: none;
		}
		:global(.page-hero) {
			padding-top: var(--space-6) !important;
			background: none !important;
		}
	}
</style>
