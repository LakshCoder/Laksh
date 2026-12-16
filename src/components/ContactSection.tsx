import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, RotateCcw } from 'lucide-react';

interface ContactSectionProps {
  standalonePage?: boolean;
  onNavigateRoute?: (path: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter an enquiry subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a brief message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  standalonePage = false,
  onNavigateRoute,
}) => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const HeadingTag = standalonePage ? 'h1' : 'h2';

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigateRoute) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigateRoute('/');
  };

  const handleChange = (
    field: keyof FormValues,
    value: string,
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const allTouched = {
      name: true,
      email: true,
      subject: true,
      message: true,
    };
    setTouched(allTouched);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedData({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({
      name: false,
      email: false,
      subject: false,
      message: false,
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 bg-[#090909] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {standalonePage && (
          <a
            href="/"
            onClick={handleBack}
            className="mb-8 inline-flex min-h-[44px] items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#A8A296] transition-colors hover:text-[#C5A46D]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to VÉLOR Showcase</span>
          </a>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Context Column */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C5A46D]">
                Contact · Project Enquiry
              </p>
              <HeadingTag
                id="contact-heading"
                className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.08] tracking-[0.06em] text-[#E8E4DC] [text-wrap:balance]"
              >
                {standalonePage
                  ? 'Contact VÉLOR: Premium Vodka in India Enquiries.'
                  : 'Contact VÉLOR: Premium Vodka Concept Enquiries.'}
              </HeadingTag>
              <p className="text-[15px] leading-relaxed text-[#E8E4DC]/80">
                Use the demonstration form to review client-side input
                validation and share academic or visual identity feedback on the
                VÉLOR luxury vodka brand concept for vodka in India.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#383838]/70 pt-6 text-xs leading-relaxed text-[#A8A296]">
              <p>
                <span className="uppercase tracking-[0.16em] text-[#C5A46D]">
                  Demonstration Notice:
                </span>{' '}
                No backend mail server is connected. Submitting this form
                validates your inputs locally in the browser and displays a
                preview confirmation without transmitting data or sending an
                email.
              </p>
              <p>
                VÉLOR is a fictional student concept. No commercial ordering,
                distribution, or beverage sales are offered.
              </p>
            </div>
          </div>

          {/* Right Form / Confirmation Column */}
          <div className="border border-[#383838] bg-[#121212] p-6 sm:p-10 lg:col-span-7">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6 py-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={22}
                    className="mt-0.5 shrink-0 text-[#C5A46D]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                      Enquiry Recorded (Front-End Demo)
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#E8E4DC]">
                      Thank you, {submittedData.name}.
                    </h3>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#E8E4DC]/85">
                  Your enquiry passed validation and has been previewed in this
                  front-end demonstration. Because no backend service is
                  configured, no email was sent and no message was transmitted.
                </p>

                <dl className="space-y-3 border-y border-[#383838] py-5 text-xs">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="uppercase tracking-[0.16em] text-[#A8A296]">
                      Email
                    </dt>
                    <dd className="text-[#E8E4DC] sm:col-span-2">
                      {submittedData.email}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="uppercase tracking-[0.16em] text-[#A8A296]">
                      Subject
                    </dt>
                    <dd className="text-[#E8E4DC] sm:col-span-2">
                      {submittedData.subject}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                    <dt className="uppercase tracking-[0.16em] text-[#A8A296]">
                      Message
                    </dt>
                    <dd className="text-[#E8E4DC]/90 sm:col-span-2">
                      {submittedData.message}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#C5A46D] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#C5A46D] transition-colors duration-200 hover:bg-[#C5A46D] hover:text-[#090909]"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Send Another Enquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E8E4DC]"
                    >
                      Name <span className="text-[#C5A46D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Your full name"
                      className={`min-h-[44px] w-full border bg-[#090909] px-4 py-2.5 text-base sm:text-sm text-[#E8E4DC] placeholder:text-[#A8A296]/50 transition-colors ${
                        errors.name
                          ? 'border-[#e07a6b]'
                          : 'border-[#383838] focus:border-[#C5A46D]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="text-xs text-[#f09b8e]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E8E4DC]"
                    >
                      Email <span className="text-[#C5A46D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'error-email' : undefined
                      }
                      placeholder="name@example.com"
                      className={`min-h-[44px] w-full border bg-[#090909] px-4 py-2.5 text-base sm:text-sm text-[#E8E4DC] placeholder:text-[#A8A296]/50 transition-colors ${
                        errors.email
                          ? 'border-[#e07a6b]'
                          : 'border-[#383838] focus:border-[#C5A46D]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="text-xs text-[#f09b8e]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs uppercase tracking-[0.16em] text-[#E8E4DC]"
                  >
                    Subject <span className="text-[#C5A46D]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    onBlur={() => handleBlur('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'error-subject' : undefined
                    }
                    placeholder="Brand identity feedback or academic review"
                    className={`min-h-[44px] w-full border bg-[#090909] px-4 py-2.5 text-base sm:text-sm text-[#E8E4DC] placeholder:text-[#A8A296]/50 transition-colors ${
                      errors.subject
                        ? 'border-[#e07a6b]'
                        : 'border-[#383838] focus:border-[#C5A46D]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      role="alert"
                      className="text-xs text-[#f09b8e]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.16em] text-[#E8E4DC]"
                  >
                    Message <span className="text-[#C5A46D]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    placeholder="Write your enquiry regarding the VÉLOR visual concept..."
                    className={`w-full resize-y border bg-[#090909] px-4 py-3 text-base sm:text-sm text-[#E8E4DC] placeholder:text-[#A8A296]/50 transition-colors ${
                      errors.message
                        ? 'border-[#e07a6b]'
                        : 'border-[#383838] focus:border-[#C5A46D]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="text-xs text-[#f09b8e]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#C5A46D] bg-[#C5A46D] px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#090909] whitespace-nowrap transition-opacity duration-200 hover:opacity-90"
                  >
                    Submit Enquiry
                  </button>

                  <span className="text-xs text-[#A8A296]">
                    Front-end validation demonstration · No email sent
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
