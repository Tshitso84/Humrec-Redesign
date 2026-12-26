import { ACCREDITATION_LIST, AccreditationItem, COMPANY_META, COURSES } from '../data/humrecData';

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadProcurementPack(accreditationOverrides: Record<string, string>) {
  const dateStr = new Date().toISOString().slice(0, 10);
  const accreditationLines = ACCREDITATION_LIST.map((acc) => {
    const number = accreditationOverrides[acc.key] || acc.number;
    return `  - ${acc.name} | Ref: ${number} | Scope: ${acc.scope}`;
  }).join('\n');

  const courseLines = COURSES.map(
    (c) => `  - ${c.title} (${c.category}) | ${c.duration} | Valid: ${c.validity} | ${c.delivery}`,
  ).join('\n');

  const text = `${COMPANY_META.fullName}
SDF & PROCUREMENT VENDOR ONBOARDING COMPLIANCE PACK
Generated: ${dateStr}
============================================================

1. COMPANY PROFILE & REGISTRATION
   Trading Name : ${COMPANY_META.fullName}
   Established  : 1990
   Registration : ${COMPANY_META.reg}
   VAT Number   : ${COMPANY_META.vat}
   Head Office  : 6 Robyn Avenue, Waldrift, Vereeniging, 1939
   East Rand Hub: 256 Amalthea Road, S&J Industrial Precinct, Germiston, 1407
   Phone        : ${COMPANY_META.phoneDisplay}
   Email        : ${COMPANY_META.emailTraining} / ${COMPANY_META.emailQuotes}

2. ACCREDITATION SUMMARY & SCOPE MATRIX
${accreditationLines}

3. CORE ACCREDITED COURSE CATALOGUE
${courseLines}

4. ON-SITE FACILITY & SAFETY REQUIREMENTS CHECKLIST
   [ ] Dedicated classroom or boardroom with seating for learners
   [ ] Power point & clear wall/screen area for projector presentations
   [ ] Clear, barricaded practical assessment zone (for Forklift / Crane / Fire / Heights)
   [ ] Learners must bring valid South African ID / Passport and required PPE
   [ ] Medical fitness / eye test certificates available for operator courses
   [ ] Purchase Order or booking confirmation submitted prior to commencement

5. REQUEST SIGNED ORIGINALS
   For stamped B-BBEE affidavits, signed accreditation certificates, and the
   2026 Corporate Rate Card, email ${COMPANY_META.emailTraining} or call ${COMPANY_META.phoneDisplay}.
`;

  triggerFileDownload('Humrec-SDF-Procurement-Compliance-Pack.txt', text, 'text/plain;charset=utf-8');
}

export function downloadVerificationLetterFile(item: AccreditationItem, referenceNumber: string) {
  const dateStr = new Date().toISOString().slice(0, 10);
  const text = `${COMPANY_META.fullName}
ACCREDITATION VERIFICATION LETTER (VENDOR ONBOARDING REFERENCE)
Issued: ${dateStr}
============================================================

Company Registration : ${COMPANY_META.reg}
VAT Registration     : ${COMPANY_META.vat}
Direct Contact       : ${COMPANY_META.phoneDisplay} | ${COMPANY_META.emailTraining}

Regulatory Body      : ${item.name}
Reference Number     : ${referenceNumber}
Scope Boundary       : ${item.scope}
Verification Date    : ${item.date}

To Whom It May Concern,

This summary serves as a vendor onboarding reference confirming Humrec Human
Resource Training Centre's alignment with ${item.name} under reference
${referenceNumber}.

Please contact ${COMPANY_META.emailTraining} for stamped original copies,
current facilitator/assessor matrices, or WSP/ATR supporting documentation.

Campuses:
- Vereeniging (Head Office): 6 Robyn Avenue, Waldrift, Vereeniging, 1939
- Germiston (East Rand Hub): 256 Amalthea Road, S&J Industrial Precinct, Germiston, 1407
`;

  triggerFileDownload(
    `Humrec-Verification-${item.key.toUpperCase()}.txt`,
    text,
    'text/plain;charset=utf-8',
  );
}
