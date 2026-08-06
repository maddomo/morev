"use client";

import { useState } from "react";

import { api } from "~/trpc/react";

import { ArrowIcon, CheckIcon } from "./icons";

const initialForm = {
  name: "",
  business: "",
  email: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState(initialForm);

  const contact = api.review.contact.useMutation({
    onSuccess: () => setForm(initialForm),
  });

  const update = (field: keyof typeof initialForm) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((previous) => ({ ...previous, [field]: event.target.value }));

  return (
    <section id="anfrage" className="border-t border-white/5 bg-ink-900/40">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold-500">
            Anfrage
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Sag mir kurz, wo du stehst.
          </h2>
          <p className="mt-4 max-w-md text-white/55">
            Ich schaue mir dein Google-Profil an und melde mich innerhalb von 24
            Stunden mit einer konkreten Empfehlung – welches Format zu deinem
            Betrieb passt und wie viele Schilder sinnvoll sind.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-white/65">
            {[
              "Unverbindlich und kostenlos",
              "Antwort innerhalb von 24 Stunden",
              "Beratung direkt von mir, kein Callcenter",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckIcon className="size-4 shrink-0 text-mint-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <form
          className="rounded-2xl border border-white/10 bg-ink-900 p-7"
          onSubmit={(event) => {
            event.preventDefault();
            contact.mutate({
              name: form.name,
              business: form.business,
              email: form.email,
              message: form.message || undefined,
            });
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Dein Name"
              value={form.name}
              onChange={update("name")}
              placeholder="Max Mustermann"
              required
            />
            <Field
              label="Betrieb"
              value={form.business}
              onChange={update("business")}
              placeholder="Trattoria Bella"
              required
            />
          </div>

          <div className="mt-4">
            <Field
              label="E-Mail"
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="max@trattoria-bella.de"
              required
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-white/70">
              Nachricht <span className="text-white/35">(optional)</span>
              <textarea
                rows={4}
                value={form.message}
                onChange={update("message")}
                placeholder="Wir hätten gern 12 Tischaufsteller …"
                className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-ink-950 px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 focus:border-gold-500 focus:outline-none"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={contact.isPending}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 font-semibold text-ink-950 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {contact.isPending ? "Wird gesendet …" : "Anfrage senden"}
            {!contact.isPending && <ArrowIcon className="size-4" />}
          </button>

          {contact.data && (
            <p
              role="status"
              className="mt-4 flex items-start gap-2 rounded-lg border border-mint-500/30 bg-mint-500/10 px-4 py-3 text-sm text-mint-400"
            >
              <CheckIcon className="mt-0.5 size-4 shrink-0" />
              {contact.data.message}
            </p>
          )}

          {contact.error && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {contact.error.data?.zodError?.fieldErrors
                ? Object.values(contact.error.data.zodError.fieldErrors)
                    .flat()
                    .join(" ")
                : "Da ist etwas schiefgelaufen. Bitte versuch es noch einmal."}
            </p>
          )}

          <p className="mt-4 text-xs leading-relaxed text-white/35">
            Deine Daten werden ausschließlich zur Bearbeitung deiner Anfrage
            verwendet.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-sm font-medium text-white/70">
      {label}
      <input
        {...props}
        className="mt-1.5 w-full rounded-lg border border-white/10 bg-ink-950 px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 focus:border-gold-500 focus:outline-none"
      />
    </label>
  );
}
