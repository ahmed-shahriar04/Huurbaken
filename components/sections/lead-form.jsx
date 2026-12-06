"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/i18n/language-provider";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  address: "",
  postcode: "",
  type: "",
  units: "",
  message: "",
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s()-]+$/;
const MAX_MESSAGE_LENGTH = 1000;

/**
 * Returns a translation KEY (not a sentence) or null.
 * Keys are translated at render time, so error messages switch language instantly.
 */
function validateField(name, rawValue) {
  const value = typeof rawValue === "string" ? rawValue.trim() : rawValue;

  switch (name) {
    case "name":
      if (!value) return "form.errors.required";
      if (value.length < 2) return "form.errors.name";
      return null;

    case "email":
      if (!value) return "form.errors.required";
      return EMAIL_PATTERN.test(value) ? null : "form.errors.email";

    case "phone":
      if (!value) return "form.errors.required";
      if (!PHONE_PATTERN.test(value) || value.replace(/\D/g, "").length < 7) {
        return "form.errors.phone";
      }
      return null;

    case "address":
    case "postcode":
    case "type":
      return value ? null : "form.errors.required";

    case "units":
      if (!value) return null; // optional
      return /^\d+$/.test(value) && Number(value) >= 1 ? null : "form.errors.units";

    case "message":
      return rawValue.length > MAX_MESSAGE_LENGTH ? "form.errors.message" : null;

    case "consent":
      return rawValue ? null : "form.errors.consent";

    default:
      return null;
  }
}

function validateAll(values) {
  return Object.keys(EMPTY_FORM).reduce((errors, name) => {
    const error = validateField(name, values[name]);
    if (error) errors[name] = error;
    return errors;
  }, {});
}

function Field({ name, label, hint, error, children, className }) {
  const { t } = useLanguage();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={`lead-${name}`}>{label}</Label>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`lead-${name}-error`} className="text-sm text-terracotta-deep">
          {t(error)}
        </p>
      )}
    </div>
  );
}

export function LeadForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const refreshError = (name, value) => {
    setErrors((prev) => {
      const next = { ...prev };
      const error = validateField(name, value);
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });
  };

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Once a field shows an error, keep it live until it's fixed.
    if (errors[name]) refreshError(name, value);
  };

  const handleBlur = (name) => refreshError(name, values[name]);

  const fieldProps = (name) => ({
    id: `lead-${name}`,
    name,
    value: values[name],
    onChange: (event) => handleChange(name, event.target.value),
    onBlur: () => handleBlur(name),
    invalid: Boolean(errors[name]),
    "aria-describedby": errors[name] ? `lead-${name}-error` : undefined,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(`lead-${firstInvalid}`)?.focus();
      // Added user feedback for validation error
      alert(t("form.errors.submitError")); 
      return;
    }

    setStatus("submitting");
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setIsModalOpen(true);
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setStatus("idle");
    setIsModalOpen(false);
  };

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:gap-16">
        {/* Intro */}
        <div className="lg:col-span-2">
          <SectionHeading
            align="left"
            eyebrow={t("form.eyebrow")}
            title={t("form.title")}
            subtitle={t("form.subtitle")}
          />

          <div className="mt-10 rounded-2xl bg-mist/60 p-6">
            <h3 className="font-semibold text-ink">{t("form.aside.title")}</h3>
            <ol className="mt-4 space-y-4">
              {t("form.aside.items").map((item, i) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Form card */}
        <Card className="p-6 shadow-md sm:p-8 lg:col-span-3">
          <form noValidate onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <Field name="name" label={t("form.fields.name.label")} error={errors.name}>
              <Input
                type="text"
                autoComplete="name"
                placeholder={t("form.fields.name.placeholder")}
                {...fieldProps("name")}
              />
            </Field>

            <Field name="email" label={t("form.fields.email.label")} error={errors.email}>
              <Input
                type="email"
                autoComplete="email"
                placeholder={t("form.fields.email.placeholder")}
                {...fieldProps("email")}
              />
            </Field>

            <Field name="phone" label={t("form.fields.phone.label")} error={errors.phone}>
              <Input
                type="tel"
                autoComplete="tel"
                placeholder={t("form.fields.phone.placeholder")}
                {...fieldProps("phone")}
              />
            </Field>

            <Field name="type" label={t("form.fields.type.label")} error={errors.type}>
              <Select {...fieldProps("type")}>
                <option value="" disabled>
                  {t("form.fields.type.placeholder")}
                </option>
                {Object.entries(t("form.propertyTypes")).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </Select>
            </Field>

            <Field
              name="address"
              label={t("form.fields.address.label")}
              error={errors.address}
              className="sm:col-span-2"
            >
              <Input
                type="text"
                autoComplete="street-address"
                placeholder={t("form.fields.address.placeholder")}
                {...fieldProps("address")}
              />
            </Field>

            <Field name="postcode" label={t("form.fields.postcode.label")} error={errors.postcode}>
              <Input
                type="text"
                autoComplete="postal-code"
                placeholder={t("form.fields.postcode.placeholder")}
                {...fieldProps("postcode")}
              />
            </Field>

            <Field
              name="units"
              label={t("form.fields.units.label")}
              hint={t("form.optional")}
              error={errors.units}
            >
              <Input
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                placeholder={t("form.fields.units.placeholder")}
                {...fieldProps("units")}
              />
            </Field>

            <Field
              name="message"
              label={t("form.fields.message.label")}
              hint={t("form.optional")}
              error={errors.message}
              className="sm:col-span-2"
            >
              <Textarea
                rows={4}
                placeholder={t("form.fields.message.placeholder")}
                {...fieldProps("message")}
              />
            </Field>

            {/* Consent */}
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
                <Checkbox
                  id="lead-consent"
                  name="consent"
                  checked={values.consent}
                  invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? "lead-consent-error" : undefined}
                  onChange={(event) => handleChange("consent", event.target.checked)}
                  onBlur={() => handleBlur("consent")}
                />
                <span>{t("form.consent")}</span>
              </label>
              {errors.consent && (
                <p id="lead-consent-error" className="mt-2 text-sm text-terracotta-deep">
                  {t(errors.consent)}
                </p>
              )}
            </div>

            {status === "error" && (
              <p role="alert" className="text-sm text-terracotta-deep sm:col-span-2">
                {t("form.submitFailed")}
              </p>
            )}

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">{t("form.privacy")}</p>
              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={status === "submitting"}
                className="w-full sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" />
                    {t("form.submitting")}
                  </>
                ) : (
                  <>
                    {t("form.submit")}
                    <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* Thanks Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lead-thanks-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] transition-opacity duration-500"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-md scale-100 rounded-2xl bg-white p-6 opacity-100 shadow-xl sm:p-8 transition-all duration-500 ease-in-out"
            onClick={(event) => event.stopPropagation()}
            data-aos="zoom-in"
            data-aos-duration="500"
          >
            <div className="flex flex-col items-start gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-teal">
                <i className="fa-solid fa-circle-check text-2xl" aria-hidden="true" />
              </span>
              <h3 id="lead-thanks-title" className="text-2xl font-semibold tracking-tight text-ink">
                {t("form.success.title")}
              </h3>
              <p className="leading-relaxed text-muted">{t("form.success.text")}</p>
              <div className="mt-2 flex w-full flex-wrap items-center justify-end gap-3">
                <Button type="button" variant="outline" onClick={resetForm}>
                  {t("form.success.reset")}
                </Button>
                <Button type="button" variant="accent" onClick={() => setIsModalOpen(false)}>
                  {t("form.success.close")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}