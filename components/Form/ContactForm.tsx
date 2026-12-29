"use client";

import { useState } from "react";
import {
    RiSendPlaneLine,
    RiCheckLine,
    RiLoader4Line,
    RiUserLine,
    RiPhoneLine,
    RiMailLine,
    RiMapPinLine,
    RiToolsLine,
    RiMessage2Line,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";

const services = [
    "Battery replacement",
    "Engine diagnostics",
    "Oil & fluid service",
    "Tire & wheel service",
    "Lockout assistance",
    "Electrical repair",
    "Other / not sure",
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
    const [status, setStatus] = useState<Status>("idle");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("submitting");

        const formData = new FormData(e.currentTarget);
        const payload = Object.fromEntries(formData.entries());

        try {
            // TODO: replace with your actual endpoint (Resend, Formspree, API route, etc.)
            // Example:
            // await fetch("/api/contact", { method: "POST", body: JSON.stringify(payload), headers: { "Content-Type": "application/json" } });
            await new Promise((resolve) => setTimeout(resolve, 900)); // demo delay
            console.log("Contact form submitted:", payload);
            setStatus("success");
        } catch (err) {
            console.error(err);
            setStatus("error");
        }
    }

    /* ---------- Success state ---------- */
    if (status === "success") {
        return (
            <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
                    <RiCheckLine className="size-8 text-primary" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                    Message sent!
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    Thanks for reaching out. Our team will get back to you within{" "}
                    <strong className="font-medium text-foreground">~15 minutes</strong>
                    . For urgent issues, call us directly.
                </p>
                <a
                    href={SiteConfig.numberCallLink}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90"
                >
                    <RiPhoneLine className="size-4" />
                    Call {SiteConfig.displayNumber}
                </a>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name + Phone */}
            <div className="grid gap-4 sm:grid-cols-2">
                <Field
                    icon={RiUserLine}
                    label="Full name"
                    name="name"
                    type="text"
                    placeholder="Ahmed Khan"
                    required
                />
                <Field
                    icon={RiPhoneLine}
                    label="Phone"
                    name="phone"
                    type="tel"
                    placeholder="+974 5555 0000"
                    required
                />
            </div>

            {/* Email */}
            <Field
                icon={RiMailLine}
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
            />

            {/* Location */}
            <Field
                icon={RiMapPinLine}
                label="Your location"
                name="location"
                type="text"
                placeholder="e.g. Qatar Sports City, Doha"
                required
            />

            {/* Service */}
            <div>
                <label
                    htmlFor="service"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground"
                >
                    <RiToolsLine className="size-3.5 text-primary" />
                    What do you need help with?
                </label>
                <select
                    id="service"
                    name="service"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                    <option value="" disabled>
                        Select a service
                    </option>
                    {services.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
            </div>

            {/* Message */}
            <div>
                <label
                    htmlFor="message"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground"
                >
                    <RiMessage2Line className="size-3.5 text-primary" />
                    Describe the issue
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Make, model, year, and what's happening with the car..."
                    className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
            </div>

            {/* Error state */}
            {status === "error" && (
                <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
                    Something went wrong. Please try again or call us directly.
                </div>
            )}

            {/* Submit */}
            <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 disabled:cursor-not-allowed disabled:opacity-70"
            >
                {status === "submitting" ? (
                    <>
                        <RiLoader4Line className="size-4.5 animate-spin" />
                        Sending...
                    </>
                ) : (
                    <>
                        <RiSendPlaneLine className="size-4.5" />
                        Send message
                    </>
                )}
            </button>

            {/* Privacy microcopy */}
            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                By submitting, you agree we may contact you about your request. We
                never share your details.
            </p>
        </form>
    );
}

/* ---------- Reusable field ---------- */

function Field({
    icon: Icon,
    label,
    name,
    type,
    placeholder,
    required,
}: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    name: string;
    type: string;
    placeholder: string;
    required?: boolean;
}) {
    return (
        <div>
            <label
                htmlFor={name}
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground"
            >
                <Icon className="size-3.5 text-primary" />
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                required={required}
                autoComplete={
                    name === "name"
                        ? "name"
                        : name === "phone"
                          ? "tel"
                          : name === "email"
                            ? "email"
                            : "off"
                }
                className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
        </div>
    );
}