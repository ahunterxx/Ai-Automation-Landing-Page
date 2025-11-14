"use client";

import { FormEvent, useMemo, useState } from "react";

const businessOptions = [
  { value: "", label: "Select your business type" },
  { value: "dental-clinic", label: "🦷 Dental Clinic" },
  { value: "gym", label: "🏋️ Gym" },
  { value: "real-estate", label: "🏠 Real Estate" },
  { value: "clothing-brand", label: "👔 Clothing Brand" },
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  businessType: string;
  notes: string;
};

export function LeadForm() {
  const initialState = useMemo<FormState>(
    () => ({
      name: "",
      phone: "",
      email: "",
      businessType: "",
      notes: "",
    }),
    [],
  );
  const [values, setValues] = useState<FormState>(initialState);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [error, setError] = useState<string | null>(null);

  const handleChange =
    (field: keyof FormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
      setStatus("idle");
      setError(null);
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const requiredFields: Array<keyof FormState> = [
      "name",
      "phone",
      "email",
      "businessType",
    ];
    const missingField = requiredFields.find((field) => !values[field]);
    if (missingField) {
      setError("Please fill out all required fields before submitting.");
      return;
    }

    setStatus("submitting");
    try {
      // TODO: Replace with n8n webhook POST when the URL is available.
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      setValues(initialState);
    } catch (submissionError) {
      console.error("Lead form submission failed", submissionError);
      setStatus("error");
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <form className="lead-form card-surface" onSubmit={handleSubmit}>
      <div className="form-field">
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="input-control"
          placeholder="John Doe"
          value={values.name}
          onChange={handleChange("name")}
          required
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="phone">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          className="input-control"
          placeholder="+1 (555) 000-0000"
          value={values.phone}
          onChange={handleChange("phone")}
          required
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="input-control"
          placeholder="john@example.com"
          value={values.email}
          onChange={handleChange("email")}
          required
        />
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="businessType">
          Business Type
        </label>
        <select
          id="businessType"
          name="businessType"
          className="input-control"
          value={values.businessType}
          onChange={handleChange("businessType")}
          required
        >
          {businessOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="notes">
          What do you need?
        </label>
        <textarea
          id="notes"
          name="notes"
          className="input-control resize-none"
          rows={4}
          placeholder="Tell us about your business needs and how we can help..."
          value={values.notes}
          onChange={handleChange("notes")}
        />
      </div>

      <div aria-live="polite" className="text-sm text-[#1f4eff]">
        {status === "success" && "Thanks! We received your request."}
      </div>
      {error && <p className="text-sm text-[#e5534b]">{error}</p>}

      <button
        type="submit"
        className="cta-submit"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending..." : "Submit Request"}
      </button>
    </form>
  );
}

