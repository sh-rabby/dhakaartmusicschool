import React, { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { SocialIcon } from './SocialIcons';
import { admissionsData, programsData, schoolInfo } from '../data/data';

function buildWhatsAppUrl(values) {
  const message =
    `আসসালামু আলাইকুম / Greetings ${schoolInfo.name} (${schoolInfo.bengaliName}),\n\n` +
    `I would like to book a Free Trial Class:\n` +
    `• Student Name: ${values.name.trim()}\n` +
    `• Age: ${values.age.trim()}\n` +
    `• Phone: ${values.phone.trim()}\n` +
    `• Preferred Program: ${values.program}\n` +
    `• Preferred Batch: ${values.batch}\n` +
    (values.message.trim() ? `• Note: ${values.message.trim()}\n` : '') +
    `\n📍 Campus: ${schoolInfo.fullAddress}\nSent from the DAMS Website.`;

  return `https://wa.me/${schoolInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function AdmissionsForm({
  selectedProgram,
  onProgramChange,
  selectionVersion = 0,
}) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    batch: admissionsData.batchOptions[0],
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [submission, setSubmission] = useState(null);

  const activeProgram = selectedProgram || programsData.items[0].title;
  const activeSubmission =
    submission && submission.selectionVersion === selectionVersion ? submission : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedAge = formData.age.trim();
    const trimmedPhone = formData.phone.trim();

    if (!trimmedName || !trimmedAge || !trimmedPhone) {
      setFormError('Please fill in Student Name, Age, and Phone Number.');
      return;
    }

    const digits = trimmedPhone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      setFormError('Please enter a valid mobile number (e.g., 01813-970405).');
      return;
    }

    setFormError('');
    const payload = { ...formData, program: activeProgram };
    const whatsappUrl = buildWhatsAppUrl(payload);

    setSubmission({
      ...payload,
      selectionVersion,
      whatsappUrl,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="admissions" className="py-16 sm:py-24 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl sm:rounded-[2rem] overflow-hidden shadow-2xl border border-[#14213D]/10">
          {/* Left Deep Midnight Navy Panel */}
          <div className="lg:col-span-5 bg-[#14213D] text-white p-6 sm:p-10 lg:p-12 relative overflow-hidden flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#E05A47]/25 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#0F766E]/30 blur-2xl"
            />

            <div className="relative">
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-full bg-white p-0.5 ring-2 ring-[#F59E0B]/70 shrink-0">
                  <img
                    src={schoolInfo.logo}
                    alt="Dhaka Art & Music School Official Crest"
                    loading="lazy"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[#F59E0B] text-xs font-bold uppercase tracking-wider">
                  {admissionsData.eyebrow}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                {admissionsData.title}
              </h2>
              <p className="mt-4 text-white/75 text-sm sm:text-base leading-relaxed">
                {admissionsData.subtitle}
              </p>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#E05A47] shrink-0 mt-0.5" />
                  <span className="text-white/90">{schoolInfo.fullAddress}</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[#F59E0B] shrink-0" />
                  <a href={schoolInfo.phoneHref} className="text-white/90 hover:underline font-semibold">
                    {schoolInfo.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3.5">
                  <Mail className="w-5 h-5 text-[#2563EB] shrink-0" />
                  <a href={`mailto:${schoolInfo.email}`} className="text-white/90 hover:underline break-all">
                    {schoolInfo.email}
                  </a>
                </div>
                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  <span className="text-white/80">{schoolInfo.hoursSummary}</span>
                </div>
              </div>
            </div>

            <div className="relative mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-3">
              {schoolInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#2563EB] text-xs font-semibold transition-colors"
                >
                  <SocialIcon name={social.name} className="w-3.5 h-3.5" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Clean Crisp Form Card */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            {activeSubmission ? (
              <div className="flex flex-col items-start">
                <div className="w-14 h-14 rounded-2xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl font-bold text-[#14213D]">
                  Thank you, {activeSubmission.name}!
                </h3>
                <p className="mt-3 text-[#14213D]/70 leading-relaxed max-w-md">
                  Your trial request for{' '}
                  <strong className="text-[#14213D]">{activeSubmission.program}</strong> (
                  {activeSubmission.batch}) has been prepared and opened in WhatsApp. If your browser blocked the new tab, click below:
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={activeSubmission.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0F766E] text-white font-semibold shadow-lg hover:bg-[#0d625c] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmission(null)}
                    className="px-6 py-3.5 rounded-full border border-[#14213D]/20 text-[#14213D] font-semibold hover:border-[#14213D] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {formError && (
                  <div className="p-3.5 rounded-xl bg-[#FEF2F0] border border-[#E05A47]/30 text-[#C84331] text-sm font-medium">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="studentName"
                      className="block text-xs font-bold uppercase tracking-wider text-[#14213D]/70 mb-2"
                    >
                      Student Name *
                    </label>
                    <input
                      id="studentName"
                      required
                      type="text"
                      placeholder="e.g., Ayesha Rahman"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFBF5] border border-[#14213D]/15 text-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="studentAge"
                      className="block text-xs font-bold uppercase tracking-wider text-[#14213D]/70 mb-2"
                    >
                      Age *
                    </label>
                    <input
                      id="studentAge"
                      required
                      type="text"
                      placeholder="e.g., 8 years"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFBF5] border border-[#14213D]/15 text-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="studentPhone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#14213D]/70 mb-2"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="studentPhone"
                      required
                      type="tel"
                      placeholder="01813-970405"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFBF5] border border-[#14213D]/15 text-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="preferredBatch"
                      className="block text-xs font-bold uppercase tracking-wider text-[#14213D]/70 mb-2"
                    >
                      Preferred Batch
                    </label>
                    <select
                      id="preferredBatch"
                      value={formData.batch}
                      onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFBF5] border border-[#14213D]/15 text-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                    >
                      {admissionsData.batchOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferredProgram"
                    className="block text-xs font-bold uppercase tracking-wider text-[#14213D]/70 mb-2"
                  >
                    Preferred Program
                  </label>
                  <select
                    id="preferredProgram"
                    value={activeProgram}
                    onChange={(e) => onProgramChange && onProgramChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFBF5] border border-[#14213D]/15 text-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  >
                    {programsData.items.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.category})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="studentNote"
                    className="block text-xs font-bold uppercase tracking-wider text-[#14213D]/70 mb-2"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="studentNote"
                    rows={3}
                    placeholder="Any questions or prior experience..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFBF5] border border-[#14213D]/15 text-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#0F766E] text-white font-bold shadow-lg shadow-[#0F766E]/25 hover:bg-[#0d625c] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Submit &amp; Open in WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
