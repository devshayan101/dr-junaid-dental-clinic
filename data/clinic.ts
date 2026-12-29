export interface TreatmentItem {
  id: string;
  category: 'implants' | 'root-canal' | 'preventive' | 'family';
  categoryLabel: string;
  name: string;
  summary: string;
  visitNote: string;
}

export interface GuidePillar {
  id: string;
  slug: string;
  tabLabel: string;
  title: string;
  intentNote: string;
  intro: string;
  points: { heading: string; detail: string }[];
  whatsappTopic: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const CLINIC = {
  name: 'Dr. Junaid Alam Khan',
  subtitle: 'Dental Care Clinic & Implant Centre',
  phoneDisplay: '075058 38945',
  phoneHref: 'tel:+917505838945',
  whatsappNumber: '917505838945',
  addressLine1: 'Anta Chauraha Rd, opposite Old District Hospital',
  addressLine2: 'Bijlipura, Shahjahanpur, Uttar Pradesh 242001',
  rating: '5.0',
  reviewCount: 281,
  hoursWeekday: '9:30 AM to 9:30 PM',
  hoursDays: 'Monday to Saturday',
  sundayStatus: 'Closed on Sunday',
  mapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x399fbdcba3ba7c7b:0x53894ab3dae1ebde?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'single-implant',
    category: 'implants',
    categoryLabel: 'Implants',
    name: 'Single and multi-tooth dental implants',
    summary:
      'Titanium implant fixtures paired with custom ceramic crowns to replace missing teeth without grinding neighbouring healthy teeth.',
    visitNote: 'Staged evaluation and placement',
  },
  {
    id: 'full-arch',
    category: 'implants',
    categoryLabel: 'Implants',
    name: 'Implant-supported bridges and dentures',
    summary:
      'Stable, fixed prosthetics designed to restore comfortable chewing and clear speech for multiple missing teeth.',
    visitNote: 'Custom treatment plan',
  },
  {
    id: 'painless-rct',
    category: 'root-canal',
    categoryLabel: 'Root canal',
    name: 'Painless root canal treatment',
    summary:
      'Gentle local anaesthesia and rotary endodontics to relieve deep toothache and save your natural tooth structure.',
    visitNote: 'Often completed in one or two visits',
  },
  {
    id: 'zirconia-crowns',
    category: 'root-canal',
    categoryLabel: 'Root canal',
    name: 'Zirconia and ceramic dental crowns',
    summary:
      'Tooth-coloured protective caps fitted after root canal therapy or fractures for long-term strength and a natural match.',
    visitNote: 'Precision impression and fitting',
  },
  {
    id: 'scaling-polishing',
    category: 'preventive',
    categoryLabel: 'Preventive',
    name: 'Ultrasonic scaling and gum care',
    summary:
      'Thorough plaque and tartar removal to treat bleeding gums, freshen breath, and protect supporting bone health.',
    visitNote: 'Single 30 to 45 minute visit',
  },
  {
    id: 'whitening-restorative',
    category: 'preventive',
    categoryLabel: 'Preventive',
    name: 'Tooth-coloured fillings and smile care',
    summary:
      'Composite restorations for cavities, chipped edges, and safe stain removal tailored to enamel sensitivity.',
    visitNote: 'Same-day visit',
  },
  {
    id: 'wisdom-tooth',
    category: 'family',
    categoryLabel: 'Family',
    name: 'Wisdom tooth evaluation and extraction',
    summary:
      'Careful surgical removal of impacted or painful wisdom teeth with clear post-visit recovery instructions.',
    visitNote: 'Scheduled after clinical check',
  },
  {
    id: 'family-pediatric',
    category: 'family',
    categoryLabel: 'Family',
    name: 'Family and children’s checkups',
    summary:
      'Calm routine checkups, cavity prevention, and evening appointments available until 9:30 PM for working families.',
    visitNote: 'Monday to Saturday, 9:30 AM to 9:30 PM',
  },
];

