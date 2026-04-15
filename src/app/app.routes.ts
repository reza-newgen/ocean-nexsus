import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AirQualityComponent } from './pages/air-quality/air-quality.component';
import { PublicHealthComponent } from './pages/public-health/public-health.component';
import { IpmComponent } from './pages/ipm/ipm.component';
import { WasteCompactorsComponent } from './pages/waste-compactors/waste-compactors.component';
import { SubmenuDetailComponent } from './pages/submenu-detail/submenu-detail.component';
import { RequestCallBackComponent } from './pages/request-call-back/request-call-back.component';
import { FreeSiteVisitComponent } from './pages/free-site-visit/free-site-visit.component';

const detail = (
  title: string,
  eyebrow: string,
  image: string,
  sectionTitle: string,
  sectionSubtitle: string,
  processTitle: string,
  processText: string
) => ({
  title,
  eyebrow,
  subtitle: `Dummy detail page for ${title}. Replace this with your final content, real images, and service-specific lead form later.`,
  image,
  sectionTitle,
  sectionSubtitle,
  processTitle,
  processText,
  features: [
    {
      title: 'Assessment & Planning',
      description: `We begin with site review, risk identification, and planning tailored for ${title.toLowerCase()}.`
    },
    {
      title: 'Execution & Monitoring',
      description: 'Programs include field execution, scheduled monitoring, inspection logs, and digital reporting.'
    },
    {
      title: 'Compliance & Reporting',
      description: 'We organize records, trend notes, and recommendations so the page feels like a real service detail page.'
    }
  ]
});

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'air-quality-management', component: AirQualityComponent },
  { path: 'public-health', component: PublicHealthComponent },
  { path: 'smart-integrated-pest-management', component: IpmComponent },
  { path: 'smart-waste-compactors', component: WasteCompactorsComponent },
  { path: 'request-call-back', component: RequestCallBackComponent },
{ path: 'get-free-site-visit', component: FreeSiteVisitComponent },

  {
    path: 'smart-integrated-pest-management/crawling-insects-control',
    component: SubmenuDetailComponent,
    data: detail(
      'Crawling Insects Control',
      'Smart IPM / Our Solutions',
      'assets/images/service-ipm.jpg',
      'Crawling insect management programs',
      'Use this page for cockroaches, ants, and related crawling insect treatment programs.',
      'A practical crawling insects workflow',
      'Replace this text with your inspection process, treatment plan, monitoring checkpoints, and reporting details.'
    )
  },
  {
    path: 'smart-integrated-pest-management/rodents-control',
    component: SubmenuDetailComponent,
    data: detail(
      'Rodents Control',
      'Smart IPM / Our Solutions',
      'assets/images/service-ipm.jpg',
      'Rodent monitoring and control',
      'Use this page for baiting strategy, monitoring stations, reporting, and facility risk management.',
      'A practical rodent control workflow',
      'Replace this text with your rodent inspection routes, station maps, technician tasks, and escalation rules.'
    )
  },
  {
    path: 'smart-integrated-pest-management/flying-insects-control',
    component: SubmenuDetailComponent,
    data: detail(
      'Flying Insects Control',
      'Smart IPM / Our Solutions',
      'assets/images/service-ipm.jpg',
      'Flying insect management programs',
      'Use this page for fly control devices, inspection routines, and corrective action plans.',
      'A practical flying insects workflow',
      'Replace this text with your light trap strategy, cleaning recommendations, and control schedule.'
    )
  },
  {
    path: 'smart-integrated-pest-management/termite-control',
    component: SubmenuDetailComponent,
    data: detail(
      'Pre & Post Construction Termite Control',
      'Smart IPM / Our Solutions',
      'assets/images/service-ipm.jpg',
      'Termite barrier and treatment services',
      'Use this page for soil treatment, structural protection, and post-treatment maintenance content.',
      'A practical termite protection workflow',
      'Replace this text with your pre-construction treatment steps, post-construction treatment notes, and warranty details.'
    )
  },
  {
    path: 'smart-integrated-pest-management/stray-animal-and-reptile-control',
    component: SubmenuDetailComponent,
    data: detail(
      'Stray Animal & Reptile Control',
      'Smart IPM / Our Solutions',
      'assets/images/service-ipm.jpg',
      'Animal and reptile control support',
      'Use this page for humane handling, perimeter review, exclusion steps, and incident response.',
      'A practical wildlife control workflow',
      'Replace this text with your survey, capture coordination, exclusion actions, and municipal compliance process.'
    )
  },
  {
    path: 'smart-integrated-pest-management/cockroaches',
    component: SubmenuDetailComponent,
    data: detail(
      'Cockroaches',
      'Smart IPM / Pest Library',
      'assets/images/placeholder-card.jpg',
      'Cockroach risk and treatment guidance',
      'Use this page for pest-library style content: signs, hotspots, treatment, and prevention guidance.',
      'How this pest library page can work',
      'Replace this text with species notes, infestation signs, treatment options, and prevention tips.'
    )
  },
  {
    path: 'smart-integrated-pest-management/bed-bugs',
    component: SubmenuDetailComponent,
    data: detail(
      'Bed Bugs',
      'Smart IPM / Pest Library',
      'assets/images/placeholder-card.jpg',
      'Bed bug guidance page',
      'Use this page for lifecycle, inspection guidance, treatment planning, and prevention.',
      'How this pest library page can work',
      'Replace this text with your real bed bug content, inspection checklist, and treatment preparation steps.'
    )
  },
  {
    path: 'smart-integrated-pest-management/flies',
    component: SubmenuDetailComponent,
    data: detail(
      'Flies',
      'Smart IPM / Pest Library',
      'assets/images/placeholder-card.jpg',
      'Fly control guidance page',
      'Use this page for breeding-source removal, trap strategy, and sanitation recommendations.',
      'How this pest library page can work',
      'Replace this text with your fly categories, hotspot patterns, and recommended control measures.'
    )
  },
  {
    path: 'smart-integrated-pest-management/mosquitoes',
    component: SubmenuDetailComponent,
    data: detail(
      'Mosquitoes',
      'Smart IPM / Pest Library',
      'assets/images/placeholder-card.jpg',
      'Mosquito management guidance page',
      'Use this page for vector risk, breeding-site identification, and area treatment recommendations.',
      'How this pest library page can work',
      'Replace this text with your real mosquito monitoring, larval source reduction, and control notes.'
    )
  },
  {
    path: 'smart-integrated-pest-management/rats',
    component: SubmenuDetailComponent,
    data: detail(
      'Rats',
      'Smart IPM / Pest Library',
      'assets/images/placeholder-card.jpg',
      'Rat control guidance page',
      'Use this page for signs, ingress points, monitoring strategy, and sanitation improvements.',
      'How this pest library page can work',
      'Replace this text with your real rat identification notes, survey findings, and prevention guidance.'
    )
  },
  {
    path: 'smart-integrated-pest-management/termite',
    component: SubmenuDetailComponent,
    data: detail(
      'Termite',
      'Smart IPM / Pest Library',
      'assets/images/placeholder-card.jpg',
      'Termite information page',
      'Use this page for termite signs, risks, and prevention guidance in a pest-library format.',
      'How this pest library page can work',
      'Replace this text with termite species info, common warning signs, and treatment recommendations.'
    )
  },

  {
    path: 'smart-waste-compactors/smart-underground-waste-compactor',
    component: SubmenuDetailComponent,
    data: detail(
      'Smart Underground Waste Compactor',
      'Smart Waste Compactors / Our Solutions',
      'assets/images/service-waste.jpg',
      'Underground compactor solution',
      'Use this page for underground system benefits, installation guidance, and use cases.',
      'An underground compactor workflow',
      'Replace this text with your product capacity, sensor options, site requirements, and maintenance process.'
    )
  },
  {
    path: 'smart-waste-compactors/static-compactor',
    component: SubmenuDetailComponent,
    data: detail(
      'Static Compactor',
      'Smart Waste Compactors / Our Solutions',
      'assets/images/service-waste.jpg',
      'Static compactor solution',
      'Use this page for site-fit details, collection efficiency, and maintenance planning.',
      'A static compactor workflow',
      'Replace this text with your product variants, installation notes, service schedule, and use-case examples.'
    )
  },
  {
    path: 'smart-waste-compactors/smart-waste-bin',
    component: SubmenuDetailComponent,
    data: detail(
      'Smart Waste Bin',
      'Smart Waste Compactors / Our Solutions',
      'assets/images/service-waste.jpg',
      'Smart bin solution',
      'Use this page for sensor-enabled bins, fill-level tracking, and urban deployment examples.',
      'A smart bin workflow',
      'Replace this text with your real smart bin specs, dashboard capabilities, and operational model.'
    )
  },

  { path: '**', redirectTo: '' }
];
