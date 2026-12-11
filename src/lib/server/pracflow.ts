import { PRACFLOW_URL, WEBSITE_ENQUIRY_KEY } from '$app/env/private';
import type { CampaignInfo } from './utm.ts';

/**
 * Also sends an enquiry to PracFlow (the practice's intake system), after the email to the practice has gone.
 * The email is unchanged and stays the safety net: if PracFlow is down or slow, nothing happens to the form or
 * the email. Off unless WEBSITE_ENQUIRY_KEY is set. Never logs what was sent.
 *
 * GP referrals send only the patient's name and who referred them: the details and attachments stay in the email.
 */
export async function sendToPracFlow(
	enquiry: { form: 'contact' | 'start' | 'gp-referral'; name: string; email?: string; message?: string; sender?: string },
	campaign: CampaignInfo
): Promise<void> {
	if (!WEBSITE_ENQUIRY_KEY) return;
	try {
		const res = await fetch(`${PRACFLOW_URL}/hub/api/website-enquiry`, {
			method: 'POST',
			headers: { 'content-type': 'application/json', authorization: `Bearer ${WEBSITE_ENQUIRY_KEY}` },
			body: JSON.stringify({
				...enquiry,
				utm_source: campaign.source === 'direct' ? undefined : campaign.source,
				utm_medium: campaign.medium || undefined,
				utm_campaign: campaign.campaign || undefined,
				utm_content: campaign.ad || undefined
			}),
			signal: AbortSignal.timeout(5000)
		});
		if (!res.ok) console.error(`PracFlow: website enquiry not accepted (${res.status})`);
	} catch (err) {
		console.error(`PracFlow: website enquiry not sent (${err instanceof Error ? err.name : 'error'})`);
	}
}
