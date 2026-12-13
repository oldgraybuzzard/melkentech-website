export type AppLink = {
  href: string;
  external: boolean;
};

export type AppOwnershipType = 'melken-product' | 'client-work';

export type AppCatalogItem = {
  id: string;
  name: string;
  summary: string;
  ownershipType: AppOwnershipType;
  deployment: 'internal' | 'external';
  primaryActionLabel: string;
  availabilityLabel?: string;
  product: AppLink;
  downloads?: {
    label: string;
    link: AppLink;
  }[];
  support?: AppLink;
  privacy?: AppLink;
  operatingSystems: string[];
  applicationCategory: string;
  attribution?: {
    builtBy?: string;
    builtFor?: string;
    publishedBy?: string;
    publishedByDba?: string;
  };
};

export const appCatalog: AppCatalogItem[] = [
  {
    id: 'automacit',
    name: 'Make It Repeat',
    summary: 'A private, native macOS productivity app for reusable text, visible workflows, and repeatable routines.',
    ownershipType: 'melken-product',
    deployment: 'internal',
    primaryActionLabel: 'View Make It Repeat',
    product: {
      href: '/automacit',
      external: false,
    },
    downloads: [
      {
        label: 'Download on the Mac App Store',
        link: {
          href: 'https://apps.apple.com/us/app/make-it-repeat/id6808589403?mt=12',
          external: true,
        },
      },
    ],
    support: {
      href: '/automacit/support',
      external: false,
    },
    privacy: {
      href: '/automacit/privacy',
      external: false,
    },
    operatingSystems: ['macOS'],
    applicationCategory: 'ProductivityApplication',
  },
  {
    id: 'nulldent',
    name: 'Nulldent',
    summary: 'A fast, focused, keyboard-first text and code editor for macOS.',
    ownershipType: 'melken-product',
    deployment: 'internal',
    primaryActionLabel: 'View Nulldent',
    product: {
      href: '/nulldent',
      external: false,
    },
    downloads: [
      {
        label: 'Download on the Mac App Store',
        link: {
          href: 'https://apps.apple.com/us/app/nulldent/id6798079481?mt=12',
          external: true,
        },
      },
    ],
    support: {
      href: '/nulldent/support',
      external: false,
    },
    privacy: {
      href: '/nulldent/privacy',
      external: false,
    },
    operatingSystems: ['macOS'],
    applicationCategory: 'DeveloperApplication',
  },
  {
    id: 'safestop-rv',
    name: 'SafeStop RV',
    summary:
      'SafeStop RV 2.0 is an RV travel companion for iOS and Android with RV route guidance, community-verified safe stops, campground discovery, weather intelligence, and related travel tools.',
    ownershipType: 'melken-product',
    deployment: 'external',
    primaryActionLabel: 'Visit SafeStop RV',
    product: {
      href: 'https://rvsafestop.com',
      external: true,
    },
    support: {
      href: 'https://rvsafestop.com/contact',
      external: true,
    },
    privacy: {
      href: 'https://rvsafestop.com/privacy',
      external: true,
    },
    operatingSystems: ['iOS', 'Android'],
    applicationCategory: 'TravelApplication',
  },
  {
    id: 'productionrunner',
    name: 'ProductionRunner',
    summary:
      'A browser-based production management app that connects remote planners and admins with the shop floor. Plan repeat jobs, access drawings, track quantities and outside processing, and coordinate packing and shipping from one place.',
    ownershipType: 'melken-product',
    deployment: 'external',
    availabilityLabel: 'Now Available',
    primaryActionLabel: 'Visit ProductionRunner',
    product: {
      href: 'https://www.getproductionrunner.com',
      external: true,
    },
    operatingSystems: ['Web'],
    applicationCategory: 'BusinessApplication',
  },
  {
    id: 'aci-member-app',
    name: 'ACI Member App',
    summary:
      'Official ACI Member App with BRN lookup, membership directory, events and rallies, member communications, courtesy parking, and member-only access.',
    ownershipType: 'client-work',
    deployment: 'external',
    primaryActionLabel: 'Learn about the ACI Member App',
    product: {
      href: 'https://airstreamclub.org/newmembers/aci-member-app',
      external: true,
    },
    downloads: [
      {
        label: 'Download on the App Store',
        link: {
          href: 'https://apps.apple.com/us/app/airstream-club/id6742466189',
          external: true,
        },
      },
      {
        label: 'Get it on Google Play',
        link: {
          href: 'https://play.google.com/store/apps/details?id=org.airstreamclub.member',
          external: true,
        },
      },
    ],
    operatingSystems: ['iOS', 'Android'],
    applicationCategory: 'LifestyleApplication',
    attribution: {
      builtBy: 'Melken TechWork',
      builtFor: 'Airstream Club International (ACI)',
      publishedBy: 'Wally Byam Caravan Club International, Inc.',
      publishedByDba: 'Airstream Club International',
    },
  },
];
