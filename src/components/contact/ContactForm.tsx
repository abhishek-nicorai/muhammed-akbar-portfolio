"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { sendInquiry } from "@/actions/sendInquiry";
import { ContactFormData } from "@/types/contact";
import { CONTACT_PAGE_DATA } from "@/constants/contactPage/contact";

const labelClass =
  "mb-2 block font-sans text-[11px] uppercase tracking-[0.25em] text-ink-500";
const inputClass =
  "w-full border-b border-ink-300 bg-transparent px-0 py-3 font-sans text-sm font-light text-ink-900 placeholder:text-ink-300 transition-colors duration-300 focus:border-ink-900 focus:outline-none";

// A label that is properly connected to its field through htmlFor/id
function Label({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {required && (
        <span aria-hidden className="ml-1 text-ink-900">
          *
        </span>
      )}
    </label>
  );
}

// Dropdown with a custom arrow (used twice below)
function SelectField({
  id,
  name,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        className={`${inputClass} cursor-pointer appearance-none pr-8 ${
          value ? "text-ink-900" : "text-ink-300"
        }`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-ink-900">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink-500"
      />
    </div>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    lastName: "",
    partnerFirstName: "",
    partnerLastName: "",
    email: "",
    referralSource: "",
    jobType: "",
    shootDate: "",
    message: "",
    favoriteShow: "", // no longer shown; kept so the type still matches
  });

  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [website, setWebsite] = useState(""); // spam trap

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const result = await sendInquiry({ ...formData, website });
      if (result.ok) {
        setSubmitted(true);
      } else {
        setStatus("error");
        setErrorMessage(result.error);
      }
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again in a moment.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="border border-ink-100 px-8 py-16 text-center md:py-24">
        <span aria-hidden className="mx-auto mb-8 block h-px w-10 bg-ink-300" />
        <h3 className="mb-4 font-serif text-3xl font-light text-ink-900 md:text-4xl">
          Thank you.
        </h3>
        <p className="mx-auto max-w-md font-sans text-sm font-light leading-relaxed text-ink-700">
          Your note has landed safely. I’ll read it with care and reply within
          24 to 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 text-ink-900">
      {/* Spam trap: hidden from people, bots fill it in */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      {/* Your name */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
        <div>
          <Label htmlFor="firstName" required>
            First name
          </Label>
          <input
            id="firstName"
            type="text"
            required
            autoComplete="given-name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <Label htmlFor="lastName" required>
            Last name
          </Label>
          <input
            id="lastName"
            type="text"
            required
            autoComplete="family-name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Partner's name */}
      <fieldset>
        <legend className={labelClass}>
          Partner’s name{" "}
          <span className="normal-case tracking-normal text-ink-300">
            (optional)
          </span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-6">
          <input
            type="text"
            name="partnerFirstName"
            aria-label="Partner’s first name"
            placeholder="First name"
            value={formData.partnerFirstName}
            onChange={handleChange}
            className={inputClass}
          />
          <input
            type="text"
            name="partnerLastName"
            aria-label="Partner’s last name"
            placeholder="Last name"
            value={formData.partnerLastName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </fieldset>

      {/* Email */}
      <div>
        <Label htmlFor="email" required>
          Email
        </Label>
        <input
          id="email"
          type="email"
          required
          autoComplete="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* What do you need + date */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
        <div>
          <Label htmlFor="jobType">What do you need?</Label>
          <SelectField
            id="jobType"
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
            options={CONTACT_PAGE_DATA.jobTypeOptions}
            placeholder="Select an option"
          />
        </div>
        <div>
          <Label htmlFor="shootDate" required>
            Wedding or event date
          </Label>
          <input
            id="shootDate"
            type="date"
            required
            name="shootDate"
            value={formData.shootDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <Label htmlFor="message" required>
          Tell me more
        </Label>
        <textarea
          id="message"
          rows={4}
          required
          name="message"
          placeholder="Tell me about the day, the look you have in mind, or any references you love."
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* How did you hear about me */}
      <div>
        <Label htmlFor="referralSource">How did you hear about me?</Label>
        <SelectField
          id="referralSource"
          name="referralSource"
          value={formData.referralSource}
          onChange={handleChange}
          options={CONTACT_PAGE_DATA.referralOptions}
          placeholder="Select an option"
        />
      </div>

      {/* Submit */}
      <div className="pt-4">
        {status === "error" && (
          <p role="alert" className="mb-6 font-sans text-sm text-red-700">
            {errorMessage}
          </p>
        )}

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-ink-500">* Required</p>
          <button
            type="submit"
            disabled={status === "sending"}
            className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden border border-ink-900/70 px-9 py-4 font-sans text-xs font-medium uppercase tracking-[0.3em] text-ink-900 transition-colors duration-500 hover:text-paper disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {/* Fill that slides up on hover */}
            <span
              aria-hidden
              className="absolute inset-0 translate-y-full bg-ink-900 transition-transform duration-500 ease-out group-hover:translate-y-0"
            />
            <span className="relative">
              {status === "sending" ? "Sending…" : "Send Inquiry"}
            </span>
            <ArrowUpRight
              size={14}
              className="relative transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </form>
  );
}