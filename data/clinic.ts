export interface TreatmentItem {
  id: string;
  category: 'implants' | 'rct' | 'prosthodontics' | 'surgery';
  tag: string;
  title: string;
  desc: string;
  highlight: string;
  icon: 'sparkles' | 'shield-plus' | 'gem' | 'stethoscope' | 'smile';
}

export interface ReviewItem {
  id: string;
  tag: 'rct' | 'care' | 'value';
  label: string;
  quote: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const CLINIC = {
  name: 'Dr. Junaid Alam Khan',
  subtitle: 'Dental Care Clinic & Implant Centre',
  phoneDisplay: '075058 38945',
  phoneTel: '+917505838945',
  whatsappDigits: '917505838945',
  rating: '5.0',
  reviewCount: 281,
  city: 'Shahjahanpur',
  area: 'Bijlipura, Shahjahanpur, UP',
  address:
    'Anta Chauraha Rd, opposite Old District Hospital, Bijlipura, Shahjahanpur, Rahchulia, Uttar Pradesh 242001',
  hoursShort: 'Mon–Sat · 9:30 AM – 9:30 PM',
  mapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x399fbdcba3ba7c7b:0x53894ab3dae1ebde?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implants',
    category: 'implants',
    tag: 'Implantology',
    title: 'Dental Implants & Full-Mouth Rehab',
    desc: 'Permanent, natural-looking tooth replacement designed to restore bite strength, facial aesthetics, and long-term oral comfort.',
    highlight: 'Permanent Titanium Solutions',
    icon: 'sparkles',
  },
  {
    id: 'rct',
    category: 'rct',
    tag: 'Endodontics',
    title: 'Painless Root Canal Treatment (RCT)',
    desc: 'Gentle root canal therapy praised by Shahjahanpur patients for relieving toothache comfortably while saving your natural tooth.',
    highlight: 'Gentle & Painless Procedure',
    icon: 'shield-plus',
  },
  {
    id: 'crowns',
    category: 'prosthodontics',
    tag: 'Prosthodontics',
    title: 'Ceramic Crowns, Bridges & Dentures',
    desc: 'Precision-fitted zirconia crowns, fixed bridges, and comfortable dentures crafted for natural appearance and lasting durability.',
    highlight: 'Custom Smile Restoration',
    icon: 'gem',
  },
  {
    id: 'surgery',
    category: 'surgery',
    tag: 'Oral Surgery',
    title: 'Oral & Maxillofacial Surgery',
    desc: 'Safe impacted wisdom tooth extractions and surgical dental procedures performed with thorough clinical explanation and attentive post-care.',
    highlight: 'Safe Surgical Care',
    icon: 'stethoscope',
  },
  {
    id: 'family',
    category: 'surgery',
    tag: 'Preventive & Cosmetic',
    title: 'Cosmetic Dentistry & Family Check-up',
    desc: 'Routine oral check-ups, scaling, tooth-colored fillings, and smile enhancement for adults and children at fair local pricing.',
    highlight: 'Complete Family Dental Care',
    icon: 'smile',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    tag: 'care',
    label: 'Doctor & Communication',
    quote:
      'Dr. Junaid is an excellent dentist in Shahjahanpur. His behavior, way of communicating and ability to understand a patient’s problems are truly commendable. He deals with patients in a very professional and compassionate manner.',
  },
  {
    id: 'r2',
    tag: 'rct',
    label: 'Painless RCT',
    quote: 'Painless RCT, good services and staff behaviour very good.',
  },
  {
    id: 'r3',
    tag: 'value',
    label: 'Fair & Affordable',
    quote: 'Very intelligent doctor & not expensive.',
  },
  {
    id: 'r4',
    tag: 'care',
    label: 'Best Treatment',
    quote: 'Great experience with Dr. Junaid and staff with best treatment.',
  },
  {
    id: 'r5',
    tag: 'care',
    label: 'Polite Care',
    quote: 'Nice treatment and very polite in nature.',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'Is Root Canal Treatment (RCT) painful at the clinic?',
    a: 'Patients consistently describe their root canal experience here as painless and gentle. Dr. Junaid explains each step clearly beforehand to keep anxious patients completely comfortable.',
  },
  {
    q: 'What are the clinic timings and is it open on Sundays?',
    a: 'The clinic is open Monday to Saturday from 9:30 AM to 9:30 PM. It remains closed on Sundays. You can book morning, afternoon, or evening slots directly on WhatsApp.',
  },
  {
    q: 'Where exactly is the clinic located in Shahjahanpur?',
    a: 'Dr. Junaid Alam Khan (Dental Care Clinic & Implant Centre) is located on Anta Chauraha Rd, opposite Old District Hospital, Bijlipura, Shahjahanpur, Uttar Pradesh 242001.',
  },
  {
    q: 'Do you offer Dental Implants and Ceramic Crowns?',
    a: 'Yes. As a dedicated Dental Care Clinic & Implant Centre, we provide permanent dental implants, fixed prosthodontics, ceramic/zirconia crowns, bridges, and oral surgery.',
  },
  {
    q: 'How do I confirm my appointment?',
    a: 'Fill out the quick booking form above and tap "Send Appointment on WhatsApp", or call/WhatsApp 075058 38945 directly for immediate slot confirmation.',
  },
];

export const TIME_SLOTS = [
  { label: 'Morning', sub: '9:30 – 1:00', value: 'Morning (9:30 AM – 1:00 PM)' },
  { label: 'Afternoon', sub: '1:00 – 5:00', value: 'Afternoon (1:00 PM – 5:00 PM)' },
  { label: 'Evening', sub: '5:00 – 9:30', value: 'Evening (5:00 PM – 9:30 PM)' },
];
