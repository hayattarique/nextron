import { siteConfig } from '@/lib/config';

export const en = {
  lang: 'en',
  dir: 'ltr',
  /** Where this language's home page lives. */
  home: '/',
  meta: {
    title: 'Electrical & Instrumentation Services in Yanbu, KSA | Nextron',
    description:
      'E&I technicians, calibration, loop checking and maintenance for oil and gas, petrochemical and power plants. Based in Yanbu, Saudi Arabia. 24/7 support.',
  },
  nav: [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'industries', label: 'Industries' },
    { id: 'why-choose', label: 'Why us' },
    { id: 'contact', label: 'Contact' },
  ],
  ui: {
    field: 'Electrical & Instrumentation Services',
    contact: 'Get in touch',
    consult: 'Request a consultation',
    whatsapp: 'Message on WhatsApp',
    language: 'Language',
    openMenu: 'Open menu',
    menu: 'Menu',
    menuHint: 'Links to each part of the site',
    homeLink: 'Nextron home',
  },
  /** The installable app: its name on the home screen, the install card and the offline page. */
  app: {
    name: 'Nextron Electrical & Instrumentation',
    shortName: 'Nextron',
    install: 'Install the Nextron app',
    installText: 'Services and contact in one tap, right from your home screen.',
    installButton: 'Install',
    later: 'Not now',
    iosText: 'Tap Share, then "Add to Home Screen".',
    iosButton: 'Got it',
    offlineTitle: "You're offline",
    offlineText: 'Check your connection and try again. For urgent help, call us.',
    retry: 'Try again',
    call: 'Call',
  },
  hero: {
    /** Shown above the headline, and part of it: tells search engines what the business is and where. */
    kicker: 'Electrical & instrumentation contractor in Yanbu, Saudi Arabia',
    title: 'Skilled technicians.',
    accent: 'Fast response.',
    text: 'Trained electrical and instrumentation crews for oil and gas, petrochemical and power plants, on site for normal operation, shutdowns and projects.',
    services: 'View services',
    image: 'Process plant at dusk with steam rising and a lit flare',
    stats: [
      { value: '20+', label: 'Years experience' },
      { value: '50+', label: 'Projects delivered' },
      { value: '99.8%', label: 'Uptime achieved' },
    ],
  },
  about: {
    title: 'One E&I contractor, from first mobilization to steady running',
    text: [
      'Nextron Electrical & Instrumentation is a specialist contractor in Yanbu, Saudi Arabia, for work where precision, reliability and compliance are non-negotiable.',
      'We support EPC contractors, operating companies and maintenance teams through every stage.',
    ],
    stages: [
      { title: 'Supply', text: 'Instrument technicians, electrical supervisors and field crews, ready for site work.' },
      { title: 'Calibrate', text: 'Field instruments and control valves, checked with certified equipment.' },
      { title: 'Verify', text: 'Signals, interlocks and loops proven before the plant starts up.' },
      { title: 'Maintain', text: 'Fault diagnostics, shutdown support and emergency breakdown response.' },
    ],
  },
  services: {
    title: 'Electrical and instrumentation services for critical operations',
    all: 'All services',
    others: 'Other services',
    doTitle: 'What we do',
    getTitle: 'What you get',
    sendTitle: 'For a quick quote, send us',
    items: [
      {
        id: 'manpower-supply',
        /** What people see in Google results. Nextron's name is added after the title. */
        search: {
          title: 'Instrument Technician Manpower Supply in Yanbu',
          text: 'Instrument technicians and E&I supervisors in Yanbu, Saudi Arabia, for maintenance, shutdowns, projects and commissioning, trained for hazardous areas.',
        },
        title: 'Manpower Supply',
        description:
          'Instrument technicians and E&I supervisors for maintenance, shutdowns, projects and commissioning.',
        overview:
          'Shutdowns and projects need more hands than a plant keeps on its own payroll. We supply instrument technicians and supervisors who already know work permits, lockout and hazardous area practice.',
        image: 'Crew in orange coveralls and helmets at an industrial site',
        details: [
          'Routine maintenance support',
          'Shutdown and turnaround manpower',
          'Project installation workforce',
          'Commissioning support teams',
          'Emergency call-out response',
          'Safety-trained field personnel',
        ],
        capabilities: [
          'Trained in safety standards and hazardous area practices',
          'Work permit and lockout/tagout compliance',
          'Experienced E&I supervisors and technicians',
          'Fast mobilization and site coordination',
        ],
        send: ['Trades and number of people', 'Start date and duration', 'Site location and shift pattern', 'Site entry and training rules'],
      },
      {
        id: 'calibration-services',
        search: {
          title: 'Instrument Calibration Services in Yanbu',
          text: 'Calibration of pressure, flow, level and temperature transmitters and control valves in Yanbu, Saudi Arabia, on site or in our workshop, with full reports.',
        },
        title: 'Calibration Services',
        description: 'Certified calibration and testing of field instruments, for accurate process control.',
        overview:
          'An instrument that reads wrong can trip a healthy plant or hide a real fault. We test transmitters and control valves against a certified reference and give you the readings from before and after.',
        image: 'Pressure gauge on stainless steel process equipment',
        details: [
          'Flow transmitters (FT)',
          'Level transmitters (LT)',
          'Pressure transmitters (PT)',
          'Temperature transmitters (TT)',
          'Control valve calibration (FV/LV/PV/TV)',
          'Bench and onsite calibration',
        ],
        capabilities: [
          'As-found and as-left reporting',
          'Troubleshooting and rectification',
          'Certified calibration equipment',
          'Field and workshop calibration support',
        ],
        send: ['Instrument list with tag numbers', 'Ranges and required accuracy', 'Bench or onsite work', 'Preferred dates'],
      },
      {
        id: 'loop-checking',
        search: {
          title: 'Loop Checking & Pre-Commissioning in Yanbu',
          text: 'Loop checks from field instrument to DCS or PLC, plus interlock, trip and ESD testing before plant start-up. Based in Yanbu, Saudi Arabia.',
        },
        title: 'Loop Checking & Pre-Commissioning',
        description: 'Every loop verified, from the field instrument to the control system.',
        overview:
          'Before start-up, each signal has to reach the right place and do the right thing. We follow every loop from the field to the control room, then test the interlocks and trips that protect the plant.',
        image: 'Gloved hands testing a control panel with a multimeter',
        details: [
          'Signal verification to DCS/PLC',
          'I/O point-to-point loop checks',
          'Interlock and trip testing',
          'Cause and effect verification',
          'ESD loop testing',
          'Pre-commissioning readiness checks',
        ],
        capabilities: [
          'Control room integration validation',
          'Comprehensive loop folder preparation',
          'Functional safety verification',
          'Startup readiness support',
        ],
        send: ['I/O list and loop drawings', 'Cause and effect charts', 'Control system make and model', 'Planned start-up date'],
      },
      {
        id: 'maintenance-breakdown',
        search: {
          title: 'Instrument & Electrical Maintenance in Yanbu',
          text: 'Fault finding and repair for plant instruments, control valves and electrical systems. Based in Yanbu, Saudi Arabia, with 24/7 emergency support.',
        },
        title: 'Maintenance & Breakdown Support',
        description: 'Fast diagnosis and repair of instrument and electrical faults, day or night.',
        overview:
          'When an instrument or circuit fails, finding the cause often takes longer than the repair. Our technicians trace the fault, fix or replace what failed, and record what was done.',
        image: 'Technician working beside pipes and a flow meter',
        details: [
          'Fault finding and diagnostics',
          'Replacement of transmitters and control valves',
          'Emergency shutdown system checks',
          'Preventive and predictive maintenance support',
          'Instrument replacement and modification',
          'Punch list clearance services',
        ],
        capabilities: [
          '24/7 emergency response',
          'Reliable field repair execution',
          'Asset health and uptime focus',
          'Full work documentation and handover',
        ],
        send: ['Equipment tag and make', 'What happened, and when', 'Alarm or trip records', 'Site access rules'],
      },
      {
        id: 'electrical-manpower',
        search: {
          title: 'Electrical Manpower Supply in Yanbu',
          text: 'Electrical technicians and supervisors in Yanbu, Saudi Arabia, for maintenance, shutdowns, installations and urgent faults, trained for hazardous areas.',
        },
        title: 'Electrical Manpower Supply',
        description: 'Electrical technicians and supervisors trained in safety and hazardous area work.',
        overview:
          'Electrical work needs people who isolate properly and test before they touch. We supply technicians and supervisors for routine maintenance, shutdowns, new installations and urgent faults.',
        image: 'Electrician in a blue helmet checking a wired cabinet',
        details: [
          'Routine electrical maintenance',
          'Shutdown and turnaround projects',
          'New project installations',
          'Commissioning support',
          'Emergency breakdown support',
          'Safety and LOTO compliance',
        ],
        capabilities: [
          'Certified electrical workforce',
          'Site-ready installation teams',
          'Rapid fault restoration',
          'Structured project execution',
        ],
        send: ['Trades and number of people', 'Voltage levels involved', 'Start date and duration', 'Site entry and training rules'],
      },
      {
        id: 'electrical-installation',
        search: {
          title: 'Electrical Installation & Testing in Yanbu',
          text: 'Cable tray, cabling, termination, panels and earthing for industrial plants, with MCC, switchgear, transformer and motor testing. Based in Yanbu, Saudi Arabia.',
        },
        title: 'Installation & Testing',
        description: 'Electrical installation, commissioning and testing for power and control systems.',
        overview:
          'We carry electrical work from the first cable tray to the final test. That means pulling and terminating cables, installing panels and earthing, then testing every circuit before handover.',
        image: 'Screwdriver at a breaker terminal in a wired panel',
        details: [
          'Cable tray installation',
          'Power and control cable laying',
          'Cable glanding and termination',
          'Lighting and small power installation',
          'Panel and junction box installation',
          'Earthing and grounding systems',
        ],
        capabilities: [
          'Insulation and continuity testing',
          'Transformer and motor checks',
          'MCC and switchgear testing',
          'UPS, battery, and protection system commissioning',
        ],
        send: ['Drawings and cable schedule', 'Equipment list', 'Hazardous area classification', 'Project timeline'],
      },
    ],
  },
  precision: {
    title: 'Precision in every signal',
    text: 'Instruments drift. A five-point check compares each one with a certified reference from 4 to 20 mA.',
    steps: [
      { title: 'As found', text: 'We record the reading we arrive to.' },
      { title: 'Adjusted', text: 'We correct the instrument.' },
      { title: 'As left', text: 'We document how we leave it.' },
    ],
    link: 'See calibration services',
    image: 'Pressure gauge reading just over 9 bar',
  },
  industries: {
    title: "Built for plants that can't afford to stop",
    text: 'Every sector has its own risks and rules. We work to API, IEC, NEC and ISA standards, and to your own specifications.',
    items: [
      {
        id: 'oilgas',
        name: 'Oil & Gas Processing',
        text: 'Process facilities delivering hydrocarbons from field to refinery.',
        image: 'Gas flare burning against a blue sky',
      },
      {
        id: 'petrochemical',
        name: 'Petrochemical Complexes',
        text: 'Integrated chemical plants requiring precise control and safety.',
        image: 'Petrochemical plant with spherical storage tanks by the sea',
      },
      {
        id: 'power',
        name: 'Power Generation',
        text: 'Thermal, combined cycle, and power plant electrical systems.',
        image: 'Cooling tower and striped chimney at a power plant',
      },
      {
        id: 'refinery',
        name: 'Refineries',
        text: 'Fuel processing and refining facilities with strict operational standards.',
        image: 'Refinery lit up at dusk',
      },
      {
        id: 'fertilizer',
        name: 'Fertilizer & Chemical',
        text: 'High-volume plant operations with complex instrumentation and electrical needs.',
        image: 'Urea towers at a fertilizer plant',
      },
    ],
    other: {
      title: 'Running a different kind of plant?',
      points: [
        'Shutdown and project crews',
        'Calibration and loop checks',
        'Installation and testing',
        'Maintenance and repairs',
        '24/7 emergency response',
      ],
    },
  },
  why: {
    title: 'A crew you can count on when it matters',
    results: [
      { value: 'Zero', label: 'Lost time incidents' },
      { value: '100%', label: 'Client satisfaction' },
    ],
    job: {
      title: 'What you get on every job',
      points: ['Safety-trained field crews', 'As-found and as-left reports', 'Full work documentation'],
    },
    items: [
      { icon: 'safety', title: 'Safety first', text: 'Site rules, HSE protocols and hazardous area practice on every assignment.' },
      { icon: 'speed', title: 'Fast mobilization', text: 'Trained technicians and supervisors, sent quickly when the need is urgent.' },
      { icon: 'people', title: 'Experienced people', text: 'Hands-on field experience in oil and gas, petrochemical and power.' },
      { icon: 'quality', title: 'Quality you can check', text: 'Work done to industry standards, then tested before handover.' },
      { icon: 'reports', title: 'Honest reporting', text: 'Clear reports and loop folders, so every job can be traced.' },
      { icon: 'partner', title: 'Part of your team', text: 'Dependable support in normal running, shutdowns and projects.' },
    ],
  },
  contact: {
    title: 'Tell us what your plant needs',
    emergency: 'Emergency support, 24/7',
    email: 'Email',
    hoursTitle: 'Office hours',
    hours: 'Sunday to Thursday, 8:00 AM to 8:00 PM',
    address: [...siteConfig.contact.address] as string[],
  },
  form: {
    name: 'Full name',
    email: 'Email',
    company: 'Company',
    subject: 'Subject',
    chooseSubject: 'Choose a subject',
    /** The value is what reaches Nextron's inbox. Keep it in English. */
    subjects: [
      { value: 'New project', label: 'New project' },
      { value: 'Electrical services', label: 'Electrical services' },
      { value: 'Instrumentation services', label: 'Instrumentation services' },
      { value: 'Commissioning and startup', label: 'Commissioning and startup' },
      { value: 'Maintenance support', label: 'Maintenance support' },
      { value: 'Emergency service', label: 'Emergency service' },
      { value: 'Other', label: 'Other' },
    ],
    message: 'Project details',
    messageHint: 'Scope, site location and timeline',
    sendWhatsapp: 'Send on WhatsApp',
    sendEmail: 'Send by email',
    send: 'Send message',
    sending: 'Sending…',
    errorSubject: 'Choose a subject.',
    errorEmail: 'Enter a valid email address, such as name@company.com.',
    errorMessage: 'Add a little more detail about your project.',
    errorSend: "Your message wasn't sent. Try again, or call",
    drafted: 'Your message is written. Press send in the app that opened to finish. If nothing opened, write to',
    sentTitle: 'Message sent',
    sentText: 'Thank you. A member of our team will contact you shortly.',
    again: 'Send another message',
  },
  footer: {
    text: 'Electrical and instrumentation services for oil and gas, petrochemical and power plants.',
    explore: 'Explore',
    services: 'Services',
    contact: 'Contact',
    credit: 'Designed and developed by',
  },
};

export type Content = typeof en;
export type Service = Content['services']['items'][number];
