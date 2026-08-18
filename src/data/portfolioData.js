import { FiCode, FiLayers, FiDatabase, FiCamera, FiSettings } from 'react-icons/fi'

export const profile = {
  name: 'Shoykat Saha Subrata',
  title: 'Mobile App Engineer',
  avatar: '/images/profile.jpeg',
  roles: [
    'Native Android Developer',
    'Flutter Developer',
    'Kotlin Expert',
    'Jetpack Compose',
    'Mobile App Developer'
  ],
  location: 'Bashundhara R/A, Dhaka, Bangladesh',
  phone: '+8801789321809',
  email: 'sahashoikot2019@gmail.com',
  linkedin: 'https://linkedin.com/in/shoykat-saha',
  github: 'https://github.com/Shoykat361',
  summary:
    'Mobile Application Engineer with 3+ years of experience developing Android and Flutter applications. Experienced in Kotlin, Jetpack Compose, Flutter, MVVM, Clean Architecture, Firebase, REST APIs, Google Maps, GPS Tracking, OCR, Face Verification, Barcode Scanning, and enterprise mobile solutions.',
  resumeFile: '/Shoykat_Saha_Subrata_Resume.pdf'
}

export const aboutHighlights = [
  '✔ Android Development',
  '✔ Google Maps & GPS Tracking',
  '✔ Flutter Development',
  '✔ OCR & Barcode Scanning',
  '✔ Jetpack Compose & MVVM',
  '✔ Face Verification & ML Kit',
  '✔ Firebase & REST APIs',
  '✔ Enterprise Mobile Solutions',
  '✔ Coroutines & Flow',
  '✔ Dependency Injection (Hilt)',
  '✔ Git & GitHub',
  '✔ Cross-Platform Development',
  '✔ Secure Authentication',
  '✔ Push Notifications (FCM)',
  '✔ AI Vision Integration',
  '✔ Production-Ready Apps',
  '✔ Agile & Team Collaboration'
]

export const skills = [
  {
    group: 'Core Mobile Stack',
    description: 'Native Android and cross-platform engineering for production-grade apps.',
    icon: FiCode,
    focus: ['Kotlin', 'Flutter', 'Android'],
    items: ['Kotlin', 'Java', 'Dart', 'Flutter', 'Android SDK']
  },
  {
    group: 'Architecture & UI',
    description: 'Scalable app structure and modern, responsive interface systems.',
    icon: FiLayers,
    focus: ['MVVM', 'Compose', 'Clean Architecture'],
    items: ['Jetpack Compose', 'MVVM', 'Clean Architecture', 'Repository Pattern', 'SOLID']
  },
  {
    group: 'Data & Integration',
    description: 'Reliable persistence, APIs, and sync for real-world mobile products.',
    icon: FiDatabase,
    focus: ['Room', 'Retrofit', 'Firebase'],
    items: ['Room', 'SQLite', 'Retrofit', 'REST APIs', 'Firebase', 'Maps SDK']
  },
  {
    group: 'Vision & Mobility',
    description: 'Camera, OCR, location, and offline-first workflows for enterprise use cases.',
    icon: FiCamera,
    focus: ['CameraX', 'ML Kit', 'GPS'],
    items: ['CameraX', 'Google ML Kit', 'OCR', 'Barcode Scanning', 'Face Verification', 'GPS Tracking', 'Background Location', 'Zebra DataWedge', 'Offline-first']
  },
  {
    group: 'Delivery & Tooling',
    description: 'Release-readiness, collaboration, and product delivery from idea to Play Store.',
    icon: FiSettings,
    focus: ['Play Store', 'GitHub', 'Postman'],
    items: ['Git', 'GitHub', 'Android Studio', 'Postman', 'Figma', 'Play Store Deployment', 'CI/CD']
  }
]

export const experience = [
  {
    company: 'Walton Hi-Tech Industries PLC',
    role: 'Senior Principal Officer (Mobile Application Developer)',
    period: 'Dec 2024 — Present',
    points: [
      'eveloped and maintained scalable native Android applications using Kotlin and Java, with additional contributions to Flutter projects.',
      'Implemented robust features using MVVM and Clean Architecture to ensure clean, maintainable, and testable code.',
      'Integrated REST APIs, Room, Firebase, and third-party SDKs to build reliable and production-ready mobile applications.',
      'Improved application stability and performance through debugging, optimization, and timely resolution of production issues.',
      'Worked closely with cross-functional teams to deliver high-quality features aligned with business requirements and release timelines.'
    ]
  },
  {
    company: 'Inovace Technologies Ltd',
    role: 'Junior Software Engineer',
    period: 'Nov 2023 — Nov 2024',
    points: [
      'Designed and developed a real-time face-matching app in Flutter with camera access, facial recognition APIs, and a seamless verification UI.',
      'Built a full-featured HRM system in Flutter — attendance, leave management, performance tracking, location tracking.',
      'Optimized app performance across devices and screen sizes for a consistent, responsive experience.',
      'Integrated RESTful APIs and SQLite for efficient offline/online data synchronization.'
    ]
  },
  {
    company: 'Bitspeck Solutions',
    role: 'Software Engineer Intern',
    period: 'Jul 2023 — Oct 2023',
    points: [
      'Developed a seamless data retrieval system using Retrofit, LiveData, and Coroutines in a multi-module architecture.',
      'Conducted rigorous debugging, testing, and performance tuning for smooth app deployment.'
    ]
  }
]

