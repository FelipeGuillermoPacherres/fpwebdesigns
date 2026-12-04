import React, {
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
} from "react";

import {
    getCountries,
    getCountryCallingCode,
    parsePhoneNumberFromString,
} from "libphonenumber-js";

const OPEN_EVENT = "fp:open-contact";

export function openContactModal() {
    window.dispatchEvent(new Event(OPEN_EVENT));
}

const content = {
    es: {
        eyebrow: "TU PRÓXIMO PROYECTO EMPIEZA AQUÍ",
        title: "Cuéntame",
        highlight: "tu idea.",
        introduction:
            "¿Una web nueva o algo que necesitas mejorar? Déjame tus datos y lo conversamos.",
        name: "Tu nombre",
        namePlaceholder: "¿Cómo te llamas?",
        email: "Correo electrónico",
        emailPlaceholder: "tu@correo.com",
        optional: "Opcional",
        phone: "Teléfono / WhatsApp",
        country: "País y código",
        phonePlaceholder: "Número de teléfono",
        contactHint:
            "Déjame tu correo o tu WhatsApp para poder contactarte.",
        message: "¿Qué tienes en mente?",
        messagePlaceholder:
            "Cuéntame un poco sobre tu negocio y lo que necesitas…",
        send: "Enviar mi idea",
        sending: "Enviando…",
        privacy:
            "Usaré tus datos únicamente para responder a tu consulta.",
        close: "Cerrar formulario",
        contactRequired: "Completa tu correo o tu teléfono.",
        nameRequired: "Escribe tu nombre.",
        messageRequired: "Cuéntame qué necesitas.",
        invalidPhone: "Revisa el número y el país seleccionado.",
        failed: "No pudimos enviar tu mensaje. Inténtalo nuevamente.",
        expired:
            "Tu sesión expiró. Recarga la página e inténtalo nuevamente.",
        tooMany:
            "Has realizado varios intentos. Espera un momento antes de volver a enviar.",
        received: "MENSAJE RECIBIDO",
        thanks: "¡Gracias por",
        thanksHighlight: "escribirme!",
        success: "Dentro de poco nos comunicaremos contigo.",
        done: "Listo",
    },
    en: {
        eyebrow: "YOUR NEXT PROJECT STARTS HERE",
        title: "Tell me",
        highlight: "your idea.",
        introduction:
            "A new website or something you want to improve? Leave your details and let's talk.",
        name: "Your name",
        namePlaceholder: "What's your name?",
        email: "Email address",
        emailPlaceholder: "you@example.com",
        optional: "Optional",
        phone: "Phone / WhatsApp",
        country: "Country and calling code",
        phonePlaceholder: "Phone number",
        contactHint:
            "Leave your email or WhatsApp number so I can contact you.",
        message: "What do you have in mind?",
        messagePlaceholder:
            "Tell me a little about your business and what you need…",
        send: "Send my idea",
        sending: "Sending…",
        privacy:
            "I'll only use your details to respond to your inquiry.",
        close: "Close form",
        contactRequired: "Enter your email or phone number.",
        nameRequired: "Enter your name.",
        messageRequired: "Tell me what you need.",
        invalidPhone: "Check the phone number and selected country.",
        failed: "We couldn't send your message. Please try again.",
        expired: "Your session expired. Refresh the page and try again.",
        tooMany:
            "You've made several attempts. Please wait before trying again.",
        received: "MESSAGE RECEIVED",
        thanks: "Thanks for",
        thanksHighlight: "reaching out!",
        success: "We'll be in touch with you soon.",
        done: "Done",
    },
};

function createEmptyForm() {
    return {
        name: "",
        email: "",
        phone: "",
        message: "",
        website: "",
    };
}

