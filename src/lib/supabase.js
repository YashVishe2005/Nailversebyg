import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

function ensureClient() {
  if (!supabase) {
    throw new Error('Supabase configuration is missing. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
  }
  return supabase;
}

export async function submitBooking(payload) {
  const client = ensureClient();
  const { error } = await client.from('bookings').insert([
    {
      booking_ref: payload.bookingRef,
      visit_mode: payload.visitMode,
      customer_name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || null,
      service: payload.service,
      city: payload.city,
      preferred_date: payload.date || null,
      time_slot: payload.timeSlot,
      notes: payload.notes?.trim() || null,
    },
  ]);

  if (error) {
    throw new Error(error.message || 'Could not save your booking. Please try again.');
  }
}

export async function submitOrder(payload) {
  const client = ensureClient();
  const { error } = await client.from('orders').insert([
    {
      order_ref: payload.orderId,
      customer_name: payload.customer.name.trim(),
      customer_phone: payload.customer.phone.trim(),
      delivery_mode: payload.deliveryMode,
      city: payload.deliveryMode === 'delivery' ? payload.customer.city : 'Kalyan Studio Pickup',
      address: payload.deliveryMode === 'delivery' ? payload.customer.address.trim() : null,
      items: payload.items,
      promo_code: payload.promoCode || null,
      subtotal: payload.subtotal,
      discount: payload.discount,
      shipping_fee: payload.shippingFee,
      grand_total: payload.grandTotal,
    },
  ]);

  if (error) {
    throw new Error(error.message || 'Could not place your order. Please try again.');
  }
}

export async function submitInquiry(payload) {
  const client = ensureClient();
  const { error } = await client.from('inquiries').insert([
    {
      inquiry_ref: payload.inquiryRef,
      customer_name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || null,
      topic: payload.topic,
      message: payload.message.trim(),
    },
  ]);

  if (error) {
    throw new Error(error.message || 'Could not send your inquiry. Please try again.');
  }
}