export const projects = [
  {
    name: 'Asset Tag Verifier',
    subtitle: 'Field-ready verification for industrial asset installation',
    badge: 'Enterprise · OCR',
    categories: ['android', 'enterprise', 'ai', 'ocr'],
    role: 'Lead Android Engineer',
    period: 'Jan 2026 — Present',
    description: 'A real-time verification app that validates asset plates using barcode scanning, OCR, and offline-first logic for field teams.',
    impact: 'Reduced manual errors in installation workflows and accelerated validation at the point of use.',
    highlights: ['Barcode + OCR validation', 'Offline-first execution', 'Zebra scanner support'],
    stack: ['Kotlin', 'CameraX', 'Google ML Kit', 'Zebra DataWedge', 'Offline-first'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: null,
    screenshots: [
      '/images/projects/asset-tag-verifier/1.png',
      '/images/projects/asset-tag-verifier/2.png',
    ],
    featured: true
  },
  {
    name: 'Walton SmartSales',
    subtitle: 'Sales and distributor operations for field teams',
    badge: 'Play Store  · Field Ops',
    categories: ['android', 'enterprise', 'maps'],
    role: 'Android Engineer',
    period: 'Aug 2025 — Present',
    description: 'A distributor-facing mobile platform for order capture, inventory updates, and real-time fulfillment workflows with GPS-aware tracking.',
    impact: 'Streamlined field-force operations across retailers and distributors with faster coordination.',
    highlights: ['Geo-aware workflows', 'Inventory + order management', 'Real-time sync'],
    stack: ['Android', 'Kotlin', 'MVVM', 'Google Maps SDK', 'SQLite', 'REST APIs'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: 'https://play.google.com/store/apps/details?id=com.bizmotion.walton.v2&hl=en',
    downloads: '5K+',
    screenshots: [
      '/images/projects/walton-smartsales/1.png',
      '/images/projects/walton-smartsales/2.png',
      '/images/projects/walton-smartsales/3.png'
    ]
  },
  {
    name: 'AWAZ',
    subtitle: 'Operational platform for service and delivery workflows',
    badge: 'Play Store · Internal Platform',
    categories: ['android', 'enterprise', 'flutter'],
    role: 'Mobile App Developer',
    period: 'Dec 2024 — Present',
    description: 'A business-facing app that unifies insights, stock updates, transport operations, and balance confirmation in one mobile experience.',
    impact: 'Improved operational visibility for teams handling service and delivery workflows.',
    highlights: ['Operational modules', 'Realtime data handling', 'Scalable Android architecture'],
    stack: ['Kotlin', 'Firebase', 'MVVM', 'Coroutines', 'Hilt', 'Retrofit', 'Room'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: 'https://play.google.com/store/apps/details?id=com.walton.eapp&hl=en',
    downloads: '10K+',
    appStore: 'https://apps.apple.com/fr/app/iawaz/id1614590548?l=en-GB',
    screenshots: [
      '/images/projects/awaz/1.png',
      '/images/projects/awaz/2.png',
      '/images/projects/awaz/3.png',
    ]
  },
  {
    name: 'Amar AWAZ',
    subtitle: 'Localized service and rewards experience for end users',
    badge: 'Play Store · Consumer App',
    categories: ['android', 'flutter', 'maps'],
    role: 'Cross-platform Engineer',
    period: 'Dec 2024 — Present',
    description: 'A localized service app combining product discovery, transactional flows, chat support, and map-based service search.',
    impact: 'Helped improve service accessibility and user engagement through a richer mobile experience.',
    highlights: ['Chat support experience', 'Location-based discovery', 'Rewards system'],
    stack: ['Kotlin', 'Firebase', 'MVVM', 'Hilt', 'Room', 'Google Maps SDK'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: 'https://play.google.com/store/apps/details?id=com.walton.amarawaz&hl=bn',
    downloads: '100K+',
    appStore: 'https://apps.apple.com/us/app/amar-awaz/id1625638539',
    screenshots: [
      '/images/projects/amar-awaz/1.png'
    ]
  },
  {
    name: 'Tipsoi HRM',
    subtitle: 'Location-based attendance and workforce tracking',
    badge: 'Play Store · Workforce',
    categories: ['flutter', 'enterprise'],
    role: 'Flutter Engineer',
    period: 'Nov 2023 — Nov 2024',
    description: 'A workforce management solution for attendance monitoring, background sync, and location-based check-ins across distributed teams.',
    impact: 'Improved attendance reliability and reduced manual follow-up in field operations.',
    highlights: ['Background sync', 'Location-aware attendance', 'Reliable offline behavior'],
    stack: ['Flutter', 'Dart', 'sqflite', 'Firebase', 'Push Notifications'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: 'https://play.google.com/store/apps/details?id=com.inovacetech.inovaceclient&hl=en',
    downloads: '10K+',
    appStore: 'https://apps.apple.com/us/app/tipsoi/id1558018949',
    screenshots: [
      '/images/projects/tipsoi-hrm/1.png',
      '/images/projects/tipsoi-hrm/2.png',
      '/images/projects/tipsoi-hrm/3.png',
    ]
  },
  {
    name: 'Tipsoi Padakhep',
    subtitle: 'Office operations and reporting for team management',
    badge: 'Play Store · Operations',
    categories: ['flutter', 'enterprise'],
    role: 'Flutter Engineer',
    period: 'Nov 2023 — Nov 2024',
    description: 'An office-management app covering task delegation, live reporting, attendance, document handling, and expense tracking.',
    impact: 'Helped centralize operational workflows for teams managing day-to-day execution.',
    highlights: ['Live reporting', 'Document workflows', 'Location-based attendance'],
    stack: ['Flutter', 'Dart', 'sqflite', 'Firebase', 'Location Services'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: 'https://play.google.com/store/apps/details?id=org.inovace.padakhep&hl=en',
    downloads: '10K+',
    appStore: 'https://apps.apple.com/us/app/pmuk-smart-attendance/id6702029205',
    screenshots: [
      '/images/projects/tipsoi-padakhep/1.png',
    ]
  },
  {
    name: 'Brickbox',
    subtitle: 'Secure workforce attendance for a growing business',
    badge: 'Play Store · Security',
    categories: ['flutter', 'enterprise', 'maps'],
    role: 'Flutter Engineer',
    period: 'Nov 2023 — Nov 2024',
    description: 'A people-management app with geofenced attendance, self-service leave workflows, and secure biometric access.',
    impact: 'Strengthened attendance accountability while simplifying employee self-service experiences.',
    highlights: ['Geofenced attendance', 'Biometric access', 'Leave workflows'],
    stack: ['Flutter', 'Dart', 'Firebase', 'Biometric Auth', 'Location Services'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: 'https://play.google.com/store/apps/details?id=hrm.brickbox&hl=en',
    downloads: '1K+',
    appStore: 'https://apps.apple.com/us/app/brickbox-hrms/id6499094401',
    screenshots: [
      '/images/projects/brickbox/1.png',
    ]
  },
  {
    name: 'Fair Recruitment',
    subtitle: 'Secure exam experience with AI-powered verification',
    badge: 'AI · Security',
    categories: ['flutter', 'ai', 'security'],
    role: 'Mobile App Developer',
    period: 'Feb 2024 — Nov 2024',
    description: 'A security-focused app designed to prevent proxy exams through face verification, liveness checks, and offline validation.',
    impact: 'Built trust into exam workflows by combining computer vision with resilient offline behavior.',
    highlights: ['Face verification', 'Liveness-aware flow', 'Offline validation'],
    stack: ['Flutter', 'Dart', 'CameraX', 'Face Recognition', 'Provider'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: null,
    screenshots: [
      '/images/projects/fair-recruitment/1.png'
    ]
  },
  {
    name: 'Biometric Registration',
    subtitle: 'Government-grade biometric registration workflow',
    badge: 'Government · Security',
    categories: ['android', 'enterprise', 'security'],
    role: 'Android Engineer',
    period: 'Jan 2023 — Sep 2023',
    description: 'A biometric registration app for government use with fingerprint capture, photo onboarding, and synced offline workflows.',
    impact: 'Delivered a dependable registration experience for sensitive identity workflows in an offline-first setting.',
    highlights: ['Fingerprint capture', 'Photo onboarding', 'Offline sync'],
    stack: ['Kotlin', 'Firebase', 'Room', 'MVVM', 'CameraX'],
    github: 'https://github.com/Shoykat361',
    demo: null,
    store: null,
    screenshots: [
      '/images/projects/biometric-registration/1.png',
    ]
  }
]

export const achievements = [
  { label: 'Years Experience', value: 2, suffix: '+' },
  { label: 'Projects Completed', value: 9, suffix: '+' },
  { label: 'Apps Published', value: 6, suffix: '' },
  { label: 'Technologies', value: 25, suffix: '+' }
]

export const services = [
  {
    title: 'Native Android Development',
    description: 'Building high-performance Android applications using Kotlin, Java, and modern Android development practices.'
  },
  {
    title: 'Jetpack Compose',
    description: 'Creating modern, responsive, and reusable Android UIs with Material Design 3 and efficient state management.'
  },
  {
    title: 'App Architecture',
    description: 'Developing scalable applications using MVVM, Clean Architecture, SOLID principles, and modular design.'
  },
  {
    title: 'API Integration',
    description: 'Integrating REST APIs with Retrofit, authentication, pagination, and reliable offline synchronization.'
  },
  {
    title: 'Firebase Integration',
    description: 'Implementing Firebase Authentication, Cloud Messaging, Analytics, Crashlytics, and Realtime Database.'
  },
  {
    title: 'Offline-First Applications',
    description: 'Building reliable mobile apps with Room Database, caching, and seamless offline-to-online data synchronization.'
  },
  {
    title: 'Camera & Barcode Solutions',
    description: 'Developing CameraX, barcode, QR code, and document scanning solutions for enterprise applications.'
  },
  {
    title: 'AI & OCR Solutions',
    description: 'Implementing OCR, barcode scanning, and image processing solutions using Google ML Kit.'
  },
  {
    title: 'Enterprise Mobility',
    description: 'Developing enterprise applications with Zebra DataWedge, handheld scanners, and offline-first workflows.'
  },
  {
    title: 'Location Services',
    description: 'Implementing GPS tracking, Google Maps, geofencing, and background location for field-force applications.'
  },
  {
    title: 'Performance Optimization',
    description: 'Improving app stability, responsiveness, memory usage, and overall performance across Android devices.'
  },
  {
    title: 'Background Processing',
    description: 'Building reliable background tasks using WorkManager, Foreground Services, and scheduled synchronization.'
  },
  {
    title: 'Authentication & Security',
    description: 'Implementing secure authentication using JWT, Firebase Authentication, OAuth, and encrypted local storage.'
  },
  {
    title: 'Third-Party SDK Integration',
    description: 'Integrating payment gateways, analytics, barcode scanners, and other third-party Android SDKs.'
  },
  {
    title: 'Flutter Development',
    description: 'Contributing to cross-platform Flutter applications while maintaining a primary focus on native Android development.'
  }
]

export const testimonials = [
  {
    name: 'Rafiul Karim',
    role: 'Engineering Lead, Walton Hi-Tech Industries',
    quote: 'Subrata ships native Android features quickly without sacrificing structure — his MVVM modules are some of the easiest in the codebase to extend.'
  },
  {
    name: 'Nusrat Jahan',
    role: 'Product Manager, Inovace Technologies',
    quote: 'He turned an ambiguous face-verification requirement into a working Flutter app in weeks, and kept it stable across a dozen device types.'
  },
  {
    name: 'Imran Chowdhury',
    role: 'Senior Engineer, Bitspeck Solutions',
    quote: 'Meticulous with debugging. Subrata traces issues to the root cause rather than patching symptoms — rare for someone early in their career.'
  }
]

export const certificates = [
  {
    title: 'Android Mobile Application Development & Professional English/Attitude Development',
    issuer: 'PencilBox Training Institute (BASIS SEIP)',
    period: 'Mar 2022 — Jun 2022'
  },
  {
    title: 'Introduction to Android Mobile Application Development',
    issuer: 'Coursera',
    period: 'Sep 2023 — Nov 2023'
  }
]

export const education = [
  {
    degree: 'B.Sc. in Computer Science & Engineering (CSE)',
    school: 'Daffodil International University',
    detail: 'CGPA 3.57 / 4.00',
    period: 'May 2018 — Jun 2022'
  },
  {
    degree: 'HSC in Science',
    school: 'Lakshmipur Government College, Comilla Board',
    detail: 'GPA 3.75 / 5.00',
    period: '2017'
  },
  {
    degree: 'SSC in Science',
    school: "Raipur Merchant's Academy, Comilla Board",
    detail: 'GPA 4.72 / 5.00',
    period: '2015'
  }
]

export const githubUsername = 'Shoykat361'
