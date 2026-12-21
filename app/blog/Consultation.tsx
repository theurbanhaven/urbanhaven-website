"use client";

import { useState, useRef, type FormEvent } from "react";

import { properties, budgets, validate } from "./field";

import { saveConsultation } from "./saveConsultation";

export default function Consultation({ slug }: { slug: string }) {
  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState(false);

  const [error, setError] = useState("");

  const submitting = useRef(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting.current || loading || success) {
      return;
    }

    const form = e.currentTarget;

    const formData = new FormData(form);

    const fields = Object.fromEntries(formData);

    const lead = validate({
      ...fields,
      slug,
      consent: fields.consent === "on"
    });

    if (!lead) {
      setError("Please enter valid details and a 10-digit mobile number.");

      return;
    }

    submitting.current = true;

    setLoading(true);
    setError("");

    try {
      await saveConsultation(lead);

      setSuccess(true);

      form.reset();
    } catch (error) {
      const err = error as {
        code?: string;
      };

      console.error("Firebase submission error:", err.code);

      setError("Unable to submit your enquiry. Please try again.");
    } finally {
      submitting.current = false;

      setLoading(false);
    }
  };

  const inputStyle =
    "mt-2 w-full rounded-xl border border-[#f1e3e0] bg-white px-4 py-3 text-sm text-[#1a1a1a] outline-none transition-all focus:border-[#f95b48] focus:ring-2 focus:ring-[#f95b48]/20";

  return (
    <section
      id="consultation"
      className="my-12 scroll-mt-28 overflow-hidden rounded-3xl border border-[#f1e3e0] bg-[#fff6f4] p-5 shadow-sm sm:p-8"
    >
      <div className="mb-7 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f95b48]">
          UrbanHaven Interiors
        </span>

        <h2 className="mt-3 text-2xl font-semibold text-[#1a1a1a] sm:text-3xl">
          Book a Free Design
          <span className="text-[#f95b48]"> Consultation</span>
        </h2>

        <p className="mt-3 text-sm text-[#7a7a7a]">
          Share your requirements and get a personalised interior design
          estimate.
        </p>
      </div>

      {success ? (
        <div
          role="status"
          className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl text-white">
            ✓
          </div>

          <h3 className="mt-4 text-xl font-semibold text-green-800">
            Thank You!
          </h3>

          <p className="mt-2 text-sm text-green-700">
            Your consultation request has been submitted successfully. Our team
            will contact you soon.
          </p>

          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="mt-5 text-sm font-medium text-[#f95b48] underline"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <fieldset
            disabled={loading}
            className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {/* Full Name */}

            <label className="text-sm font-medium text-[#1a1a1a]">
              Full Name *
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
                className={inputStyle}
              />
            </label>

            {/* Email */}

            <label className="text-sm font-medium text-[#1a1a1a]">
              Email Address *
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                maxLength={254}
                required
                className={inputStyle}
              />
            </label>

            {/* Mobile Number */}

            <label className="text-sm font-medium text-[#1a1a1a]">
              Mobile Number *
              <input
                type="tel"
                name="mobileNumber"
                placeholder="Enter mobile number"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                onInput={(e) => {
                  e.currentTarget.value = e.currentTarget.value.replace(
                    /\D/g,
                    ""
                  );
                }}
                required
                className={inputStyle}
              />
            </label>

            {/* Property Type */}

            <label className="text-sm font-medium text-[#1a1a1a]">
              Property Type *
              <select
                name="propertyType"
                defaultValue=""
                required
                className={inputStyle}
              >
                <option value="" disabled>
                  Select property type
                </option>

                {properties.map((property) => (
                  <option key={property} value={property}>
                    {property}
                  </option>
                ))}
              </select>
            </label>

            {/* Location */}

            <label className="text-sm font-medium text-[#1a1a1a]">
              Location *
              <input
                type="text"
                name="location"
                placeholder="Enter city or locality"
                minLength={2}
                maxLength={150}
                required
                className={inputStyle}
              />
            </label>

            {/* Budget */}

            <label className="text-sm font-medium text-[#1a1a1a]">
              Budget *
              <select
                name="budget"
                defaultValue=""
                required
                className={inputStyle}
              >
                <option value="" disabled>
                  Select your budget
                </option>

                {budgets.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </label>

            {/* Spam protection */}

            <input
              type="text"
              name="website"
              hidden
              tabIndex={-1}
              autoComplete="off"
            />

            {/* Consent */}

            <label className="flex items-start gap-3 text-xs leading-5 text-[#4b4b4b] sm:col-span-2">
              <input
                type="checkbox"
                name="consent"
                required
                className="mt-1 accent-[#f95b48]"
              />

              <span>
                I agree that UrbanHaven may store my details and contact me
                regarding my interior design requirements.
              </span>
            </label>
          </fieldset>

          {/* Error message */}

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-center text-sm text-red-600"
            >
              {error}
            </p>
          )}

          {/* Submit button */}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-[linear-gradient(135deg,#ff7a66,#f95b48)] px-6 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Submitting...
              </>
            ) : (
              "Get Free Consultation →"
            )}
          </button>
        </form>
      )}
    </section>
  );
}
