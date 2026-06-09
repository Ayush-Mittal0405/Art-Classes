import type {
  ArtClass,
  Batch,
  DemoRequest,
  GalleryImage,
  Inquiry,
  Settings,
  Testimonial,
  Workshop,
  WorkshopRegistration,
} from "./types";

export const settings: Settings = {
  institute_name: "Artistry Institute",
  tagline: "Create with confidence through guided art classes and focused workshops.",
  phone: "+91 98765 43210",
  email: "hello@artistryinstitute.com",
  address: "2nd Floor, Creative Arcade, Pune, Maharashtra",
  whatsapp_number: "919876543210",
  demo_message_template:
    "Hi, I applied for a demo class for {{classTitle}} on {{batchTitle}}. My name is {{name}}.",
  workshop_message_template:
    "Hi, I applied for the {{workshopTitle}} workshop and submitted my payment screenshot. My name is {{name}}.",
  upi_id: "artistry@upi",
  payment_instructions:
    "Pay the workshop fee using the UPI ID or QR code, then upload a clear screenshot of the completed payment.",
  qr_image_url:
    "https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=800&q=80",
  maps_embed_url: "https://www.google.com/maps?q=Pune%20Maharashtra&output=embed",
  instagram_url: "https://instagram.com",
  facebook_url: "https://facebook.com",
};

export const artClasses: ArtClass[] = [
  {
    id: "ac-watercolor",
    title: "Watercolor Foundations",
    slug: "watercolor-foundations",
    art_type: "Watercolor",
    short_intro:
      "A gentle, structured class for students to understand washes, layering, brush control, and confident composition.",
    learning_outcomes: ["Color mixing", "Gradient washes", "Botanical studies", "Final framed artwork"],
    materials: ["Watercolor palette", "Round brushes", "300 GSM paper"],
    age_group: "8-14 years",
    skill_level: "Beginner friendly",
    duration: "8 weeks",
    fees_label: "Demo free, monthly fee shared after consultation",
    instructor: "Meera Shah",
    seats: 10,
    image_url:
      "https://images.unsplash.com/photo-1456086272160-b28b0645b729?auto=format&fit=crop&w=1200&q=80",
    status: "published",
  },
  {
    id: "ac-sketching",
    title: "Sketching & Shading",
    slug: "sketching-and-shading",
    art_type: "Drawing",
    short_intro:
      "Students learn observation, line confidence, proportion, tonal shading, and everyday still-life drawing.",
    learning_outcomes: ["Pencil control", "Light and shadow", "Object drawing", "Portrait basics"],
    materials: ["Graphite pencils", "Blending stump", "Sketchbook"],
    age_group: "10+ years",
    skill_level: "Beginner to intermediate",
    duration: "10 weeks",
    fees_label: "Demo free, batch fee shared on WhatsApp",
    instructor: "Arjun Nair",
    seats: 12,
    image_url:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    status: "published",
  },
  {
    id: "ac-acrylic",
    title: "Acrylic Canvas Painting",
    slug: "acrylic-canvas-painting",
    art_type: "Acrylic",
    short_intro:
      "A colorful class focused on canvas handling, texture, brush techniques, and expressive finished paintings.",
    learning_outcomes: ["Canvas prep", "Texture building", "Palette planning", "Landscape composition"],
    materials: ["Acrylic colors", "Canvas board", "Flat brushes"],
    age_group: "12+ years",
    skill_level: "All levels",
    duration: "6 weeks",
    fees_label: "Demo free, material kit available",
    instructor: "Nisha Rao",
    seats: 8,
    image_url:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80",
    status: "published",
  },
];

