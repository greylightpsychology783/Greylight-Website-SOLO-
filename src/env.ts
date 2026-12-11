import { defineEnvVars } from '@sveltejs/kit/env';

const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	RESEND_API_KEY: { schema: optional, description: 'Resend API key used by the contact form' },
	CONTACT_FROM: {
		schema: optional,
		description: 'Verified Resend sender, e.g. "Greylight Website <website@greylightpsychology.com.au>"'
	},
	WEBSITE_ENQUIRY_KEY: {
		schema: optional,
		description: 'Key for sending enquiries to PracFlow as well as emailing them (the same value as on the live PracFlow). Off without it'
	},
	PRACFLOW_URL: {
		schema: (value) => value || 'https://hub.greylightpsychology.com.au',
		description: 'Where PracFlow is'
	},
	CONTACT_TO: {
		schema: (value) => value || 'enquiries@greylightpsychology.com.au',
		description: 'Inbox that receives contact form enquiries'
	}
});
