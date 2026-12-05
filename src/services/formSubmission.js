import { siteConfig } from '../data/siteData';

/**
 * Submits inquiry or job application payloads.
 * - Uses VITE_CONTACT_FORM_ENDPOINT (Formspree or custom backend JSON endpoint) if configured.
 * - Or uses VITE_WEB3FORMS_ACCESS_KEY (Web3Forms) if configured.
 * - Otherwise completes cleanly in local verifiable preview mode so the user can test
 *   the full form experience and inspect the formatted payload or launch mailto fallback.
 */
export async function submitCorporateForm(formType, payload) {
  const { endpoint, web3formsAccessKey } = siteConfig.contactForm;

  // Honeypot spam check — silently succeed if bot filled the hidden trap field
  if (payload._honeypot) {
    return {
      ok: true,
      mode: 'filtered',
      referenceId: generateRefId(),
      message: 'Submission received.',
    };
  }

  const cleanPayload = {
    formType,
    submittedAt: new Date().toISOString(),
    ...payload,
  };
  delete cleanPayload._honeypot;

  if (endpoint && endpoint.trim().length > 0) {
    const response = await fetch(endpoint.trim(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanPayload),
    });

    if (!response.ok) {
      throw new Error(`Form service returned status ${response.status}`);
    }

    return {
      ok: true,
      mode: 'endpoint',
      referenceId: generateRefId(),
      message:
        'Thank you. Your inquiry has been transmitted to the Abhinav Enterprises desk.',
    };
  }

  if (web3formsAccessKey && web3formsAccessKey.trim().length > 0) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: web3formsAccessKey.trim(),
        subject: `[Abhinav Enterprises] ${formType} — ${cleanPayload.fullName || 'Inquiry'}`,
        ...cleanPayload,
      }),
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to submit form via Web3Forms.');
    }

    return {
      ok: true,
      mode: 'web3forms',
      referenceId: generateRefId(),
      message:
        'Thank you. Your inquiry has been sent successfully to Abhinav Enterprises.',
    };
  }

  // Verifiable Preview Mode when no live backend key is supplied yet
  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    ok: true,
    mode: 'preview',
    referenceId: generateRefId(),
    mailtoHref: buildMailtoFallback(formType, cleanPayload),
    message:
      'Form validated and logged in Preview Mode. Configure VITE_CONTACT_FORM_ENDPOINT or VITE_WEB3FORMS_ACCESS_KEY in .env to enable live server email delivery.',
  };
}

function generateRefId() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `AE-${new Date().getFullYear()}-${num}`;
}

function buildMailtoFallback(formType, payload) {
  const subject = encodeURIComponent(
    `[Abhinav Enterprises] ${formType} - ${payload.fullName || 'New Inquiry'}`
  );
  const lines = Object.entries(payload)
    .filter(([key]) => key !== 'submittedAt' && key !== 'formType')
    .map(([key, val]) => `${key}: ${val || '-'}`);
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
}
