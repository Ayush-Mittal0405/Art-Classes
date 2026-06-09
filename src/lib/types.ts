export type Status = "draft" | "published" | "archived";

export type Settings = {
  institute_name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  whatsapp_number: string;
  demo_message_template: string;
  workshop_message_template: string;
  upi_id: string;
  payment_instructions: string;
  qr_image_url: string;
  maps_embed_url: string;
  instagram_url: string;
  facebook_url: string;
};

export type Batch = {
  id: string;
  program_type: "art_class" | "workshop";
  program_id: string;
  title: string;
  starts_at: string;
  timing: string;
  seats_total: number;
  seats_available: number;
  status: Status;
};

export type ArtClass = {
  id: string;
  title: string;
  slug: string;
  art_type: string;
  short_intro: string;
  learning_outcomes: string[];
  materials: string[];
  age_group: string;
  skill_level: string;
  duration: string;
  fees_label: string;
  instructor: string;
  seats: number;
  image_url: string;
  status: Status;
};

export type Workshop = {
  id: string;
  title: string;
  slug: string;
  description: string;
  what_to_expect: string[];
  date: string;
  duration: string;
  fees: number;
  payment_instructions: string;
  upi_id: string;
  qr_image_url: string;
  seats: number;
  instructor: string;
  image_url: string;
  status: Status;
};

export type GalleryImage = {
  id: string;
  title: string;
  category: string;
  image_url: string;
  alt_text: string;
  status: Status;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  status: Status;
};

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "new" | "resolved";
  created_at: string;
};

export type DemoRequest = {
  id: string;
  student_name: string;
  guardian_name: string;
  phone: string;
  email: string;
  student_age: number;
  class_title: string;
  batch_title: string;
  status: "new" | "contacted" | "confirmed" | "completed";
  created_at: string;
};

export type WorkshopRegistration = {
  id: string;
  name: string;
  phone: string;
  email: string;
  workshop_title: string;
  payment_screenshot_url: string | null;
  payment_status: "pending" | "verified" | "rejected";
  registration_status: "new" | "contacted" | "confirmed" | "completed";
  created_at: string;
};
