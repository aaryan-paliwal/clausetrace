import { AuditReport } from '../api/client';

export const SAMPLE_BOND_REPORT: AuditReport = {
  document_name: 'Employment_Offer_Letter_Bond_Clause.pdf',
  overall_health: 'Action Recommended: Do Not Sign As-Is',
  health_score: 24,
  summary_verdict: 'The offer contains a void post-employment non-compete restraint under Section 27 of the Indian Contract Act and an unenforceable ₹3,00,000 arbitrary penalty bond violating Section 74.',
  findings: [
    {
      category: 'RED',
      clause_ref: 'Clause 8.2',
      clause_title: '2-Year Post-Employment Non-Compete Restraint',
      extracted_text: 'Employee shall not directly or indirectly engage in software development with any competing firm in India for 24 months post termination.',
      plain_meaning: 'You cannot work for any competitor across all of India for two full years after leaving this company.',
      legal_basis: 'Section 27, Indian Contract Act 1872 & Article 19(1)(g), Constitution of India',
      constitution_article: 'Article 19(1)(g)',
      precedent: 'Niranjan Shankar Golikari v. Century Spg. & Mfg. Co. (Supreme Court of India) & Percept D\'Mark v. Zaheer Khan (2006)',
      verdict: 'Void Ab Initio (Unenforceable as a matter of law)',
      advice: 'Indian courts strictly refuse to enforce post-termination non-competes. You cannot be legally restrained from taking another job.',
      remedial_draft: 'Employee agrees not to disclose Company Proprietary Confidential Information to any future employer.',
      escalation: {
        step_title: 'File Online Grievance via Ministry of Labour SAMADHAN Portal',
        portal_name: 'Ministry of Labour SAMADHAN Portal',
        portal_url: 'https://samadhan.labour.gov.in/',
        document_title: 'Formal Representation: Objection to Unlawful Post-Employment Restraint',
        document_body: `To,
The Human Resources Director / Legal Counsel,
[Company Name]
[Company Address]

SUBJECT: FORMAL REPRESENTATION REGARDING CLAUSE 8.2 (RESTRAINT OF TRADE) UNDER SECTION 27, INDIAN CONTRACT ACT, 1872

Respected Sir / Madam,

1. I am in receipt of the Employment Agreement / Offer Letter dated [DD/MM/YYYY].
2. Upon review, Clause 8.2 stipulates a 24-month post-employment non-compete restriction across India.
3. I respectfully bring to your attention Section 27 of the Indian Contract Act, 1872, which explicitly declares:
   "Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void."
4. The Hon'ble Supreme Court of India in Percept D'Mark (India) Pvt. Ltd. v. Zaheer Khan (2006) 4 SCC 227 has definitively held that the doctrine of restraint of trade applies to all post-termination covenants without exception, and negative covenants extending beyond the term of employment are void ab initio.
5. In accordance with the Constitution of India (Article 19(1)(g)), I request an amended clause confining obligations strictly to Non-Disclosure of Proprietary Trade Secrets during and after tenure.

Yours sincerely,
[Candidate / Employee Name]
Date: [DD/MM/YYYY]`,
      },
    },
    {
      category: 'YELLOW',
      clause_ref: 'Clause 12.4',
      clause_title: '₹3,00,000 Liquidated Damages Forfeiture (Training Bond)',
      extracted_text: 'In the event Employee resigns prior to 36 months of service, Employee unconditionally covenants to pay liquidated damages of INR 3,00,000 without requirement of proof of actual expenses incurred.',
      plain_meaning: 'If you leave before 3 years, you must pay ₹3 Lakhs even if the employer spent nothing on formal training.',
      legal_basis: 'Section 74, Indian Contract Act 1872 & Article 23, Constitution of India',
      constitution_article: 'Article 23 (Prohibition of Forced Labour)',
      precedent: 'Maula Bux v. Union of India (1969) & Fateh Chand v. Balkishan Dass (Supreme Court of India)',
      verdict: 'Arbitrary Penalty (Enforceable only to the extent of actual, itemized training bills)',
      advice: 'Employers cannot impose blanket punitive damages. The company must prove actual documented financial expenditures on specialized training.',
      remedial_draft: 'Employee agrees to reimburse verified, direct out-of-pocket tuition costs for external certifications on a pro-rata amortized basis over 12 months.',
      escalation: {
        step_title: 'Lodge Redressal on CPGRAMS (Ministry of Corporate & Labour Affairs)',
        portal_name: 'CPGRAMS Central Public Grievance Portal',
        portal_url: 'https://pgportal.gov.in/',
        document_title: 'Formal Notice of Disputed Liquidated Damages under Section 74 ICA',
        document_body: `To,
The Human Resources Director / Finance Head,
[Company Name]
[Company Address]

SUBJECT: LEGAL NOTICE OF DISPUTE REGARDING ARBITRARY PENALTY BOND UNDER SECTION 74, INDIAN CONTRACT ACT, 1872

Sir / Madam,

1. Clause 12.4 of the Employment Agreement imposes an unconditional forfeiture of INR 3,00,000 for exit prior to 36 months.
2. Under Section 74 of the Indian Contract Act, 1872, liquidated damages cannot be recovered as a penalty. The aggrieved party is entitled only to reasonable compensation not exceeding actual loss proved.
3. The Supreme Court in Maula Bux v. Union of India (AIR 1970 SC 1955) affirmed that forfeiture of a sum named in contract without proof of genuine loss constitutes an illegal penalty.
4. Normal on-the-job orientation does not constitute specialized training justifying multi-lakh clawbacks.
5. I hereby request documented receipts of actual external expenses incurred exclusively for my training, failing which this clause stands void as a penalty.

Yours faithfully,
[Candidate / Employee Name]
Date: [DD/MM/YYYY]`,
      },
    },
    {
      category: 'GREEN',
      clause_ref: 'Clause 3.1 & 7.1',
      clause_title: 'Working Conditions, IP Assignment & Notice Period',
      extracted_text: 'Standard 45-hour work week schedule; 30-day mutual notice period; work-for-hire assignment of patentable inventions created using company equipment.',
      plain_meaning: 'Standard fair employment provisions fully compliant with Indian statutory standards.',
      legal_basis: 'OSH Code 2020 (Sections 25-26) & Section 17, Copyright Act 1957',
      constitution_article: undefined,
      precedent: undefined,
      verdict: 'Statutarily Sound & Compliant',
      advice: 'These clauses follow standard Indian corporate industry norms and protect mutual rights appropriately.',
      remedial_draft: undefined,
      escalation: undefined,
    },
  ],
  hr_email_subject: 'Query regarding terms in Offer Letter / Employment Agreement',
  hr_email_body: `Dear Hiring Team / HR Partner,

Thank you very much for this offer and the opportunity to join the team. I am very excited about the role and contributing to the company's growth.

While reviewing the formal agreement, I noticed two specific clauses that I would appreciate clarifying:

1. Clause 8.2 (Non-Compete): The 24-month post-employment restriction across India is quite broad under Section 27 of the Indian Contract Act. Could we adjust this to focus on standard Non-Disclosure of Confidential Information and protection of proprietary client relationships?

2. Clause 12.4 (Service Agreement / Bond): Could we update this to specify that reimbursement applies only to documented, out-of-pocket costs for specialized external certifications, amortized over 12 months rather than an unconditional fixed penalty?

I am eager to complete formalities and look forward to your guidance on this.

Warm regards,
[Your Name]`,
};

export const SAMPLE_NONCOMPETE_REPORT: AuditReport = {
  ...SAMPLE_BOND_REPORT,
  document_name: 'Tech_Lead_Post_Termination_NonCompete.pdf',
  health_score: 38,
  overall_health: 'Action Recommended: Request Amendments',
};

