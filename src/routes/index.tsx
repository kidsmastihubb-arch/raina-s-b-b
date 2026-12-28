import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  MapPin,
  Menu,
  Mountain,
  Pause,
  Phone,
  Play,
  Star,
  X,
} from "lucide-react";

import balconyView from "@/assets/image.png";
import guestRoom from "@/assets/image-2.png";
import washroom from "@/assets/image-3.png";
import balconyDetail from "@/assets/image-4.png";
import guestRoomWide from "@/assets/image-5.png";
import propertyAtNight from "@/assets/image-6.png";
import bedsideDetail from "@/assets/image-7.png";
import roomInterior from "@/assets/image-8.png";
import rooftopAtNight from "@/assets/image-9.png";
import rooftopView from "@/assets/image-10.png";
import { bookingEnquirySchema } from "@/lib/enquiry";

const businessPhone = "07018 224032";
const phoneLink = "tel:+917018224032";
const mapLink =
  "https://www.google.com/maps/search/?api=1&query=Raina%27s%20B%20%26%20B%2C%20Chambaghat%2C%20Himachal%20Pradesh%20173213";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raina's B & B, Chambaghat | A stay in Himachal" },
      {
        name: "description",
        content:
          "A warm mountain-side stay in Chambaghat, Himachal Pradesh. Explore the rooms and views at Raina's B & B, see the 4.6 guest rating, and enquire directly.",
      },
      { property: "og:title", content: "Raina's B & B · Chambaghat" },
      {
        property: "og:description",
        content: "Make room for a slower mountain stay in Chambaghat, Himachal Pradesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [enquiryError, setEnquiryError] = useState("");
  const [enquiryLink, setEnquiryLink] = useState("");
  const enquiryForm = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const sceneryImage = document.querySelector<HTMLElement>(".scenery__photo img");
    if (!sceneryImage) return;
    const updateParallax = () => {
      const section = sceneryImage.closest(".scenery");
      if (!section) return;
      const bounds = section.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const progress = (bounds.top + bounds.height / 2 - window.innerHeight / 2) / window.innerHeight;
      sceneryImage.style.setProperty("--parallax", `${(progress * 46).toFixed(1)}px`);
    };
    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (carouselPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current === 2 ? 0 : current + 1));
    }, 6800);
    return () => window.clearInterval(timer);
  }, [carouselPaused, reducedMotion]);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -38px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (selectedPhoto === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "ArrowLeft") {
        setSelectedPhoto((current) => (current === null || current === 0 ? 9 : current - 1));
      }
      if (event.key === "ArrowRight") {
        setSelectedPhoto((current) => (current === null || current === 9 ? 0 : current + 1));
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  const handleEnquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEnquiryError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const result = bookingEnquirySchema.safeParse(values);

    if (!result.success) {
      setEnquiryError(result.error.issues[0]?.message ?? "Please check the enquiry details.");
      return;
    }

    const details = result.data;
    const message = [
      "Hello, I would like to enquire about a stay at Raina's B & B.",
      "",
      `Guest name: ${details.name}`,
      `Guest phone: ${details.phone}`,
      `Check-in: ${details.checkIn}`,
      `Check-out: ${details.checkOut}`,
      `Adults: ${details.adults}`,
      `Children: ${details.children}`,
      `Room preference: ${details.roomPreference || "Please suggest an option"}`,
      `Message: ${details.message || "—"}`,
      "",
      "I understand this is an enquiry, not a confirmed reservation.",
    ].join("\n");
    const destination = `https://wa.me/917018224032?text=${encodeURIComponent(message)}`;
    setEnquiryLink(destination);
    window.open(destination, "_blank", "noopener,noreferrer");
  };

  const movePhoto = (direction: "previous" | "next") => {
    setSelectedPhoto((current) => {
      if (current === null) return null;
      if (direction === "previous") return current === 0 ? 9 : current - 1;
      return current === 9 ? 0 : current + 1;
    });
  };

  return (
    <div className="site-shell">
      <header
        className={`site-header${isScrolled ? " site-header--scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
      >
        <a className="wordmark" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="wordmark__name">Raina&apos;s <b>B &amp; B</b></span>
          <span className="wordmark__hindi" lang="hi">रैना&apos;स ब &amp; ब</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="main-navigation" className={`main-navigation${menuOpen ? " is-open" : ""}`}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our stay</a>
          <a href="#rooms" onClick={() => setMenuOpen(false)}>The rooms</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Guest rating</a>
          <a className="nav-booking" href="#enquiry" onClick={() => setMenuOpen(false)}>
            Enquire <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-label="Welcome to Raina's B & B">
          <div className="hero__slides" aria-hidden="true">
            <div className={`hero__slide${heroSlide === 0 ? " is-active" : ""}`}>
              <img src={balconyView} alt="" fetchPriority="high" />
            </div>
            <div className={`hero__slide${heroSlide === 1 ? " is-active" : ""}`}>
              <img src={rooftopView} alt="" />
            </div>
            <div className={`hero__slide${heroSlide === 2 ? " is-active" : ""}`}>
              <img src={balconyDetail} alt="" />
            </div>
          </div>
          <div className="hero__shade" />
          <div className="hero__content">
            <p className="eyebrow eyebrow--light"><span /> CHAMBAGHAT · HIMACHAL PRADESH</p>
            <h1>A little closer<br />to the <em>mountains.</em></h1>
            <p className="hero__intro">
              Settle into a welcoming stay at Raina&apos;s B &amp; B, with room to pause and the
              hills of Himachal all around.
            </p>
            <div className="hero__actions">
              <a className="button button--cream" href="#rooms">
                Explore the rooms <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a className="button button--outline-light" href={phoneLink}>
                <Phone size={15} aria-hidden="true" /> Call to enquire
              </a>
            </div>
          </div>
          <div className="hero__bottom">
            <a className="hero__location" href="#location">
              <MapPin size={15} aria-hidden="true" /> Chambaghat, Himachal Pradesh
            </a>
            <div className="hero-controls" aria-label="Stay photo controls">
              <button
                type="button"
                className="hero-controls__pause"
                aria-label={carouselPaused || reducedMotion ? "Play stay photos" : "Pause stay photos"}
                onClick={() => setCarouselPaused((paused) => !paused)}
              >
                {carouselPaused || reducedMotion ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <button type="button" className={heroSlide === 0 ? "is-current" : ""} aria-label="Show balcony photo" onClick={() => setHeroSlide(0)} />
              <button type="button" className={heroSlide === 1 ? "is-current" : ""} aria-label="Show rooftop photo" onClick={() => setHeroSlide(1)} />
              <button type="button" className={heroSlide === 2 ? "is-current" : ""} aria-label="Show second balcony photo" onClick={() => setHeroSlide(2)} />
            </div>
          </div>
          <a href="#story" className="hero__scroll" aria-label="Scroll to discover the stay">
            <span>Scroll to discover</span><ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section className="quick-facts" aria-label="At a glance">
          <div><span className="quick-facts__label">A LOCAL STAY</span><span className="quick-facts__value">Bed &amp; breakfast</span></div>
          <span className="quick-facts__divider" aria-hidden="true" />
          <div><span className="quick-facts__label">THE SETTING</span><span className="quick-facts__value">Chambaghat, Himachal</span></div>
          <span className="quick-facts__divider" aria-hidden="true" />
          <div className="quick-facts__rating"><Star size={16} fill="currentColor" aria-hidden="true" /><span className="quick-facts__value">4.6 <small>from 15 Google reviews</small></span></div>
        </section>

        <section className="story section-pad" id="story">
          <div className="story__photo reveal">
            <img src={rooftopView} alt="Open rooftop terrace with hills beyond Raina's B & B" loading="lazy" />
            <span className="photo-note"><Mountain size={15} aria-hidden="true" /> A little breathing room</span>
          </div>
          <div className="story__copy reveal">
            <p className="eyebrow"><span /> A WARM WELCOME IN CHAMBAGHAT</p>
            <h2>Make yourself at home,<br /><em>up in the hills.</em></h2>
            <p className="lead-copy">
              Raina&apos;s B &amp; B is a bed and breakfast in Chambaghat, Himachal Pradesh—a
              comfortable place to pause, unpack and enjoy a change of pace.
            </p>
            <p className="body-copy">
              Step out to a balcony or take in the open rooftop views. Inside, find bright
              guest rooms and thoughtfully finished spaces. Come for a night on the road or
              stay a little longer; for dates, room options and what&apos;s included, just ask
              the hosts directly.
            </p>
            <a className="text-link" href="#enquiry">Ask about your stay <ArrowRight size={16} aria-hidden="true" /></a>
            <div className="story__signature"><span className="signature-line" /><span>Raina&apos;s B &amp; B <span lang="hi">· रैना&apos;स ब &amp; ब</span></span></div>
          </div>
        </section>

        <section className="rooms-section section-pad" id="rooms">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span /> FIND YOUR PLACE TO UNWIND</p>
              <h2>Rooms made for a<br /><em>restful pause.</em></h2>
            </div>
            <p className="section-heading__aside">A glimpse of the rooms and spaces.<br />Ask us which option suits your stay.</p>
          </div>
          <div className="room-grid">
            <article className="room-card reveal">
              <a className="room-card__image" href="#gallery" aria-label="See more guest room photos">
                <img src={guestRoom} alt="Guest room with a neatly made bed and soft lighting" loading="lazy" />
                <span className="image-count"><BedDouble size={14} aria-hidden="true" /> ROOM 01</span>
              </a>
              <div className="room-card__body"><h3>A calm place to settle</h3><p>A bright guest room with considered details and space to make yourself comfortable.</p><a href="#enquiry" className="room-card__link">Ask about rooms <ArrowUpRight size={14} aria-hidden="true" /></a></div>
            </article>
            <article className="room-card reveal">
              <a className="room-card__image" href="#gallery" aria-label="See more guest room photos">
                <img src={guestRoomWide} alt="Spacious guest room with beds and a small seating area" loading="lazy" />
                <span className="image-count"><BedDouble size={14} aria-hidden="true" /> ROOM 02</span>
              </a>
              <div className="room-card__body"><h3>Room to unwind</h3><p>Settle in after the day’s journey and enjoy a little breathing room indoors.</p><a href="#enquiry" className="room-card__link">Ask about rooms <ArrowUpRight size={14} aria-hidden="true" /></a></div>
            </article>
            <article className="room-card reveal">
              <a className="room-card__image" href="#gallery" aria-label="See more guest room photos">
                <img src={roomInterior} alt="Guest room interior with warm wood furnishings" loading="lazy" />
                <span className="image-count"><BedDouble size={14} aria-hidden="true" /> ROOM 03</span>
              </a>
              <div className="room-card__body"><h3>Little comforts</h3><p>Warm finishes and practical touches bring a sense of ease to your stay.</p><a href="#enquiry" className="room-card__link">Ask about rooms <ArrowUpRight size={14} aria-hidden="true" /></a></div>
            </article>
          </div>
          <p className="room-note"><Clock3 size={15} aria-hidden="true" /> Room options, rates and availability depend on your dates—please confirm with the property.</p>
        </section>

        <section className="scenery">
          <div className="scenery__photo">
            <img src={balconyView} alt="Balcony view across the hillside homes and trees of Chambaghat" loading="lazy" />
          </div>
          <div className="scenery__shade" />
          <div className="scenery__copy reveal">
            <p className="eyebrow eyebrow--light"><span /> OPEN AIR, OPEN VIEWS</p>
            <h2>Take the long<br />way back <em>outside.</em></h2>
            <p>From balcony corners to the rooftop terrace, let the fresh mountain air set the rhythm of the day.</p>
            <a className="button button--cream" href="#gallery">See the spaces <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
          <div className="scenery__stamp"><span>30°55&apos; N</span><span>HIMACHAL PRADESH</span></div>
        </section>

        <section className="spaces section-pad">
          <div className="spaces__intro reveal">
            <p className="eyebrow"><span /> THE DETAILS THAT MAKE A STAY</p>
            <h2>Easy, thoughtful<br /><em>spaces to settle into.</em></h2>
            <p className="body-copy">A look around Raina&apos;s B &amp; B, from the guest rooms to the open air.</p>
          </div>
          <div className="spaces__grid">
            <article className="space-tile reveal"><span className="space-tile__icon"><BedDouble size={19} aria-hidden="true" /></span><h3>Guest rooms</h3><p>See the room photos and ask about available options.</p></article>
            <article className="space-tile reveal"><span className="space-tile__icon"><Bath size={19} aria-hidden="true" /></span><h3>Washroom</h3><p>Take a closer look at the bathing space in the gallery.</p></article>
            <article className="space-tile reveal"><span className="space-tile__icon"><Mountain size={19} aria-hidden="true" /></span><h3>Balcony views</h3><p>Step outside and look out across the Chambaghat hillside.</p></article>
            <article className="space-tile reveal"><span className="space-tile__icon"><Compass size={19} aria-hidden="true" /></span><h3>Open rooftop</h3><p>A generous terrace with sky and hills in view.</p></article>
          </div>
          <p className="availability-note"><Check size={14} aria-hidden="true" /> Please confirm current availability, breakfast, check-in times and any additional facilities directly with the hosts.</p>
        </section>

        <section className="review-band" id="reviews">
          <div className="review-band__inner reveal">
            <div className="review-score"><Star size={23} fill="currentColor" aria-hidden="true" /><span className="review-score__number">4.6</span><span className="review-score__outof">/ 5</span></div>
            <div className="review-band__text"><p className="eyebrow eyebrow--light"><span /> GUEST RATING</p><h2>15 Google reviews.<br /><em>A helpful place to begin.</em></h2></div>
            <div className="review-band__action"><p>See the latest guest feedback and listing details on Google.</p><a className="button button--outline-light" href={mapLink} target="_blank" rel="noreferrer">View on Google Maps <ArrowUpRight size={15} aria-hidden="true" /></a></div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="section-heading section-heading--gallery reveal">
            <div><p className="eyebrow"><span /> A CLOSER LOOK</p><h2>Spaces, light &amp;<br /><em>mountain air.</em></h2></div>
            <p className="section-heading__aside">A gallery of the rooms, balconies and<br />rooftop at Raina&apos;s B &amp; B.</p>
          </div>
          <div className="photo-grid">
            <figure className="photo-grid__item photo-grid__item--large reveal"><button type="button" aria-label="Open photo 1: balcony view of the hillside" onClick={() => setSelectedPhoto(0)}><img src={balconyView} alt="Balcony overlooking trees and hillside homes in Chambaghat" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>Balcony views</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 2: guest room" onClick={() => setSelectedPhoto(1)}><img src={guestRoom} alt="Guest room with a neatly made bed" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>A room to rest</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 3: washroom" onClick={() => setSelectedPhoto(2)}><img src={washroom} alt="Tiled washroom with a basin and shower" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>Washroom details</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 4: balcony corner" onClick={() => setSelectedPhoto(3)}><img src={balconyDetail} alt="Private balcony corner with decorative screen and hillside views" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>Step into the open air</figcaption></figure>
            <figure className="photo-grid__item photo-grid__item--wide reveal"><button type="button" aria-label="Open photo 5: room with seating area" onClick={() => setSelectedPhoto(4)}><img src={guestRoomWide} alt="Guest room with beds and a seating area" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>A little room to unwind</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 6: property at night" onClick={() => setSelectedPhoto(5)}><img src={propertyAtNight} alt="Raina's B & B glowing warmly after dusk" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>After the sun goes down</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 7: bedside detail" onClick={() => setSelectedPhoto(6)}><img src={bedsideDetail} alt="Electric kettle and cups beside a guest bed" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>A quiet room detail</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 8: guest room interior" onClick={() => setSelectedPhoto(7)}><img src={roomInterior} alt="Guest room with fitted wooden storage and mirror" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>Warm wood, soft light</figcaption></figure>
            <figure className="photo-grid__item reveal"><button type="button" aria-label="Open photo 9: rooftop at night" onClick={() => setSelectedPhoto(8)}><img src={rooftopAtNight} alt="Rooftop terrace looking over Chambaghat at night" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>The hillside after dark</figcaption></figure>
            <figure className="photo-grid__item photo-grid__item--wide reveal"><button type="button" aria-label="Open photo 10: open rooftop terrace" onClick={() => setSelectedPhoto(9)}><img src={rooftopView} alt="Open rooftop terrace with a broad view of the surrounding hills" loading="lazy" /><span className="photo-grid__zoom"><ArrowUpRight size={17} aria-hidden="true" /></span></button><figcaption>Room for a breath of fresh air</figcaption></figure>
          </div>
        </section>

        <section className="arrival-section section-pad" id="arrival">
          <div className="arrival-section__heading reveal"><p className="eyebrow"><span /> BEFORE YOU ARRIVE</p><h2>A few things to<br /><em>know before you go.</em></h2></div>
          <div className="arrival-cards">
            <article className="arrival-card reveal"><span className="arrival-card__icon"><CalendarDays size={18} aria-hidden="true" /></span><div><h3>Planning your dates?</h3><p>Availability and rates may vary. Share your dates and the hosts can confirm the current options.</p></div></article>
            <article className="arrival-card reveal"><span className="arrival-card__icon"><Clock3 size={18} aria-hidden="true" /></span><div><h3>Arrival &amp; breakfast</h3><p>Ask directly about check-in and check-out times, breakfast and anything else you may need.</p></div></article>
            <article className="arrival-card reveal"><span className="arrival-card__icon"><Phone size={18} aria-hidden="true" /></span><div><h3>Prefer a quick call?</h3><p>Speak with the property to confirm room details before you travel.</p><a className="text-link" href={phoneLink}>Call {businessPhone} <ArrowRight size={14} aria-hidden="true" /></a></div></article>
          </div>
        </section>

        <section className="enquiry-section" id="enquiry">
          <div className="enquiry-section__image"><img src={balconyDetail} alt="A balcony at Raina's B & B with a view over the hillside" loading="lazy" /><div className="enquiry-section__image-note"><span>YOUR HIMACHAL STAY</span><strong>Let&apos;s plan<br />a little escape.</strong></div></div>
          <div className="enquiry-panel">
            <div className="enquiry-panel__heading"><p className="eyebrow"><span /> SEND A STAY ENQUIRY</p><h2>Tell us a little<br /><em>about your plans.</em></h2><p>Share your dates and we&apos;ll help you ask about the available options.</p></div>
            {enquiryLink ? (
              <div className="enquiry-success" role="status">
                <span className="enquiry-success__icon"><Check size={20} aria-hidden="true" /></span>
                <h3>Your enquiry is ready.</h3>
                <p>WhatsApp should open in a new tab. Review the details there and tap Send to contact Raina&apos;s B &amp; B. Your reservation is not confirmed until the property replies.</p>
                <a className="button button--forest" href={enquiryLink} target="_blank" rel="noreferrer">Continue in WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a>
                <button className="edit-enquiry" type="button" onClick={() => { setEnquiryLink(""); setEnquiryError(""); }}>Edit enquiry details</button>
              </div>
            ) : (
              <form className="enquiry-form" ref={enquiryForm} onSubmit={handleEnquirySubmit} noValidate>
                <div className="form-row">
                  <label className="form-field"><span>Guest name <b>*</b></span><input name="name" autoComplete="name" placeholder="Your name" maxLength={100} required /></label>
                  <label className="form-field"><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" placeholder="Your contact number" maxLength={20} required /></label>
                </div>
                <div className="form-row">
                  <label className="form-field"><span>Check-in <b>*</b></span><input name="checkIn" type="date" required /></label>
                  <label className="form-field"><span>Check-out <b>*</b></span><input name="checkOut" type="date" required /></label>
                </div>
                <div className="form-row form-row--three">
                  <label className="form-field"><span>Adults <b>*</b></span><input name="adults" type="number" min="1" max="20" defaultValue="2" required /></label>
                  <label className="form-field"><span>Children</span><input name="children" type="number" min="0" max="20" defaultValue="0" /></label>
                  <label className="form-field"><span>Room preference</span><select name="roomPreference" defaultValue=""><option value="">No preference</option><option value="Please suggest an option">Please suggest an option</option></select><ChevronDown className="select-chevron" size={14} aria-hidden="true" /></label>
                </div>
                <label className="form-field"><span>Anything else we should know?</span><textarea name="message" placeholder="A question or note for the hosts" maxLength={500} rows={3} /></label>
                {enquiryError && <p className="form-error" role="alert">{enquiryError}</p>}
                <button className="button button--forest form-submit" type="submit">Send booking enquiry <ArrowUpRight size={16} aria-hidden="true" /></button>
                <p className="form-disclaimer">This sends an enquiry through WhatsApp; it does not reserve a room or confirm availability.</p>
              </form>
            )}
            <a className="enquiry-call" href={phoneLink}><Phone size={14} aria-hidden="true" /> Or call {businessPhone}</a>
          </div>
        </section>

        <section className="location-section section-pad" id="location">
          <div className="location-section__copy reveal">
            <p className="eyebrow"><span /> FIND YOUR WAY HERE</p>
            <h2>See you in<br /><em>Chambaghat.</em></h2>
            <p className="body-copy">Come find Raina&apos;s B &amp; B in Himachal Pradesh. Open directions before you set off, and call the property if you need help finding the way.</p>
            <div className="contact-details">
              <div className="contact-detail"><span className="contact-detail__icon"><MapPin size={17} aria-hidden="true" /></span><div><span className="contact-detail__label">ADDRESS</span><address>Chambaghat,<br />Himachal Pradesh 173213</address></div></div>
              <div className="contact-detail"><span className="contact-detail__icon"><Phone size={17} aria-hidden="true" /></span><div><span className="contact-detail__label">CALL THE PROPERTY</span><a href={phoneLink}>{businessPhone}</a></div></div>
            </div>
            <a className="button button--forest location-button" href={mapLink} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="map-frame reveal">
            <iframe
              title="Map showing Raina's B & B in Chambaghat, Himachal Pradesh"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3422.7065725574444!2d77.09681671120761!3d30.922824974386597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f86d2610d2f93%3A0xb165d9e33ba62888!2sRaina's%20B%20%26%20B!5e0!3m2!1sen!2sin!4v1798433659010!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <a className="map-open-link" href={mapLink} target="_blank" rel="noreferrer">Open map <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__main">
          <div className="footer-brand"><a className="wordmark wordmark--footer" href="#home"><span className="wordmark__name">Raina&apos;s <b>B &amp; B</b></span><span className="wordmark__hindi" lang="hi">रैना&apos;स ब &amp; ब</span></a><p>A bed and breakfast in Chambaghat, Himachal Pradesh. Come for the views; stay at your own pace.</p></div>
          <div className="footer-links"><span className="footer-label">EXPLORE</span><a href="#story">Our stay</a><a href="#rooms">The rooms</a><a href="#gallery">Photo gallery</a><a href="#enquiry">Send an enquiry</a></div>
          <div className="footer-contact"><span className="footer-label">COME SAY HELLO</span><a href={phoneLink}>{businessPhone}</a><span>Chambaghat,<br />Himachal Pradesh 173213</span><a className="footer-map" href={mapLink} target="_blank" rel="noreferrer">Find us on Google Maps <ArrowUpRight size={13} aria-hidden="true" /></a></div>
        </div>
        <div className="site-footer__bottom"><span>© {new Date().getFullYear()} Raina&apos;s B &amp; B</span><a href="#home">Back to the top <ArrowUpRight size={13} aria-hidden="true" /></a><span>CHAMBAGHAT · HIMACHAL PRADESH</span></div>
      </footer>

      <a className="floating-call" href={phoneLink} aria-label="Call Raina's B & B"><Phone size={19} aria-hidden="true" /></a>

      {selectedPhoto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo ${selectedPhoto + 1} of 10`} onClick={(event) => { if (event.target === event.currentTarget) setSelectedPhoto(null); }}>
          <button type="button" className="lightbox__close" aria-label="Close photo viewer" onClick={() => setSelectedPhoto(null)}><X size={22} /></button>
          <button type="button" className="lightbox__previous" aria-label="Previous photo" onClick={() => movePhoto("previous")}><ChevronLeft size={25} /></button>
          <div className="lightbox__image-wrap">
            <img
              src={selectedPhoto === 0 ? balconyView : selectedPhoto === 1 ? guestRoom : selectedPhoto === 2 ? washroom : selectedPhoto === 3 ? balconyDetail : selectedPhoto === 4 ? guestRoomWide : selectedPhoto === 5 ? propertyAtNight : selectedPhoto === 6 ? bedsideDetail : selectedPhoto === 7 ? roomInterior : selectedPhoto === 8 ? rooftopAtNight : rooftopView}
              alt={selectedPhoto === 0 ? "Balcony overlooking trees and hillside homes in Chambaghat" : selectedPhoto === 1 ? "Guest room with a neatly made bed" : selectedPhoto === 2 ? "Tiled washroom with basin and shower" : selectedPhoto === 3 ? "Balcony corner and hillside view" : selectedPhoto === 4 ? "Guest room with beds and a seating area" : selectedPhoto === 5 ? "Raina's B & B after dusk" : selectedPhoto === 6 ? "Electric kettle and cups beside a guest bed" : selectedPhoto === 7 ? "Guest room with wooden storage" : selectedPhoto === 8 ? "Rooftop terrace looking over Chambaghat at night" : "Open rooftop terrace with surrounding hills"}
            />
            <p>PHOTO {selectedPhoto + 1} <span>·</span> 10</p>
          </div>
          <button type="button" className="lightbox__next" aria-label="Next photo" onClick={() => movePhoto("next")}><ChevronRight size={25} /></button>
        </div>
      )}
    </div>
  );
}