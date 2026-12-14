import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, MessageCircle, Sparkles, AlertCircle } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/catalog';
import { submitBooking, submitInquiry } from '../lib/supabase';
import './BookingSection.css';

const TIME_SLOTS = [
  '11:00 AM',
  '12:30 PM',
  '02:30 PM',
  '04:30 PM',
  '06:30 PM',
];

const INQUIRY_TOPICS = [
  'Custom Clip-On Design Quote',
  'Bridal / Sangeet Group Booking',
  'Nail Sizing & Measurement Help',
  'Mumbai / Thane Delivery Query',
  'Other Studio Question',
];

function createRefCode(prefix) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${stamp}${rand}`;
}

export default function BookingSection({ preselectedService }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: SERVICES[1].title,
    visitMode: 'Kalyan Studio Visit',
    city: STUDIO_INFO.serviceCities[0],
    date: '',
    timeSlot: '02:30 PM',
    notes: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({
        ...prev,
        visitMode: 'Kalyan Studio Visit',
        service: preselectedService,
      }));
    }
  }, [preselectedService]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const isInquiryMode = form.visitMode === 'General Inquiry';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      if (isInquiryMode) {
        const inquiryRef = createRefCode('NVG-INQ');
        await submitInquiry({
          inquiryRef,
          name: form.name,
          phone: form.phone,
          email: form.email,
          topic: form.topic,
          message: form.message,
        });
        setConfirmation({
          type: 'inquiry',
          refCode: inquiryRef,
          name: form.name,
          topic: form.topic,
          message: form.message,
        });
      } else {
        const bookingRef = createRefCode('NVG-BK');
        await submitBooking({
          bookingRef,
          visitMode: form.visitMode,
          name: form.name,
          phone: form.phone,
          email: form.email,
          service: form.service,
          city: form.city,
          date: form.date,
          timeSlot: form.timeSlot,
          notes: form.notes,
        });
        setConfirmation({
          type: 'booking',
          refCode: bookingRef,
          ...form,
        });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = confirmation
    ? encodeURIComponent(
        confirmation.type === 'inquiry'
          ? `Hi Nailversebyg! I sent an inquiry (${confirmation.refCode}).\n` +
              `Name: ${confirmation.name}\n` +
              `Topic: ${confirmation.topic}\n` +
              `Message: ${confirmation.message}`
          : `Hi Nailversebyg! I just booked an appointment (${confirmation.refCode}).\n` +
              `Name: ${confirmation.name}\n` +
              `Service: ${confirmation.service}\n` +
              `Mode: ${confirmation.visitMode}\n` +
              `Area: ${confirmation.city}\n` +
              `Date & Time: ${confirmation.date || 'Flexible'} at ${confirmation.timeSlot}\n` +
              `Notes: ${confirmation.notes || 'None'}`
      )
    : '';

  return (
    <>
      <section id="booking" className="nv-booking section-pad">
        <div className="container">
          <div className="nv-section-head">
            <span className="eyebrow eyebrow-centered">Book &amp; Reach Out</span>
            <h2 className="section-heading">
              Reserve Your <span className="accent">Nail Glow-Up</span>
            </h2>
            <p className="section-sub">
              Book a studio session in Kalyan West or request a bespoke clip-on consultation from
              anywhere in Mumbai.
            </p>
          </div>

          <div className="nv-booking-shell">
            <div className="nv-booking-form-wrap">
              {confirmation ? (
                <div className="nv-booking-success">
                  <div className="nv-success-icon">
                    <CheckCircle2 size={38} />
                  </div>
                  <span className="nv-booking-ref">Ref #{confirmation.refCode}</span>
                  <h3>
                    {confirmation.type === 'inquiry'
                      ? 'Inquiry Received!'
                      : 'You’re on our Nailverse List!'}
                  </h3>
                  <p>
                    {confirmation.type === 'inquiry' ? (
                      <>
                        Thank you, <strong>{confirmation.name}</strong>! Your inquiry regarding{' '}
                        <strong>{confirmation.topic}</strong> has been saved and our Kalyan studio
                        team will reach out shortly.
                      </>
                    ) : (
                      <>
                        Thank you, <strong>{confirmation.name}</strong>! We’ve saved your request
                        for <strong>{confirmation.service}</strong> ({confirmation.visitMode}) on{' '}
                        <strong>{confirmation.date || 'upcoming date'}</strong> at{' '}
                        <strong>{confirmation.timeSlot}</strong>.
                      </>
                    )}
                  </p>
                  <div className="nv-success-actions">
                    <a
                      href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-solid"
                    >
                      <MessageCircle size={17} /> Send Confirmation on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setConfirmation(null)}
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form className="nv-booking-form" onSubmit={handleSubmit}>
                  <div className="nv-mode-toggle nv-mode-toggle-3">
                    {['Kalyan Studio Visit', 'Online Clip-On Consult', 'General Inquiry'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        className={`nv-mode-btn ${form.visitMode === mode ? 'is-active' : ''}`}
                        onClick={() => {
                          setErrorMsg('');
                          handleChange('visitMode', mode);
                        }}
                      >
                        <Sparkles size={14} />
                        {mode}
                      </button>
                    ))}
                  </div>

                  {errorMsg && (
                    <div className="nv-form-error" role="alert">
                      <AlertCircle size={16} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="nv-form-row-2">
                    <label className="nv-field">
                      <span>Full Name *</span>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Ananya Sharma"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                      />
                    </label>
                    <label className="nv-field">
                      <span>WhatsApp / Phone *</span>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                      />
                    </label>
                  </div>

                  {isInquiryMode ? (
                    <>
                      <div className="nv-form-row-2">
                        <label className="nv-field">
                          <span>Inquiry Topic *</span>
                          <select
                            value={form.topic}
                            onChange={(e) => handleChange('topic', e.target.value)}
                          >
                            {INQUIRY_TOPICS.map((topic) => (
                              <option key={topic} value={topic}>
                                {topic}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="nv-field">
                          <span>Email (Optional)</span>
                          <input
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                          />
                        </label>
                      </div>

                      <label className="nv-field">
                        <span>Your Question / Custom Design Idea *</span>
                        <textarea
                          rows="4"
                          required
                          placeholder="Tell us about your outfit colors, nail sizing question, or custom clip-on request..."
                          value={form.message}
                          onChange={(e) => handleChange('message', e.target.value)}
                        />
                      </label>
                    </>
                  ) : (
                    <>
                      <div className="nv-form-row-2">
                        <label className="nv-field">
                          <span>Service / Design Choice *</span>
                          <select
                            value={form.service}
                            onChange={(e) => handleChange('service', e.target.value)}
                          >
                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.title}>
                                {s.title} ({s.price})
                              </option>
                            ))}
                            {!SERVICES.some((s) => s.title === form.service) && (
                              <option value={form.service}>{form.service}</option>
                            )}
                          </select>
                        </label>

                        <label className="nv-field">
                          <span>Your City / Area (Mumbai Region)</span>
                          <select
                            value={form.city}
                            onChange={(e) => handleChange('city', e.target.value)}
                          >
                            {STUDIO_INFO.serviceCities.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <div className="nv-form-row-2">
                        <label className="nv-field">
                          <span>
                            <Calendar size={13} /> Preferred Date *
                          </span>
                          <input
                            type="date"
                            required
                            value={form.date}
                            onChange={(e) => handleChange('date', e.target.value)}
                          />
                        </label>

                        <label className="nv-field">
                          <span>Email (Optional)</span>
                          <input
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                          />
                        </label>
                      </div>

                      <div className="nv-field">
                        <span>
                          <Clock size={13} /> Pick a Time Slot
                        </span>
                        <div className="nv-slots-row">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              className={`nv-slot-pill ${form.timeSlot === slot ? 'is-active' : ''}`}
                              onClick={() => handleChange('timeSlot', slot)}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <label className="nv-field">
                        <span>Nail Shape / Inspo Notes</span>
                        <textarea
                          rows="2"
                          placeholder="Share your nail length, inspo vibe, or event date..."
                          value={form.notes}
                          onChange={(e) => handleChange('notes', e.target.value)}
                        />
                      </label>
                    </>
                  )}

                  <button
                    type="submit"
                    className="btn-solid nv-booking-submit"
                    disabled={submitting}
                  >
                    {submitting
                      ? 'Saving...'
                      : isInquiryMode
                        ? 'Send Inquiry'
                        : 'Confirm Appointment Request'}
                  </button>
                </form>
              )}
            </div>

            <div className="nv-booking-aside">
              <div className="nv-aside-oval">
                <img
                  src="/images/burgundy-floral-french.jpg"
                  alt="Nailversebyg hand-painted studio set"
                />
              </div>
              <div className="nv-aside-info">
                <span className="eyebrow">Main Studio</span>
                <h4>Kalyan West, Maharashtra</h4>
                <p>
                  <MapPin size={15} /> {STUDIO_INFO.address}
                </p>
                <p className="nv-aside-note">
                  Walk-ins welcome on weekdays; weekend bridal &amp; custom nail-art slots fill fast!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Editorial Working Hours Banner matching reference layout */}
      <section className="nv-hours-banner">
        <div className="container nv-hours-grid">
          <div className="nv-hours-spacer" />
          <div className="nv-hours-card">
            <span className="nv-hours-eyebrow">Working Hours</span>
            <h2>Nourish Your Nails</h2>
            <div className="nv-hours-list">
              {STUDIO_INFO.hours.map((item) => (
                <div key={item.day} className="nv-hours-row">
                  <span>{item.day}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
            <a href="#booking" className="nv-hours-btn">
              Reserve Studio Slot
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
