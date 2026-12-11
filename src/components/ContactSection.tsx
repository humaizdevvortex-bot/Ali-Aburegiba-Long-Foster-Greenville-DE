import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Instagram, Mail, MapPin, Phone, Send } from 'lucide-react';
import { AGENT_PROFILE, MARKET_LOCATIONS } from '../data/agentData';

interface ContactSectionProps {
  selectedIntent: 'Buying' | 'Selling' | 'Renting';
  selectedMarketName: string;
  estimateSummary: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export default function ContactSection({
  selectedIntent,
  selectedMarketName,
  estimateSummary,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [intent, setIntent] = useState<'Buying' | 'Selling' | 'Renting' | 'General Advisory'>(selectedIntent);
  const [targetMarket, setTargetMarket] = useState(selectedMarketName || 'Greenville, DE');
  const [includeMortgageIntro, setIncludeMortgageIntro] = useState(true);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    intent: string;
    targetMarket: string;
  } | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    setIntent(selectedIntent);
  }, [selectedIntent]);

  useEffect(() => {
    if (selectedMarketName) {
      setTargetMarket(selectedMarketName);
    }
  }, [selectedMarketName]);

  useEffect(() => {
    if (estimateSummary) {
      setMessage((prev) => (prev.trim() ? `${estimateSummary}\n\n${prev}` : estimateSummary));
    }
  }, [estimateSummary]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROFILE.fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length > 0 && digits.length < 10) {
      nextErrors.phone = 'Enter a 10-digit phone number or leave blank.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your timeline or property goals.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord({
      name: name.trim(),
      intent,
      targetMarket,
    });
  };

  const handleResetForm = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section id="contact" className="bg-[#F6F5F1] border-b border-[#DCD9D0] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Office & Agent Details */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#14453D] mb-2">
              Direct Concierge · Greenville Center
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141A18] leading-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              Connect Directly With Ali Aburegiba.
            </h2>
            <p className="text-base text-[#3D4742] leading-relaxed mb-8">
              Whether you are preparing to list a home, comparing neighborhoods across DE, MD, and PA, or exploring rental options, reach out directly by phone, email, or consultation request.
            </p>

            <div className="bg-[#FFFFFF] border border-[#DCD9D0] divide-y divide-[#ECEAE3]">
              <div className="p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#14453D] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs font-medium text-[#5A6660] mb-0.5">
                      {AGENT_PROFILE.brokerage}
                    </div>
                    <div className="text-sm font-semibold text-[#141A18]">
                      {AGENT_PROFILE.addressLine1}
                    </div>
                    <div className="text-sm text-[#4A5550]">{AGENT_PROFILE.addressLine2}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] hover:border-[#14453D] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#14453D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={AGENT_PROFILE.cellHref}
                  className="group flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
                >
                  <Phone className="w-4 h-4 text-[#B4693E] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#5A6660]">Direct Cell</div>
                    <div className="font-mono text-sm font-semibold text-[#141A18] group-hover:text-[#B4693E] tabular-nums transition-colors">
                      {AGENT_PROFILE.cellPhone}
                    </div>
                  </div>
                </a>

                <a
                  href={AGENT_PROFILE.officeHref}
                  className="group flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
                >
                  <Phone className="w-4 h-4 text-[#14453D] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#5A6660]">Greenville Office</div>
                    <div className="font-mono text-sm font-semibold text-[#141A18] group-hover:text-[#14453D] tabular-nums transition-colors">
                      {AGENT_PROFILE.officePhone}
                    </div>
                  </div>
                </a>
              </div>

              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={AGENT_PROFILE.emailHref}
                  className="group flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
                >
                  <Mail className="w-4 h-4 text-[#14453D] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#5A6660]">Direct Email</div>
                    <div className="text-sm font-semibold text-[#141A18] group-hover:text-[#B4693E] transition-colors">
                      {AGENT_PROFILE.email}
                    </div>
                  </div>
                </a>

                <a
                  href={AGENT_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14453D]"
                >
                  <Instagram className="w-4 h-4 text-[#B4693E] shrink-0 mt-1" />
                  <div>
                    <div className="text-xs text-[#5A6660]">Instagram</div>
                    <div className="text-sm font-semibold text-[#141A18] group-hover:text-[#B4693E] transition-colors">
                      {AGENT_PROFILE.instagramHandle}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCD9D0] p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div className="py-10 text-center max-w-lg mx-auto">
                <div className="w-12 h-12 mx-auto mb-5 bg-[#14453D] text-[#F6F5F1] flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-3xl font-semibold text-[#141A18] mb-3">
                  Inquiry Prepared for Ali Aburegiba
                </h3>
                <p className="text-sm sm:text-base text-[#3D4742] leading-relaxed mb-6">
                  Thank you, <span className="font-semibold text-[#141A18]">{submittedRecord.name}</span>. Your{' '}
                  <span className="font-medium text-[#14453D]">{submittedRecord.intent}</span> inquiry for{' '}
                  <span className="font-medium text-[#141A18]">{submittedRecord.targetMarket}</span> has been recorded. For immediate assistance, you can also call Ali directly at{' '}
                  <a href={AGENT_PROFILE.cellHref} className="font-mono text-[#B4693E] underline">
                    {AGENT_PROFILE.cellPhone}
                  </a>{' '}
                  or email{' '}
                  <a href={AGENT_PROFILE.emailHref} className="text-[#14453D] underline">
                    {AGENT_PROFILE.email}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`${AGENT_PROFILE.emailHref}?subject=${encodeURIComponent(
                      `${submittedRecord.intent} Inquiry - ${submittedRecord.targetMarket}`
                    )}&body=${encodeURIComponent(
                      `Hi Ali,\n\nName: ${name}\nPhone: ${phone || 'Not provided'}\nGoal: ${intent}\nMarket: ${targetMarket}\nAll-Inclusive Mortgage Intro: ${includeMortgageIntro ? 'Yes' : 'No'}\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#14453D] text-[#F6F5F1] hover:bg-[#0E332D] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-5 py-3 text-sm font-medium border border-[#DCD9D0] text-[#141A18] hover:bg-[#ECEAE3] transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#ECEAE3]">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141A18]">
                    Request a Private Consultation
                  </h3>
                  <p className="text-sm text-[#4A5550] mt-1">
                    Share your goals across Delaware, Maryland, or Pennsylvania.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[#141A18] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Mercer"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#A63A2B] mt-1.5">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[#141A18] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#A63A2B] mt-1.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-[#141A18] mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="302-555-0148"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#A63A2B] mt-1.5">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-intent" className="block text-sm font-medium text-[#141A18] mb-1.5">
                      Primary Goal
                    </label>
                    <select
                      id="contact-intent"
                      value={intent}
                      onChange={(e) =>
                        setIntent(
                          e.target.value as 'Buying' | 'Selling' | 'Renting' | 'General Advisory'
                        )
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                    >
                      <option value="Buying">Buying a Home</option>
                      <option value="Selling">Selling a Home</option>
                      <option value="Renting">Renting / Leasing</option>
                      <option value="General Advisory">General Advisory</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-market" className="block text-sm font-medium text-[#141A18] mb-1.5">
                      Target Market
                    </label>
                    <select
                      id="contact-market"
                      value={targetMarket}
                      onChange={(e) => setTargetMarket(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                    >
                      {MARKET_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={`${loc.name}, ${loc.state}`}>
                          {loc.name}, {loc.state}
                        </option>
                      ))}
                      <option value="Other Tri-State Community">Other Tri-State Community</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-[#141A18] mb-1.5">
                    How Can Ali Help? *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your target move date, neighborhoods of interest, or property address for a valuation..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F6F5F1] border border-[#DCD9D0] text-[#141A18] focus:outline-none focus:border-[#14453D]"
                  />
                  {errors.message && (
                    <p className="text-xs text-[#A63A2B] mt-1.5">{errors.message}</p>
                  )}
                </div>

                <label className="flex items-start gap-3 text-sm text-[#3D4742] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeMortgageIntro}
                    onChange={(e) => setIncludeMortgageIntro(e.target.checked)}
                    className="mt-1 accent-[#14453D]"
                  />
                  <span>
                    Include an All-Inclusive introduction to Prosperity Home Mortgage, Insight Home Inspections, or HomeServices Insurance if needed.
                  </span>
                </label>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#14453D] text-[#F6F5F1] hover:bg-[#0E332D] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Consultation Request</span>
                  </button>
                  <span className="text-xs text-[#5A6660]">
                    Direct response from Ali Aburegiba · {AGENT_PROFILE.cellPhone}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
