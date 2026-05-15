export const HERO_CONTENT = {
  title: "M.Cüneyt AYKAÇ",
  subtitle: "Computer Engineer",
  description: "I am a software developer who likes to solve problems.",
  ctaPrimary: "View My Work",
  ctaSecondary: "Contact Me"
};

export const ABOUT_CONTENT = {
  title: "About Me.",
  text: "I see the software world like a game stage. I write the rules in code, I level up while solving problems. I develop mobile applications, but my real passion is to make complex things simple and fun."
};

export const SKILLS_CONTENT = {
  title: "Software Skills",
  categories: [
    {
      title: "Mobile Development",
      skills: ["Flutter & Dart", "iOS Native (Swift, Xcode, CocoaPods)", "React"]
    },
    {
      title: "State Management",
      skills: ["Bloc & Cubit", "GetX", "Riverpod", "Provider", "VIPER", "Redux"]
    },
    {
      title: "Backend & Databases",
      skills: [
        "Firebase (Auth, Firestore, Storage, Cloud Messaging, Analytics, Crashlytics, App Distribution, Remote Config)",
        "MySQL, SQLite, PostgreSQL"
      ]
    },
    {
      title: "API & Web Services",
      skills: ["REST API Integration", "HTTP/Dio", "Postman (API testing)"]
    },
    {
      title: "Version Control & CI/CD",
      skills: ["Git (GitHub, Bitbucket, Azure)", "Codemagic", "Maestro (Mobile UI testing)"]
    },
    {
      title: "Soft Skills & Agile",
      skills: ["Problem Solving & Analytical Thinking", "Team Management & Collaboration", "Agile / Scrum Methodology", "Adaptability & Continuous Learning", "Effective Communication"]
    }
  ]
};

export const EXPERIENCE_CONTENT = {
  experienceTitle: "Experience",
  educationTitle: "Education",
  experiences: [
    {
      role: "Software Development Specialist",
      date: "01/02/2026 – Current",
      company: "Turkuvaz Medya Grubu"
    },
    {
      role: "FLUTTER DEVELOPER",
      date: "25/02/2024 – 01/02/2026",
      company: "DÜZEY A.Ş VIA BERKUT TECHNOLOGY (OUTSOURCING)"
    },
    {
      role: "FLUTTER DEVELOPER",
      date: "01/09/2023 – 15/02/2024",
      company: "QUEDYNE"
    },
    {
      role: "FLUTTER DEVELOPER",
      date: "15/08/2022 – 16/01/2024",
      company: "IND YAZILIM BILIŞIM TEKNOLOJILERI SANAYI VE TICARET A.Ş."
    }
  ],
  education: [
    {
      degree: "COMPUTER ENGINEERING",
      date: "2018-2022",
      institution: "Necmettin Erbakan University"
    }
  ]
};

