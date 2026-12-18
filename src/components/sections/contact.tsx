import { useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { StackHeading } from "@/components/ui/stack-heading";
import { useInView } from "@/hooks/use-in-view";
import { SOCIALS } from "@/lib/socials";
import { checkContact, CONTACT_LIMITS, takeSendSlot } from "@/utils/security";

/*
 * Contact details are kept out of the markup and only decoded when someone acts on them, so scrapers reading the
 * page don't find them. Nothing is sent to a server: the message opens in the visitor's own WhatsApp or Gmail.
 */
const ENC_WHATSAPP = "OTE5NzY3OTc1Mzg2"; // country code 91 + number
const ENC_EMAIL = "cmFnaHV2YW5zaGlhZGl0eWEyMjExQGdtYWlsLmNvbQ==";

const decode = (v: string) => {
  try {
    return atob(v);
  } catch {
    return "";
  }
};
const whatsappNumber = () => {
  const n = decode(ENC_WHATSAPP);
  return /^\d{11,15}$/.test(n) ? n : "";
};
const emailAddress = () => {
  const e = decode(ENC_EMAIL);
  return /^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(e) ? e : "";
};

/** Open an external URL in a new tab without giving it a handle back to this page. */
const openExternal = (url: string) => {
  const w = window.open(url, "_blank", "noopener,noreferrer");
  if (!w) window.location.assign(url); // pop-up blocked: navigate instead
};

const openEmail = (subject: string, body: string) => {
  const to = emailAddress();
  if (!to) return;
  openExternal(
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  );
};

type Channel = "whatsapp" | "email";

const compose = (name: string, message: string) => ({
  whatsapp: `Hi Aditya, I'm ${name || "…"}.\n\n${message}`,
  subject: `Hello from ${name || "…"}`,
  email: `Hi Aditya,\n\n${message}\n\n${name || "…"}`,
});

export function Contact() {
  const [ref, inView] = useInView<HTMLDivElement>("0px 0px -10% 0px");
  const [bandRef, bandIn] = useInView<HTMLDivElement>("0px 0px -5% 0px");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState(""); // honeypot: people never see it, bots fill it
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const isWa = channel === "whatsapp";

  const onChange =
    (set: (v: string) => void, max: number) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      set(e.target.value.slice(0, max));
      if (errors.length) setErrors([]);
      if (sent) setSent(false);
    };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return; // bot
    const v = checkContact(name, message);
    if (!v.valid) {
      setErrors(v.errors);
      return;
    }
    const wait = takeSendSlot();
    if (wait) {
      setErrors([`You've sent a few messages just now. Please wait ${wait} seconds and try again.`]);
      return;
    }
    const out = compose(v.name, v.message);
    if (isWa) {
      const n = whatsappNumber();
      if (!n) {
        setErrors(["WhatsApp is unavailable right now. Please use email instead."]);
        return;
      }
      openExternal(`https://wa.me/${n}?text=${encodeURIComponent(out.whatsapp)}`);
    } else {
      openEmail(out.subject, out.email);
    }
    setName("");
    setMessage("");
    setSent(true);
  };

  return (
    <div className="connect">
      <div ref={ref} data-inview={inView} className="connect-main">
        <div className="connect-head">
          <StackHeading id="connect-title" top="Let's" bottom="Connect" kTop={2.7} kBottom={5.15} max="var(--hd-max)" />
          <p className="rv connect-intro font-medium leading-[1.6] text-pearl/80 text-pretty" style={{ "--i": 3 } as CSSProperties}>
            Have an idea, a product to build or a problem worth solving? Tell me about it. I usually reply within a day.
          </p>
        </div>

        <form id="connect-form" onSubmit={onSubmit} noValidate aria-labelledby="connect-title" className="hidden" />

        <div className="connect-fields">
          <div className="rv field" style={{ "--i": 4 } as CSSProperties}>
            <label htmlFor="c-name" className="field-label">
              Your name
            </label>
            <input
              id="c-name"
              form="connect-form"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={CONTACT_LIMITS.maxName}
              value={name}
              onChange={onChange(setName, CONTACT_LIMITS.maxName)}
              className="field-input"
            />
          </div>

          <div className="rv field" style={{ "--i": 5 } as CSSProperties}>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="c-message" className="field-label">
                Your message
              </label>
              <span className="field-count" aria-hidden="true">
                {message.length}/{CONTACT_LIMITS.maxMessage}
              </span>
            </div>
            <textarea
              id="c-message"
              form="connect-form"
              name="message"
              required
              rows={3}
              maxLength={CONTACT_LIMITS.maxMessage}
              value={message}
              onChange={onChange(setMessage, CONTACT_LIMITS.maxMessage)}
              placeholder="What are we building?"
              className="field-input field-area"
            />
          </div>

          {/* honeypot */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="c-website">Website</label>
            <input
              id="c-website"
              form="connect-form"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
            />
          </div>

          <fieldset className="rv" style={{ "--i": 6 } as CSSProperties}>
            <legend className="field-label">Send it via</legend>
            <div className="channel" data-on={channel}>
              <span aria-hidden="true" className="channel-pill" />
              {(["whatsapp", "email"] as const).map((c) => (
                <label key={c} className="channel-opt" data-on={channel === c}>
                  <input
                    type="radio"
                    form="connect-form"
                    name="channel"
                    value={c}
                    checked={channel === c}
                    onChange={() => setChannel(c)}
                    className="sr-only"
                  />
                  {c === "whatsapp" ? (
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  )}
                  {c === "whatsapp" ? "WhatsApp" : "Email"}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="connect-actions rv" style={{ "--i": 7 } as CSSProperties}>
          {errors.length > 0 && (
            <ul role="alert" className="mb-4 space-y-1 text-sm font-medium text-[#ff8a92]">
              {errors.map((er) => (
                <li key={er}>{er}</li>
              ))}
            </ul>
          )}
          <button type="submit" form="connect-form" className="send group">
            {isWa ? "Send on WhatsApp" : "Send by email"}
            <ArrowUpRight
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
          <p className="mt-3 text-xs font-medium text-pearl/60" role="status">
            {sent
              ? `Opened in ${isWa ? "WhatsApp" : "Gmail"}. Hit send there and I'll get back to you.`
              : `Opens ${isWa ? "WhatsApp" : "Gmail"} with your message ready. Nothing is stored here.`}
          </p>
        </div>

        {/* Social links: take over from the nav rail here, growing into place as you scroll */}
        <nav ref={bandRef} data-inview={bandIn} className="connect-social" aria-label="Social links">
          <ul className="social-grid">
            {SOCIALS.map((s, k) => (
              <li key={s.label} className="band-cell" style={{ "--k": k } as CSSProperties}>
                <a href={s.href} target="_blank" rel="noopener noreferrer me" className="band-link">
                  <span className="band-top">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                    {s.label}
                    <ArrowUpRight className="band-arrow h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="band-handle">{s.handle}</span>
                </a>
              </li>
            ))}
            <li className="band-cell" style={{ "--k": 3 } as CSSProperties}>
              <button type="button" onClick={() => openEmail("Hello from your portfolio", "Hi Aditya,\n\n")} className="band-link">
                <span className="band-top">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Email
                  <ArrowUpRight className="band-arrow h-5 w-5" aria-hidden="true" />
                </span>
                <span className="band-handle">Write to me</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <footer className="site-foot">
        <p>Thought, Planned and Built by Aditya Raghuvanshi.</p>
      </footer>

    </div>
  );
}
