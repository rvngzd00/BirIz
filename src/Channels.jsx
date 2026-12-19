import React from "react";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faWhatsapp,
  faTiktok,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import contacts from "../generated/contacts.json";
import { social, location as office } from "../engineering/public-content.json";
import { useSite } from "./shared";

export const email = contacts.email || "info@biriz.az";
export const whatsapp =
  contacts.whatsapp && "https://wa.me/" + contacts.whatsapp.slice(1);
const logos = {
  Facebook: faFacebook,
  Instagram: faInstagram,
  LinkedIn: faLinkedin,
  TikTok: faTiktok,
  YouTube: faYoutube,
  WhatsApp: faWhatsapp,
};
export function Channels() {
  const links = { ...social, WhatsApp: whatsapp };
  return (
    <div className="channels">
      <a href={"mailto:" + email}>{email}</a>
      {contacts.phone && <a href={"tel:" + contacts.phone}>{contacts.phone}</a>}
      <div className="social">
        {Object.entries(links).map(([name, url]) => {
          if (!url || !logos[name]) return null;
          const [w, h, , , path] = logos[name].icon;
          return (
            <a key={name} href={url} aria-label={name}>
              <svg
                width="23"
                height="23"
                viewBox={"0 0 " + w + " " + h}
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={path} />
              </svg>
            </a>
          );
        })}
      </div>
    </div>
  );
}
export function MapPanel() {
  const { t } = useSite();
  if (!office) return null;
  return (
    <section className="wrap section split map">
      <div>
        <h2>{t.contact}</h2>
        <p>{office.address}</p>
        <Channels />
        <a
          className="button text"
          href={
            "https://www.google.com/maps/dir/?api=1&destination=" +
            encodeURIComponent(office.pin)
          }
        >
          {t.directions}
        </a>
      </div>
      <iframe
        title={office.address}
        src={office.embed}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