export const workshops: Workshop[] = [
  {
    id: "ws-resin",
    title: "Resin Art Tray Workshop",
    slug: "resin-art-tray-workshop",
    description:
      "A guided hands-on session where participants create a premium resin tray and learn safe resin handling.",
    what_to_expect: ["Material briefing", "Color pour demo", "Hands-on tray making", "Curing and care guidance"],
    date: "2026-07-12",
    duration: "3 hours",
    fees: 2499,
    payment_instructions: settings.payment_instructions,
    upi_id: settings.upi_id,
    qr_image_url: settings.qr_image_url,
    seats: 18,
    instructor: "Meera Shah",
    image_url:
      "https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=80",
    status: "published",
  },
  {
    id: "ws-madhubani",
    title: "Madhubani Story Painting",
    slug: "madhubani-story-painting",
    description:
      "Learn traditional motifs, borders, pattern discipline, and create a complete story-led folk artwork.",
    what_to_expect: ["Art form introduction", "Motif practice", "Composition planning", "Final artwork"],
    date: "2026-07-26",
    duration: "2.5 hours",
    fees: 1499,
    payment_instructions: settings.payment_instructions,
    upi_id: settings.upi_id,
    qr_image_url: settings.qr_image_url,
    seats: 20,
    instructor: "Nisha Rao",
    image_url:
      "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=1200&q=80",
    status: "published",
  },
];

export const batches: Batch[] = [
  {
    id: "b-1",
    program_type: "art_class",
    program_id: "ac-watercolor",
    title: "Saturday Morning Demo",
    starts_at: "2026-07-04T10:00:00+05:30",
    timing: "Sat, 10:00 AM - 11:30 AM",
    seats_total: 10,
    seats_available: 6,
    status: "published",
  },
  {
    id: "b-2",
    program_type: "art_class",
    program_id: "ac-sketching",
    title: "Sunday Foundation Batch",
    starts_at: "2026-07-05T11:00:00+05:30",
    timing: "Sun, 11:00 AM - 12:30 PM",
    seats_total: 12,
    seats_available: 5,
    status: "published",
  },
];

export const gallery: GalleryImage[] = [
  {
    id: "g-1",
    title: "Student watercolor florals",
    category: "Art Classes",
    image_url:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80",
    alt_text: "Watercolor artwork by students",
    status: "published",
  },
  {
    id: "g-2",
    title: "Workshop table setup",
    category: "Workshops",
    image_url:
      "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=900&q=80",
    alt_text: "Art workshop table with colors and brushes",
    status: "published",
  },
  {
    id: "g-3",
    title: "Canvas practice wall",
    category: "Art Classes",
    image_url:
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=80",
    alt_text: "Paintings displayed on a studio wall",
    status: "published",
  },
  {
    id: "g-4",
    title: "Material exploration",
    category: "Workshops",
    image_url:
      "https://images.unsplash.com/photo-1510832842230-87253f48d74f?auto=format&fit=crop&w=900&q=80",
    alt_text: "Art supplies arranged for a practical session",
    status: "published",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Priya M.",
    role: "Parent",
    quote:
      "The demo helped us understand the method clearly. My daughter came home excited and confident.",
    rating: 5,
    status: "published",
  },
  {
    id: "t-2",
    name: "Rohan S.",
    role: "Workshop participant",
    quote:
      "Everything was well explained before payment, and the workshop itself felt calm, premium, and practical.",
    rating: 5,
    status: "published",
  },
];

export const inquiries: Inquiry[] = [
  {
    id: "i-1",
    name: "Ananya",
    email: "ananya@example.com",
    phone: "+91 90000 11111",
    message: "Please share weekday class timings.",
    status: "new",
    created_at: "2026-06-08T10:00:00+05:30",
  },
];

export const demoRequests: DemoRequest[] = [
  {
    id: "d-1",
    student_name: "Aarav",
    guardian_name: "Priya",
    phone: "+91 90000 11111",
    email: "priya@example.com",
    student_age: 10,
    class_title: "Watercolor Foundations",
    batch_title: "Saturday Morning Demo",
    status: "new",
    created_at: "2026-06-08T11:00:00+05:30",
  },
];

export const workshopRegistrations: WorkshopRegistration[] = [
  {
    id: "wr-1",
    name: "Rohan",
    phone: "+91 90000 22222",
    email: "rohan@example.com",
    workshop_title: "Resin Art Tray Workshop",
    payment_screenshot_url: null,
    payment_status: "pending",
    registration_status: "new",
    created_at: "2026-06-08T12:00:00+05:30",
  },
];