// Mapped directly from Content Strategy topic clusters for Shahjahanpur patients
export const GUIDE_PILLARS: GuidePillar[] = [
  {
    id: 'implants-guide',
    slug: '/dental-implants-shahjahanpur',
    tabLabel: 'Dental implants',
    title: 'Dental implants in Shahjahanpur: what to expect',
    intentNote: 'Primary treatment guide',
    intro:
      'Replacing a missing tooth early prevents nearby teeth from shifting and protects jawbone density. Here is how implant care works at our Bijlipura clinic.',
    points: [
      {
        heading: 'Implant versus dental bridge',
        detail:
          'A traditional bridge trims down two healthy neighbouring teeth for support. An implant stands independently in the jawbone like a natural root.',
      },
      {
        heading: 'What shapes implant cost',
        detail:
          'Final cost depends on the number of teeth replaced, jawbone support, and crown material (such as zirconia). Every patient receives a clear estimate after examination.',
      },
      {
        heading: 'Healing and recovery timeline',
        detail:
          'Most patients return to normal daily routines the next day, while the implant integrates securely with the bone before the final ceramic crown is fitted.',
      },
    ],
    whatsappTopic: 'Dental implant consultation',
  },
  {
    id: 'rct-guide',
    slug: '/painless-root-canal-treatment-shahjahanpur',
    tabLabel: 'Root canal care',
    title: 'Painless root canal treatment and crown care',
    intentNote: 'Toothache and saving natural teeth',
    intro:
      'Lingering pain with hot or cold drinks, swelling, or night-time toothache often signals infection inside the tooth pulp. Timely treatment saves the tooth.',
    points: [
      {
        heading: 'Warning signs not to delay',
        detail:
          'Throbbing pain when biting, sensitivity that lasts after drinking tea or cold water, or gum tenderness near one tooth warrant an exam.',
      },
      {
        heading: 'Single-sitting versus two-visit RCT',
        detail:
          'Uncomplicated cases can often be cleaned and sealed in one appointment under local anaesthesia; active swelling may require a medicated dressing first.',
      },
      {
        heading: 'Why a zirconia crown follows RCT',
        detail:
          'A root-canal-treated molar becomes more brittle over time. Fitting a custom ceramic or zirconia crown protects it against cracking while chewing.',
      },
    ],
    whatsappTopic: 'Painless root canal treatment',
  },
  {
    id: 'gum-guide',
    slug: '/teeth-scaling-and-polishing-shahjahanpur',
    tabLabel: 'Gum and enamel care',
    title: 'Scaling, bleeding gums, and routine preventive care',
    intentNote: 'Preventive dental health',
    intro:
      'Bleeding while brushing is usually an early sign of hardened tartar along the gumline rather than brushing too hard.',
    points: [
      {
        heading: 'Does scaling weaken teeth',
        detail:
          'No. Ultrasonic scaling vibrates away tartar deposits without cutting healthy enamel, allowing inflamed gums to tighten back around the teeth.',
      },
      {
        heading: 'Managing gum bleeding early',
        detail:
          'Routine six-month cleanings remove bacteria below the gumline before gingivitis progresses into loose teeth.',
      },
      {
        heading: 'Safe stain removal and polishing',
        detail:
          'Professional polishing lifts surface tea, coffee, and tobacco stains safely without abrasive home remedies.',
      },
    ],
    whatsappTopic: 'Scaling and gum checkup',
  },
  {
    id: 'family-guide',
    slug: '/pediatric-family-dentist-bijlipura-shahjahanpur',
    tabLabel: 'Family and evening visits',
    title: 'Evening and family dental care in Bijlipura',
    intentNote: 'Local access and urgent toothache',
    intro:
      'Located on Anta Chauraha Road opposite Old District Hospital, the clinic stays open until 9:30 PM Monday through Saturday so families and working adults do not have to miss work or school.',
    points: [
      {
        heading: 'Same-day relief for sudden toothache',
        detail:
          'Call or message on WhatsApp before visiting so we can reserve a prompt slot for acute pain, swelling, or a broken filling.',
      },
      {
        heading: 'Wisdom tooth pain and swelling',
        detail:
          'Partially erupted wisdom teeth trap food and cause recurring jaw stiffness. Early assessment prevents repeat infections.',
      },
      {
        heading: 'Easy landmark directions',
        detail:
          'Find us directly opposite Old District Hospital on Anta Chauraha Rd in Bijlipura, Shahjahanpur.',
      },
    ],
    whatsappTopic: 'Family or evening appointment',
  },
];

export const FAQS: FaqEntry[] = [
  {
    id: 'hours',
    question: 'What are the clinic timings and is it open on Sunday?',
    answer:
      'The clinic is open Monday to Saturday from 9:30 AM to 9:30 PM, and remains closed on Sunday.',
  },
  {
    id: 'location',
    question: 'Where exactly is the clinic located in Shahjahanpur?',
    answer:
      'We are on Anta Chauraha Rd, directly opposite Old District Hospital in Bijlipura, Shahjahanpur, Uttar Pradesh 242001.',
  },
  {
    id: 'rct-pain',
    question: 'Is root canal treatment painful?',
    answer:
      'The area is numbed thoroughly with local anaesthesia before treatment begins, so the procedure is comfortable and designed to relieve existing toothache.',
  },
  {
    id: 'implant-check',
    question: 'How do I know if I am a candidate for dental implants?',
    answer:
      'A brief in-clinic exam checks gum health and jawbone support, after which Dr. Junaid Alam Khan explains suitable options, steps, and expected timelines.',
  },
  {
    id: 'booking',
    question: 'Do I need an appointment or can I walk in?',
    answer:
      'Walk-in patients are welcome during clinic hours, though booking by phone or WhatsApp on 075058 38945 helps minimise waiting time, especially in the evening.',
  },
];