export const PROJECTS_CONTENT = {
  title: "Projects I Worked",
  intro: "In the projects I mentioned below, I used Flutter Flavor to develop on a single codebase and made improvements based on Solid Principles and Atomic Design. I took part in debugging, improving user interfaces, code review and publishing processes.",
  projectsList: [
    {
      title: "UniCoWallet",
      subtitle: "Corporate expense management app",
      video: "/videos/unicowallet.mp4",
      description: "UniCoWallet is a corporate expense management application designed to simplify operations and make business processes more efficient. It is published publicly on Google Play and as a custom app on the App Store.",
      tech: [
        "Flutter, MVVM Architecture, Restfull API & Firebase, Provider",
        "Firebase App Distribution (CI/CD)",
        "Task Management (Jira), Git (Azure)",
        "Flavor, Firebase suite, Dio, Hive, EasyLocalization, FlutterGen, Equatable"
      ]
    },
    {
      title: "SATURN",
      subtitle: "Sales force automation app for sales representatives of Düzey A.Ş",
      video: "/videos/saturn.mp4",
      description: "The application is designed to facilitate the work processes of field teams and increase their productivity. The development process is ongoing.",
      tech: [
        "Flutter, MVVM Architecture, Restfull API & Firebase, Provider",
        "Firebase App Distribution (CI/CD), Task Management (Jira), Git (Azure)",
        "Flavor, Firebase suite, Dio, Hive, Get It, GoRouter, DeepLink, Google Maps, SQLite"
      ]
    },
    {
      title: "Dipo",
      subtitle: "B2B app for Düzey A.Ş",
      video: "/videos/duzeymarket.mp4",
      description: "This is the mobile application of the Düzey Market website. I managed the launch processes on Google Play and AppStore.",
      tech: [
        "Flutter, Flavor, MVVM Architecture, Restfull API, Provider",
        "Firebase (App Distribution (CI/CD), Crashlytics, Analytics, Remote Config, FCM), Task Management (Jira), Git (Azure)",
        "Dio, GoRouter, Easy Localization, Hive, Flutter Gen, Flutter WebView, Barcode Scanner, App Tracking Transparency"
      ],
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.duzey.duzey_market_mobil&hl=tr" },
        { label: "App Store", url: "https://apps.apple.com/us/app/d%C3%BCzey-market/id6738417631" }
      ]
    },
    {
      title: "QPFace",
      subtitle: "Face Analysis Application",
      video: "/videos/qpface.mp4",
      description: "An engaging social application where users capture their faces to receive real-time, detailed facial analysis. Beyond discovering unique insights about their facial features, users can seamlessly share their fun analysis results with friends.",
      tech: [
        "Flutter, MVVM Architecture, RESTful APIs",
        "SOLID Principles, Scrum Methodologies",
        "Firebase Core, Auth, Crashlytics, Analytics",
        "Google ML Kit, Google Mobile ADS, Postgres",
        "Json Annotation/Serializable, Dio, GetIt, Hive, Mobx, Freezed"
      ],
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.qpface.qp&hl=tr" }
      ]
    },
    {
      title: "Sahne Esenler",
      subtitle: "Event & Theater App",
      video: "/videos/sahneesenler.mp4",
      description: "An event and theater application developed for users to easily track and discover local events. Managed through agile methodologies and published publicly on both Google Play Store and Apple App Store.",
      tech: [
        "Flutter, MVVM-R Design Pattern, RESTful APIs",
        "SOLID Principles, Atomic Design",
        "Task Management (Trello), Scrum Methodologies",
        "Dio, GetIt, Easy Locatization, Get Storage, Flutter Map",
        "Hive, Mobx, Freezed, Path, Provider, Local Notifications, Firebase Cloud Messaging"
      ],
      links: [
        { label: "Play Store", url: "https://play.google.com/store/apps/details?id=com.sahne_esenler_belediyesi&hl=tr" },
        { label: "App Store", url: "https://apps.apple.com/tr/app/sahne-esenler/id6448350879" }
      ]
    },
    {
      title: "OMIS PROJECT",
      subtitle: "ERP-based Applications",
      video: "/videos/omisproject.mp4",
      description: "A suite of localized ERP-based applications (OMIS ESENLER, OMIS SULTANGAZI, OMIS BALSU, etc.) developed efficiently on a single codebase. Built to support multiple municipalities and clients, the applications are distributed separately to the App Store and Play Store.",
      tech: [
        "Flutter Flavor, MVVM Architecture, RESTful APIs",
        "SOLID Principles, Atomic Design",
        "CodeMagic CI/CD",
        "Dio, GetIt, Hive, Mobx, Freezed",
        "Path Provider, Local Notifications, Firebase Client Messaging"
      ]
    },
    {
      title: "Commerscope",
      subtitle: "Marketplace Integration App (E-Commerce)",
      video: "/videos/commerscope.mp4",
      description: "A comprehensive Marketplace Integration application tailored for E-Commerce. Designed to seamlessly connect various marketplaces and streamline the overall shopping integration experience.",
      tech: [
        "Flutter, MVVM-R Design Pattern, RESTful APIs",
        "SOLID Principles, Atomic Design",
        "Dio, EasyLocalization, GetStorage, Hive",
        "Provider, Freezed, Path Provider, Mobile Scanner, Local Notification, Firebase"
      ]
    }
  ]
};

export const CONTACT_CONTENT = {
  title: "Contact Me",
  name: "M. Cüneyt AYKAÇ",
  emailLabel: "Email:",
  email: "cuneytaykac2@gmail.com",
  phoneLabel: "Phone:",
  phone: "+90 545 326 03 56",
  phoneLink: "+905453260356",
  socialLabel: "Social Media:",
  linkedin: "http://www.linkedin.com/in/c%C3%BCneytaykac",
  linkedinLabel: "LinkedIn",
  instagram: "https://www.instagram.com/cuneytaykac_/",
  instagramLabel: "Instagram",
  statsNumber: "08",
  statsLabel: "Projects Completed"
};

export const GLOBAL_CONTENT = {
  logo: "CA.",
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact"
  },
  footer: "Cüneyt AYKAÇ. All rights reserved."
};
