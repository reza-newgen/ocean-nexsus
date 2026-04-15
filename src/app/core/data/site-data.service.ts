import { Injectable } from '@angular/core';

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  route: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

@Injectable({ providedIn: 'root' })
export class SiteDataService {
  hero = {
    eyebrow: 'Jeddah • Mecca • Riyadh • Saudi Arabia',
    title: 'Smart IPM Pest Control & Waste Compactor Solutions Across Saudi Arabia',
    subtitle: 'A clean Angular Material starter that mirrors the structure of a modern environmental solutions website.',
    primaryCta: 'Request Call Back',
    secondaryCta: 'Get Free Site Visit',
    image: 'assets/images/hero.jpg'
  };

  stats = [
    { value: '15+', label: 'Years of Operations' },
    { value: '120+', label: 'Projects Delivered' },
    { value: '25+', label: 'Experts & Technicians' }
  ];

  services: ServiceItem[] = [
    {
      title: 'Smart Integrated Pest Management',
      description: 'Evidence-based monitoring and treatment programs for sensitive facilities and large sites.',
      image: 'assets/images/service-ipm.jpg',
      route: '/smart-integrated-pest-management'
    },
    {
      title: 'Smart Waste Compactor System',
      description: 'Static, underground, and sensor-based waste solutions for cleaner and safer operations.',
      image: 'assets/images/service-waste.jpg',
      route: '/smart-waste-compactors'
    },
    {
      title: 'Air Quality Management',
      description: 'Monitoring, field sampling, reporting, and compliance-focused technical support.',
      image: 'assets/images/service-air.jpg',
      route: '/air-quality-management'
    },
    {
      title: 'Public Health Management',
      description: 'Inspection, surveillance, field support, and public-health-focused operational programs.',
      image: 'assets/images/service-health.jpg',
      route: '/public-health'
    }
  ];

  strengths = [
    {
      title: 'Smart Monitoring & Technology',
      description: 'Dashboards, monitoring devices, mapping, inspections, and digital reporting.'
    },
    {
      title: 'Expert Team',
      description: 'Dummy expert entomologists, field teams, analysts, and compliance support.'
    },
    {
      title: 'Certified Standards',
      description: 'ISO-style certifications, safety practices, and environmental management workflow.'
    },
    {
      title: 'Local Delivery with Global Quality',
      description: 'Corporate-grade solutions adapted for local operations and client needs.'
    },
    {
      title: 'Reliable Reporting',
      description: 'Reusable dashboards, client-ready summaries, and operational visibility.'
    },
    {
      title: 'Sustainability Alignment',
      description: 'Sections ready for your environmental commitments and Vision 2030 messaging.'
    }
  ];

  faqs: FaqItem[] = [
    {
      question: 'What services does your company provide?',
      answer: 'This starter includes Smart IPM, waste compactor systems, public health, and air quality management pages.'
    },
    {
      question: 'Can I replace images and content later?',
      answer: 'Yes. The project is filled with dummy content and placeholder images so you can swap everything later.'
    },
    {
      question: 'Is the layout responsive?',
      answer: 'Yes. The project includes mobile-friendly navigation and responsive section grids.'
    },
    {
      question: 'Can I connect a real contact form later?',
      answer: 'Yes. You can replace the CTA buttons or add Angular forms and backend APIs whenever you are ready.'
    }
  ];
}
