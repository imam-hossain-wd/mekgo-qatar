// types/service.ts
import type { StaticImageData } from "next/image";

export interface ServiceIntro {
  heading: string;
  subheading: string;
  content: string;
}

export interface ServiceWhyChooseUs {
  heading: string;
  points: string[];
}

export interface ServiceProblemSigns {
  heading: string;
  description: string;
  signs: string[];
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceOurProcess {
  heading: string;
  steps: ServiceProcessStep[];
}

export interface ServiceToolsOrProducts {
  heading: string;
  brands: string[];
  note: string;
}

export interface ServiceCtaSection {
  heading: string;
  description: string;
  buttonText: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceType {
  title: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  popular?: boolean;
  features: string[];
  slug: string;
  service_banner: string | StaticImageData;
  intro: ServiceIntro;
  whyChooseUs: ServiceWhyChooseUs;
  problemSignsSection: ServiceProblemSigns;
  ourProcess: ServiceOurProcess;
  toolsOrProducts: ServiceToolsOrProducts;
  ctaSection: ServiceCtaSection;
  faq: ServiceFaqItem[];
}