export default function ContactModal({
 lang = "es",
 endpoint = "/contact",
 defaultCountry = "US",
}) {
    const id = useId();
    const dialogRef = useRef(null);
    const firstInputRef = useRef(null);
    const successRef = useRef(null);
    const triggerRef = useRef(null);
    const sendingRef = useRef(false);

    const language = lang === "en" ? "en" : "es";
    const text = content[language];

    const initialCountry = getCountries().includes(defaultCountry)
        ? defaultCountry
        : "PE";

    const [form, setForm] = useState(createEmptyForm);
    const [country, setCountry] = useState(initialCountry);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const countries = useMemo(() => {
        const names = new Intl.DisplayNames([language], {
            type: "region",
        });

        const preferred = ["PE", "US", "CL", "MX", "CO"];

        return getCountries()
            .map((code) => ({
                code,
                name: names.of(code) ?? code,
                callingCode: getCountryCallingCode(code),
            }))
            .sort((a, b) => {
                const aIndex = preferred.indexOf(a.code);
                const bIndex = preferred.indexOf(b.code);

                if (aIndex !== -1 && bIndex !== -1) {
                    return aIndex - bIndex;
                }

                if (aIndex !== -1) return -1;
                if (bIndex !== -1) return 1;

                return a.name.localeCompare(b.name, language);
            });
    }, [language]);

    useEffect(() => {
        const dialog = dialogRef.current;

        function open() {
            if (dialog.open) return;

            triggerRef.current = document.activeElement;
            dialog.showModal();
            firstInputRef.current?.focus();
        }

        function handleClose() {
            // Limpia siempre, incluso si se cierra desde otro código.
            setForm(createEmptyForm());
            setCountry(initialCountry);
            setErrors({});
            setError("");
            setSent(false);

            if (triggerRef.current instanceof HTMLElement) {
                triggerRef.current.focus();
            }
        }

        window.addEventListener(OPEN_EVENT, open);
        dialog.addEventListener("close", handleClose);

        return () => {
            window.removeEventListener(OPEN_EVENT, open);
            dialog.removeEventListener("close", handleClose);

            if (dialog.open) dialog.close();
        };
    }, [initialCountry]);

    useEffect(() => {
        if (sent) successRef.current?.focus();
    }, [sent]);

    function close() {
        // Evita cerrar durante el envío para no generar duplicados.
        if (sendingRef.current) return;

        dialogRef.current?.close();
    }

    function update(event) {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));

        setErrors((current) => ({
            ...current,
            [name]: undefined,
        }));

        setError("");
    }

    function updateCountry(event) {
        setCountry(event.target.value);

        setErrors((current) => ({
            ...current,
            phone: undefined,
        }));

        setError("");
    }

    function fieldError(name) {
        const value = errors[name];
        return Array.isArray(value) ? value[0] : value;
    }

    function renderError(name) {
        const message = fieldError(name);

        return message ? (
            <span
                className="fp-contact-modal__field-error"
                id={`${id}-${name}-error`}
            >
                {message}
            </span>
        ) : null;
    }

    async function submit(event) {
        event.preventDefault();

        if (sendingRef.current) return;

        const payload = Object.fromEntries(
            Object.entries(form).map(([key, value]) => [
                key,
                value.trim(),
            ])
        );

        setErrors({});
        setError("");

        if (!payload.name) {
            setErrors({ name: text.nameRequired });
            firstInputRef.current?.focus();
            return;
        }

        if (!payload.email && !payload.phone) {
            setError(text.contactRequired);
            document.getElementById(`${id}-email`)?.focus();
            return;
        }

        let internationalPhone = "";

        if (payload.phone) {
            const parsedPhone = parsePhoneNumberFromString(
                payload.phone,
                country
            );

            const selectedCallingCode =
                getCountryCallingCode(country);

            if (
                !parsedPhone ||
                !parsedPhone.isValid() ||
                parsedPhone.countryCallingCode !== selectedCallingCode
            ) {
                setErrors({ phone: text.invalidPhone });
                document.getElementById(`${id}-phone`)?.focus();
                return;
            }

            // Formato internacional: +519XXXXXXXX, +1813XXXXXXX, etc.
            internationalPhone = parsedPhone.number;
        }

        if (!payload.message) {
            setErrors({ message: text.messageRequired });
            document.getElementById(`${id}-message`)?.focus();
            return;
        }

        sendingRef.current = true;
        setSending(true);

        const controller = new AbortController();
        const timeout = window.setTimeout(
            () => controller.abort(),
            20000
        );

        try {
            const response = await fetch(endpoint, {
                method: "POST",
                credentials: "same-origin",
                signal: controller.signal,
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN":
                        document
                            .querySelector('meta[name="csrf-token"]')
                            ?.getAttribute("content") ?? "",
                },
                body: JSON.stringify({
                    ...payload,
                    phone: internationalPhone,
                    phone_country: internationalPhone ? country : null,
                    lang: language,
                }),
            });

            const data = await response.json().catch(() => null);

            if (!response.ok) {
                if (response.status === 422) {
                    setErrors(data?.errors ?? {});
                    setError(data?.message || text.failed);
                } else if (response.status === 419) {
                    setError(text.expired);
                } else if (response.status === 429) {
                    setError(text.tooMany);
                } else {
                    setError(text.failed);
                }

                return;
            }

            if (data?.success !== true) {
                setError(text.failed);
                return;
            }

            setForm(createEmptyForm());
            setSent(true);
        } catch {
            setError(text.failed);
        } finally {
            window.clearTimeout(timeout);
            sendingRef.current = false;
            setSending(false);
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="fp-contact-modal"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-description`}
            onCancel={(event) => {
                event.preventDefault();
                close();
            }}
        >
            <div className="fp-contact-modal__inner">
                <div className="fp-contact-modal__top">
                    <div className="fp-contact-modal__brand">
                        <i
                            className="fa-solid fa-code"
                            aria-hidden="true"
                        />
                        <span>FP WEB DESIGNS</span>
                    </div>

                    <button
                        type="button"
                        className="fp-contact-modal__close"
                        aria-label={text.close}
                        onClick={close}
                        disabled={sending}
                    >
                        <i
                            className="fa-solid fa-xmark"
                            aria-hidden="true"
                        />
                    </button>
                </div>

                {sent ? (
                    <div className="fp-contact-modal__success">
                        <div className="fp-contact-modal__check">
                            <i
                                className="fa-solid fa-check"
                                aria-hidden="true"
                            />
                        </div>

                        <p className="fp-contact-modal__eyebrow">
                            {text.received}
                        </p>

                        <h2
                            id={`${id}-title`}
                            ref={successRef}
                            tabIndex={-1}
                            className="fp-contact-modal__title"
                        >
                            {text.thanks}
                            <span>{text.thanksHighlight}</span>
                        </h2>

                        <p
                            id={`${id}-description`}
                            className="fp-contact-modal__introduction"
                        >
                            {text.success}
                        </p>

                        <button
                            type="button"
                            className="fp-contact-modal__submit"
                            onClick={close}
                        >
                            {text.done}
                            <i
                                className="fa-solid fa-check"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                ) : (
                    <>
                        <p className="fp-contact-modal__eyebrow">
                            {text.eyebrow}
                        </p>

                        <h2
                            id={`${id}-title`}
                            className="fp-contact-modal__title"
                        >
                            {text.title} <span>{text.highlight}</span>
                        </h2>

                        <p
                            id={`${id}-description`}
                            className="fp-contact-modal__introduction"
                        >
                            {text.introduction}
                        </p>

                        <form
                            className="fp-contact-modal__form"
                            onSubmit={submit}
                            aria-busy={sending}
                        >
                            <fieldset disabled={sending}>
                                <div className="fp-contact-modal__field">
                                    <label htmlFor={`${id}-name`}>
                                        {text.name} <span>*</span>
                                    </label>

                                    <input
                                        ref={firstInputRef}
                                        id={`${id}-name`}
                                        name="name"
                                        autoComplete="name"
                                        placeholder={text.namePlaceholder}
                                        value={form.name}
                                        onChange={update}
                                        required
                                        maxLength={100}
                                        aria-invalid={!!fieldError("name")}
                                        aria-describedby={
                                            fieldError("name")
                                                ? `${id}-name-error`
                                                : undefined
                                        }
                                    />

                                    {renderError("name")}
                                </div>

                                <div className="fp-contact-modal__field">
                                    <label htmlFor={`${id}-email`}>
                                        {text.email}
                                        <small>{text.optional}</small>
                                    </label>

                                    <input
                                        id={`${id}-email`}
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder={text.emailPlaceholder}
                                        value={form.email}
                                        onChange={update}
                                        maxLength={254}
                                        aria-invalid={!!fieldError("email")}
                                        aria-describedby={`${id}-hint${
                                            fieldError("email")
                                                ? ` ${id}-email-error`
                                                : ""
                                        }`}
                                    />

                                    {renderError("email")}
                                </div>

                                <div className="fp-contact-modal__field">
                                    <label htmlFor={`${id}-phone`}>
                                        {text.phone}
                                    </label>

                                    <div className="fp-contact-modal__phone">
                                        <select
                                            className="fp-contact-modal__country"
                                            aria-label={text.country}
                                            value={country}
                                            onChange={updateCountry}
                                        >
                                            {countries.map((item) => (
                                                <option
                                                    key={item.code}
                                                    value={item.code}
                                                >
                                                    {item.name} (+{item.callingCode})
                                                </option>
                                            ))}
                                        </select>

                                        <input
                                            id={`${id}-phone`}
                                            name="phone"
                                            type="tel"
                                            inputMode="tel"
                                            autoComplete="tel-national"
                                            placeholder={text.phonePlaceholder}
                                            value={form.phone}
                                            onChange={update}
                                            maxLength={40}
                                            aria-invalid={!!fieldError("phone")}
                                            aria-describedby={`${id}-hint${
                                                fieldError("phone")
                                                    ? ` ${id}-phone-error`
                                                    : ""
                                            }`}
                                        />
                                    </div>

                                    {renderError("phone")}
                                </div>

                                <p
                                    className="fp-contact-modal__hint"
                                    id={`${id}-hint`}
                                >
                                    {text.contactHint}
                                </p>

                                <div className="fp-contact-modal__field">
                                    <label htmlFor={`${id}-message`}>
                                        {text.message} <span>*</span>
                                    </label>

                                    <textarea
                                        id={`${id}-message`}
                                        name="message"
                                        rows={4}
                                        placeholder={text.messagePlaceholder}
                                        value={form.message}
                                        onChange={update}
                                        required
                                        maxLength={3000}
                                        aria-invalid={!!fieldError("message")}
                                        aria-describedby={
                                            fieldError("message")
                                                ? `${id}-message-error`
                                                : undefined
                                        }
                                    />

                                    {renderError("message")}
                                </div>

                                <div
                                    className="fp-contact-modal__honeypot"
                                    aria-hidden="true"
                                    inert
                                >
                                    <label htmlFor={`${id}-website`}>
                                        Website
                                    </label>

                                    <input
                                        id={`${id}-website`}
                                        name="website"
                                        autoComplete="off"
                                        tabIndex={-1}
                                        value={form.website}
                                        onChange={update}
                                    />
                                </div>

                                {error && (
                                    <p
                                        className="fp-contact-modal__error"
                                        role="alert"
                                    >
                                        {error}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    className="fp-contact-modal__submit"
                                    disabled={sending}
                                >
                                    {sending ? text.sending : text.send}

                                    <i
                                        className={
                                            sending
                                                ? "fa-solid fa-spinner fa-spin"
                                                : "fa-solid fa-arrow-up-right-from-square"
                                        }
                                        aria-hidden="true"
                                    />
                                </button>
                            </fieldset>

                            <p className="fp-contact-modal__privacy">
                                {text.privacy}
                            </p>
                        </form>
                    </>
                )}
            </div>
        </dialog>
    );
}
