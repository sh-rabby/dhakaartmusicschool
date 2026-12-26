import schoolLogo from '../assets/images/logo.jpg';
import leadershipPhoto from '../assets/images/leadership.jpg';
import fbGuitarLandscape from '../assets/images/fb-guitar-landscape.jpg';
import fbGroupShowcase from '../assets/images/fb-group-showcase.jpg';
import fbGuitarPortrait from '../assets/images/fb-guitar-portrait.jpg';
import fbInstructorArt from '../assets/images/fb-instructor-guitar-art.jpg';
import fbClassroomStudents from '../assets/images/fb-classroom-students.jpg';
import fbPaintingAction from '../assets/images/fb-painting-action.jpg';
import fbGobletsFinished from '../assets/images/fb-goblets-finished.jpg';
import fbWinterTrees from '../assets/images/fb-winter-trees.jpg';
import fbFishDrawing from '../assets/images/fb-fish-drawing.jpg';
import progVocal from '../assets/images/prog-vocal.jpg';
import progDance from '../assets/images/prog-dance.jpg';
import progKeyboard from '../assets/images/prog-keyboard.jpg';
import team1Img from '../assets/images/team-1.jpg';
import team2Img from '../assets/images/team-2.jpg';
import team3Img from '../assets/images/team-3.jpg';

export const palette = {
  cream: '#FFFBF5',
  navy: '#14213D',
  coral: '#E05A47',
  coralTint: '#FEF2F0',
  cobalt: '#2563EB',
  cobaltTint: '#EFF6FF',
  ochre: '#F59E0B',
  ochreTint: '#FFFBEB',
  teal: '#0F766E',
  tealTint: '#F0FDFA',
};

export const accentTokens = {
  coral: {
    solid: 'bg-[#E05A47] text-white',
    tint: 'bg-[#FEF2F0] text-[#E05A47]',
    surface: 'bg-[#FEF2F0]',
    border: 'border-[#E05A47]/25',
    badge: 'bg-[#FEF2F0] text-[#C84331] border-[#E05A47]/30',
    dot: 'bg-[#E05A47]',
    shadow: 'shadow-tactile-coral',
    text: 'text-[#E05A47]',
  },
  cobalt: {
    solid: 'bg-[#2563EB] text-white',
    tint: 'bg-[#EFF6FF] text-[#2563EB]',
    surface: 'bg-[#EFF6FF]',
    border: 'border-[#2563EB]/25',
    badge: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#2563EB]/30',
    dot: 'bg-[#2563EB]',
    shadow: 'shadow-tactile-cobalt',
    text: 'text-[#2563EB]',
  },
  ochre: {
    solid: 'bg-[#F59E0B] text-[#14213D]',
    tint: 'bg-[#FFFBEB] text-[#B45309]',
    surface: 'bg-[#FFFBEB]',
    border: 'border-[#F59E0B]/35',
    badge: 'bg-[#FFFBEB] text-[#B45309] border-[#F59E0B]/40',
    dot: 'bg-[#F59E0B]',
    shadow: 'shadow-tactile-ochre',
    text: 'text-[#D97706]',
  },
  teal: {
    solid: 'bg-[#0F766E] text-white',
    tint: 'bg-[#F0FDFA] text-[#0F766E]',
    surface: 'bg-[#F0FDFA]',
    border: 'border-[#0F766E]/25',
    badge: 'bg-[#F0FDFA] text-[#0F766E] border-[#0F766E]/30',
    dot: 'bg-[#0F766E]',
    shadow: 'shadow-tactile-teal',
    text: 'text-[#0F766E]',
  },
};

export const schoolInfo = {
  name: 'Dhaka Art & Music School',
  shortName: 'DAMS',
  bengaliName: 'ঢাকা আর্ট এন্ড মিউজিক স্কুল',
  mottoBengali: 'প্রতিভা বিকাশের লক্ষ্যে',
  mottoEnglish: 'Learn • Create • Perform',
  tagline: 'সাংস্কৃতিক কেন্দ্র। সাংস্কৃতিক চর্চা করা হয় এখানে।',
  established: '2022',
  logo: schoolLogo,
  locationShort: 'Staff Quarter, Demra, Dhaka',
  fullAddress: 'West Hazinagar, Staff Quarter, Demra, Dhaka-1361, Bangladesh',
  phoneDisplay: '+880 1813-970405',
  phoneHref: 'tel:+8801813970405',
  whatsappNumber: '8801813970405',
  email: 'artandmusicschool.demra@gmail.com',
  hoursSummary: 'Fri: 9:30 AM – 8:30 PM • Sat–Thu: 3:00 PM – 9:00 PM (BST)',
  socials: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/artandmusicschool.demra/',
      handle: 'artandmusicschool.demra',
    },
    {
      name: 'Instagram',
      href: 'https://www.facebook.com/artandmusicschool.demra/',
      handle: '@artandmusicschool.demra',
    },
    {
      name: 'YouTube',
      href: 'https://www.facebook.com/artandmusicschool.demra/',
      handle: 'Dhaka Art & Music School',
    },
  ],
};

export const seo = {
  title:
    'Dhaka Art & Music School (ঢাকা আর্ট এন্ড মিউজিক স্কুল) | Fine Arts, Music & Dance in Demra, Dhaka',
  description:
    'প্রতিভা বিকাশের লক্ষ্যে — Cultural centre in Demra, Dhaka offering Fine Arts & Watercolor, Classical & Modern Vocal, Guitar, Keyboard, Dance, Recitation, Spoken English & Handwriting.',
  keywords:
    'Dhaka Art & Music School, ঢাকা আর্ট এন্ড মিউজিক স্কুল, Art School Demra, Music School Demra, Guitar Class Demra, Drawing Class Dhaka, Handwriting Spoken English Demra',
  canonicalUrl: 'https://www.facebook.com/artandmusicschool.demra/',
  ogImage: fbGroupShowcase,
  author: 'Dhaka Art & Music School',
  themeColor: '#14213D',
  localBusiness: {
    name: 'Dhaka Art & Music School',
    bengaliName: 'ঢাকা আর্ট এন্ড মিউজিক স্কুল',
    description:
      'সাংস্কৃতিক কেন্দ্র। সাংস্কৃতিক চর্চা করা হয় এখানে। A vibrant cultural centre in Demra, Dhaka nurturing painting, vocal music, guitar, keyboard, dance, recitation, and handwriting.',
    url: 'https://www.facebook.com/artandmusicschool.demra/',
    telephone: '+880-1813-970405',
    email: 'artandmusicschool.demra@gmail.com',
    priceRange: 'BDT 1,500 - BDT 4,500',
    address: {
      streetAddress: 'West Hazinagar, Staff Quarter, Demra',
      addressLocality: 'Demra',
      addressRegion: 'Dhaka',
      postalCode: '1361',
      addressCountry: 'BD',
    },
    geo: {
      latitude: 23.7267,
      longitude: 90.4936,
    },
    openingHours: [
      'Fr 09:30-20:30',
      'Sa 15:00-21:00',
      'Su 15:00-21:00',
      'Mo 15:00-21:00',
      'Tu 15:00-21:00',
      'We 15:00-21:00',
      'Th 15:00-21:00',
    ],
    sameAs: ['https://www.facebook.com/artandmusicschool.demra/'],
  },
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Fees', href: '#fees' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
];

export const heroData = {
  eyebrow: 'Est. 2022 • Demra Cultural Centre',
  titleLine1: 'Where',
  titleAccent1: 'Art,',
  titleAccent2: 'Music',
  titleAccent3: 'Creative Spirit',
  titleEnd: 'Come Alive',
  bengaliTitle: 'ঢাকা আর্ট এন্ড মিউজিক স্কুল — প্রতিভা বিকাশের লক্ষ্যে',
  subcopy:
    'An inspiring contemporary arts & music conservatory in Demra, Dhaka — nurturing painters, vocalists, guitarists, dancers, and young storytellers with joyful discipline.',
  primaryCta: 'Book Free Trial',
  secondaryCta: 'Explore Programs',
  highlights: [
    { value: '2022', label: 'Est. in Demra' },
    { value: '6+', label: 'Creative Tracks' },
    { value: '339+', label: 'Community Followers' },
  ],
  images: {
    main: {
      src: fbClassroomStudents,
      alt: 'Students at Dhaka Art & Music School in Demra holding up their blue winter-tree and colorful classroom paintings',
    },
    secondary: {
      src: fbGuitarLandscape,
      alt: 'Two students at Dhaka Art & Music School practicing acoustic guitar chords side by side',
    },
    tertiary: {
      src: fbPaintingAction,
      alt: 'Student at Dhaka Art & Music School painting watercolor goblets in class',
    },
  },
};

export const marqueeItems = [
  { text: 'Fine Arts & Watercolor', icon: 'Palette' },
  { text: 'Vocal & Sangeet', icon: 'Mic2' },
  { text: 'Acoustic Guitar', icon: 'Guitar' },
  { text: 'Keyboard & Piano', icon: 'Piano' },
  { text: 'Classical Dance', icon: 'Sparkles' },
  { text: 'Poetry Recitation', icon: 'Feather' },
  { text: 'Beautiful Handwriting', icon: 'PenTool' },
  { text: 'Spoken English', icon: 'Languages' },
];

export const pillarsData = {
  eyebrow: 'Why Choose DAMS',
  titleLead: 'Built for Real Growth &',
  titleItalic: 'Creative Joy',
  subtitle:
    'Rooted in our motto “প্রতিভা বিকাশের লক্ষ্যে”, we pair warm encouragement with structured mentorship so every child and adult thrives.',
  items: [
    {
      id: 'mentors',
      icon: 'Award',
      accent: 'coral',
      bengali: 'অভিজ্ঞ ও দক্ষ শিক্ষক',
      title: 'Dedicated Faculty',
      description:
        'Patient, step-by-step mentorship across fine arts, music, dance, recitation, and handwriting.',
    },
    {
      id: 'cohorts',
      icon: 'Users',
      accent: 'cobalt',
      bengali: 'সীমিত শিক্ষার্থী ব্যাচ',
      title: 'Small Batch Focus',
      description:
        'Focused studio batches ensure every learner receives personal feedback and steady progression.',
    },
    {
      id: 'stage',
      icon: 'Mic2',
      accent: 'ochre',
      bengali: 'প্রদর্শনী ও মঞ্চ পরিবেশনা',
      title: 'Practice to Performance',
      description:
        'Regular studio recitals and showcases turn quiet learners into confident young performers.',
    },
    {
      id: 'schedule',
      icon: 'Calendar',
      accent: 'teal',
      bengali: 'সুবিধাজনক ক্লাসের সময়',
      title: 'Weekend & After-School',
      description:
        'Thoughtfully planned Friday, Saturday, and weekday afternoon batches designed around Dhaka school hours.',
    },
  ],
};

export const aboutData = {
  eyebrow: 'Our Heritage & Philosophy',
  bengaliBadge: 'প্রতিভা বিকাশের লক্ষ্যে',
  title: 'Nurturing Creative Confidence in Demra',
  lead:
    'সাংস্কৃতিক কেন্দ্র। সাংস্কৃতিক চর্চা করা হয় এখানে। Founded in 2022 in Demra, Dhaka, Dhaka Art & Music School (DAMS) gives children, teens, and adults a warm, disciplined sanctuary to Learn, Create, and Perform.',
  mission: {
    title: 'Our Mission',
    text: 'To deliver structured, joyful art, music, and cultural education in small, supportive batches that build lifelong confidence.',
  },
  vision: {
    title: 'Our Vision',
    text: 'To be Demra’s most inspiring cultural centre — bridging timeless Bengali artistic heritage with contemporary creativity.',
  },
  milestones: [
    { value: '2022', label: 'Founded in Demra' },
    { value: '6+', label: 'Core Disciplines' },
    { value: '339+', label: 'Facebook Community' },
    { value: '2027', label: 'Admissions Open' },
  ],
  image: {
    src: fbInstructorArt,
    alt: 'Dhaka Art & Music School instructor and student proudly holding a framed colorful landscape painting in Demra',
  },
};

export const programCategories = ['All', 'Fine Arts', 'Music', 'Dance & Stage', 'Kids & Writing'];

export const programsData = {
  eyebrow: 'Our Disciplines',
  title: 'Programs & Courses',
  subtitle:
    'Filter by discipline and click “Reserve Free Trial” to pre-fill your selection in our WhatsApp admission form.',
  items: [
    {
      id: 'fine-arts',
      title: 'Drawing, Watercolor & Fine Arts',
      bengaliTitle: 'চিত্রাঙ্কন ও চিত্রকলা',
      category: 'Fine Arts',
      ageGroup: 'Ages 4+ & Adults',
      duration: '12 Months',
      sessions: '2 Classes / Week',
      accent: 'coral',
      image: fbPaintingAction,
      alt: 'Student painting vibrant watercolor goblets during drawing and painting class at DAMS Demra',
      description:
        'Expressive studio practice covering sketching, perspective, watercolor washes, pastel blending, and canvas painting.',
      highlights: ['Pencil & pastel foundations', 'Color theory & watercolor', 'Annual exhibition prep'],
    },
    {
      id: 'vocal-music',
      title: 'Vocal & Sangeet Training',
      bengaliTitle: 'সঙ্গীত ও কণ্ঠসাধনা',
      category: 'Music',
      ageGroup: 'Ages 5+ (All Levels)',
      duration: '12 Months',
      sessions: '2 Classes / Week',
      accent: 'cobalt',
      image: progVocal,
      alt: 'Vocal student singing into a studio condenser microphone during vocal training',
      description:
        'Joyful vocal training uniting pure sur and taal foundations with Rabindra Sangeet, Nazrul Geeti, and modern songs.',
      highlights: ['Swar sadhana & breath control', 'Harmonium & taal foundation', 'Stage mic confidence'],
    },
    {
      id: 'guitar-studio',
      title: 'Acoustic & Classical Guitar',
      bengaliTitle: 'গিটার প্রশিক্ষণ',
      category: 'Music',
      ageGroup: 'Ages 8+ (Kids & Teens)',
      duration: '12 Months',
      sessions: '2 Classes / Week',
      accent: 'ochre',
      image: fbGuitarLandscape,
      alt: 'Students practicing acoustic guitar chords together in the Demra guitar batch',
      description:
        'Hands-on contemporary and classical guitar covering clean chords, strumming rhythms, fingerstyle, and song accompaniment.',
      highlights: ['Open chords & strumming', 'Ear training & fingerstyle', 'Loaner guitar for trial'],
    },
    {
      id: 'dance-academy',
      title: 'Classical Dance & Recitation',
      bengaliTitle: 'নৃত্যকলা ও আবৃত্তি',
      category: 'Dance & Stage',
      ageGroup: 'Ages 5–18',
      duration: '9 Months',
      sessions: '2 Classes / Week',
      accent: 'teal',
      image: progDance,
      alt: 'Graceful expressive dance posture captured in warm studio lighting',
      description:
        'Dynamic stage artistry blending graceful Bengali classical & folk dance rhythms with expressive Bangla recitation (আবৃত্তি).',
      highlights: ['Classical footwork & mudras', 'Voice modulation & diction', 'Cultural stage performances'],
    },
    {
      id: 'handwriting-spoken',
      title: 'Handwriting & Spoken English',
      bengaliTitle: 'সুন্দর হাতের লেখা ও স্পোকেন ইংলিশ',
      category: 'Kids & Writing',
      ageGroup: 'Ages 5–16',
      duration: '6 Months',
      sessions: '2 Classes / Week',
      accent: 'coral',
      image: fbFishDrawing,
      alt: 'Smiling young learner and instructor displaying colorful artwork at Dhaka Art & Music School',
      description:
        'Transform Bengali and English penmanship alongside confident everyday Spoken English and creative storytelling.',
      highlights: ['Bangla & English neat script', 'Pronunciation & fluency', 'Confidence-building activities'],
    },
    {
      id: 'keyboard-ensemble',
      title: 'Keyboard & Piano Harmony',
      bengaliTitle: 'কিবোর্ড ও আধুনিক সঙ্গীত',
      category: 'Music',
      ageGroup: 'Ages 7–18 & Adults',
      duration: '12 Months',
      sessions: '2 Classes / Week',
      accent: 'cobalt',
      image: progKeyboard,
      alt: 'Hands playing piano keys in a focused music lesson at Dhaka Art & Music School',
      description:
        'Interactive sessions focused on two-hand coordination, chord progressions, Bengali & modern melodies, and harmony.',
      highlights: ['Two-hand coordination', 'Scales & chord progressions', 'Recital & ensemble prep'],
    },
  ],
};

export const admissionStepsData = {
  eyebrow: 'How to Join',
  title: 'Your 3-Step Admission Journey',
  steps: [
    {
      number: '01',
      accent: 'coral',
      icon: 'Send',
      title: 'Submit Inquiry / WhatsApp',
      description:
        'Fill out the quick 1-minute form below to send the student’s name, age, and favorite course straight to our WhatsApp.',
    },
    {
      number: '02',
      accent: 'cobalt',
      icon: 'CalendarCheck',
      title: 'Attend Free Trial Class',
      description:
        'Visit our Demra studio for a complimentary hands-on trial session and meet our mentors with zero obligation.',
    },
    {
      number: '03',
      accent: 'teal',
      icon: 'CheckCircle2',
      title: 'Begin Your Creative Batch',
      description:
        'Choose your preferred Friday, Saturday, or weekday batch, receive your starter plan, and start creating!',
    },
  ],
};

export const feesData = {
  eyebrow: 'Tuition & Fees',
  title: 'Simple, Transparent Fee Plans',
  subtitle:
    'Honest monthly plans in Demra with a 10% sibling discount and savings when combining two disciplines.',
  tiers: [
    {
      id: 'foundation',
      name: 'Foundation / Kids',
      bengaliName: 'শিশু ও জুনিয়র ব্যাচ',
      badge: 'শিশু ও জুনিয়র ব্যাচ',
      price: '৳1,500',
      period: '/ month',
      note: 'Ages 4–10 • Drawing, Dance or Handwriting',
      admissionFee: 'One-time Admission: ৳1,000',
      highlighted: false,
      accent: 'coral',
      programDefault: 'Drawing, Watercolor & Fine Arts',
      features: [
        '2 guided studio classes per week',
        'Foundational syllabus & joyful projects',
        'Regular parent progress feedback',
        'Participation in studio showcases',
        'Trial materials provided in class',
      ],
    },
    {
      id: 'regular-diploma',
      name: 'Regular Conservatory Track',
      bengaliName: 'নিয়মিত কোর্স প্ল্যান',
      badge: 'Most Popular',
      price: '৳2,000',
      period: '/ month',
      note: 'All Ages • Vocal, Guitar, Keyboard or Fine Arts',
      admissionFee: 'One-time Admission: ৳1,200',
      highlighted: true,
      accent: 'cobalt',
      programDefault: 'Vocal & Sangeet Training',
      features: [
        '2 intensive studio classes per week',
        'Structured graded curriculum',
        'Practice-to-performance stage coaching',
        'Official progression certificate',
        'Dedicated small batch mentorship',
      ],
    },
    {
      id: 'private-mentorship',
      name: 'Private 1-on-1 Mentorship',
      bengaliName: 'ব্যক্তিগত মেন্টরশিপ',
      badge: 'ব্যক্তিগত মেন্টরশিপ',
      price: '৳4,200',
      period: '/ month',
      note: 'Custom Pace • All Ages',
      admissionFee: 'One-time Admission: ৳1,500',
      highlighted: false,
      accent: 'teal',
      programDefault: 'Acoustic & Classical Guitar',
      features: [
        'Personalized 1-on-1 mentor coaching',
        'Custom schedule & fast-track pacing',
        'Audition, recital & portfolio prep',
        'Direct WhatsApp practice feedback',
        'Priority solo slot at showcases',
      ],
    },
  ],
};

export const scheduleData = {
  eyebrow: 'Weekly Timetable',
  title: 'Interactive Batch Schedule',
  subtitle: 'Demra Studio Hours • Fri: 9:30 AM – 8:30 PM | Sat–Thu: 3:00 PM – 9:00 PM',
  days: ['All', 'Friday', 'Saturday', 'Sun-Tue', 'Mon-Wed'],
  batches: [
    {
      id: 'fri-art',
      dayFilter: 'Friday',
      time: '9:30 AM – 11:30 AM',
      discipline: 'Drawing, Watercolor & Fine Arts',
      level: 'Beginner',
      batchType: 'Weekend Morning',
      room: 'Atelier A (Daylight)',
      accent: 'coral',
    },
    {
      id: 'fri-vocal',
      dayFilter: 'Friday',
      time: '3:00 PM – 5:00 PM',
      discipline: 'Vocal & Sangeet Training',
      level: 'All Levels',
      batchType: 'Weekend Afternoon',
      room: 'Vocal Studio 1',
      accent: 'cobalt',
    },
    {
      id: 'sat-handwriting',
      dayFilter: 'Saturday',
      time: '3:30 PM – 5:00 PM',
      discipline: 'Handwriting & Spoken English',
      level: 'Kids & Teens',
      batchType: 'Weekend Afternoon',
      room: 'Studio B',
      accent: 'coral',
    },
    {
      id: 'sat-guitar',
      dayFilter: 'Saturday',
      time: '5:00 PM – 6:45 PM',
      discipline: 'Acoustic & Classical Guitar',
      level: 'All Levels',
      batchType: 'Weekend Evening',
      room: 'Rhythm Studio',
      accent: 'ochre',
    },
    {
      id: 'suntue-art',
      dayFilter: 'Sun-Tue',
      time: '4:30 PM – 6:00 PM',
      discipline: 'Drawing, Watercolor & Fine Arts',
      level: 'Beginner–Inter',
      batchType: 'After-School',
      room: 'Atelier A',
      accent: 'coral',
    },
    {
      id: 'suntue-vocal',
      dayFilter: 'Sun-Tue',
      time: '6:30 PM – 8:00 PM',
      discipline: 'Vocal & Sangeet Training',
      level: 'All Levels',
      batchType: 'Evening Batch',
      room: 'Vocal Studio 1',
      accent: 'cobalt',
    },
    {
      id: 'monwed-dance',
      dayFilter: 'Mon-Wed',
      time: '5:00 PM – 6:30 PM',
      discipline: 'Classical Dance & Recitation',
      level: 'Kids & Teens',
      batchType: 'After-School',
      room: 'Performance Floor',
      accent: 'teal',
    },
    {
      id: 'monwed-keys',
      dayFilter: 'Mon-Wed',
      time: '6:30 PM – 8:00 PM',
      discipline: 'Keyboard & Piano Harmony',
      level: 'Beginner–Inter',
      batchType: 'Evening Batch',
      room: 'Rhythm Studio',
      accent: 'ochre',
    },
  ],
};

export const galleryData = {
  eyebrow: 'Studio Moments',
  title: 'Curated Bento Gallery',
  subtitle: 'Click any photo for fullscreen lightbox (Esc, Left, Right)',
  items: [
    {
      id: 'gal-1',
      src: fbGroupShowcase,
      alt: 'Ten students at Dhaka Art & Music School proudly holding up sunset and night-sky paintings',
      title: 'Annual Student Art Showcase',
      category: 'Fine Arts',
      accent: 'coral',
      span: 'md:col-span-2 md:row-span-2',
    },
    {
      id: 'gal-2',
      src: fbGuitarPortrait,
      alt: 'Students practicing acoustic guitar chords in the Demra studio',
      title: 'Acoustic Guitar Batch',
      category: 'Music',
      accent: 'ochre',
      span: 'md:col-span-1',
    },
    {
      id: 'gal-3',
      src: fbGobletsFinished,
      alt: 'Student holding his splatter-textured watercolor goblets painting at DAMS',
      title: 'Watercolor Goblets Study',
      category: 'Studio Art',
      accent: 'teal',
      span: 'md:col-span-1',
    },
    {
      id: 'gal-4',
      src: fbWinterTrees,
      alt: 'Two young students holding bright blue winter-tree paintings in class',
      title: 'Winter Night Sky Paintings',
      category: 'Fine Arts',
      accent: 'coral',
      span: 'md:col-span-1',
    },
    {
      id: 'gal-5',
      src: fbFishDrawing,
      alt: 'Cheerful young student and instructor showing a bright orange fish drawing',
      title: 'Creative Illustration Joy',
      category: 'Kids Studio',
      accent: 'teal',
      span: 'md:col-span-1',
    },
    {
      id: 'gal-6',
      src: fbGuitarLandscape,
      alt: 'Two students practicing acoustic guitars side by side near the sunlit classroom window',
      title: 'Chord & Rhythm Practice',
      category: 'Music',
      accent: 'cobalt',
      span: 'md:col-span-2',
    },
  ],
};

export const teamData = {
  eyebrow: 'Our Team & Leadership',
  title: 'Academic Leadership & Mentors',
  subtitle:
    'Guided by patient artists, vocalists, musicians, and caring educators dedicated to every student’s creative journey.',
  founder: {
    name: 'Principal & Cultural Direction',
    role: 'Academic Leadership • Dhaka Art & Music School',
    bengaliRole: 'প্রতিভা বিকাশের লক্ষ্যে • ডেমরা, ঢাকা',
    credentials: 'Visual Arts, Classical Music & Youth Mentorship',
    experience: 'Est. 2022 in Demra, Dhaka',
    quote:
      'সাংস্কৃতিক কেন্দ্র। সাংস্কৃতিক চর্চা করা হয় এখানে — every child carries a unique melody and color inside them. Our purpose at DAMS is to build joyful confidence and a lifelong love for art and music.',
    bio: 'Founded in Demra to give neighborhood families a warm, inspiring home where drawing, vocal sangeet, guitar, keyboard, dance, handwriting, and spoken English are taught with heart.',
    image: leadershipPhoto,
    alt: 'Dhaka Art & Music School leadership team at the annual cultural and prize-giving ceremony in Demra',
  },
  mentors: [
    {
      id: 'mentor-1',
      name: 'Visual Arts & Penmanship Lead',
      role: 'Drawing, Watercolor & Handwriting',
      credentials: 'Fine Arts & Neat Script Faculty',
      experience: 'Staff Quarter Studio, Demra',
      accent: 'coral',
      image: team1Img,
      alt: 'Visual Arts and Handwriting faculty mentor portrait',
    },
    {
      id: 'mentor-2',
      name: 'Guitar & Keyboard Lead',
      role: 'Director • Guitar & Keys',
      credentials: 'Acoustic, Fingerstyle & Harmony',
      experience: 'Staff Quarter Studio, Demra',
      accent: 'ochre',
      image: team2Img,
      alt: 'Guitar and Keyboard faculty mentor portrait',
    },
    {
      id: 'mentor-3',
      name: 'Vocal, Dance & Recitation Lead',
      role: 'Vocal, Dance & Spoken English',
      credentials: 'Practice to Performance Coaching',
      experience: 'Staff Quarter Studio, Demra',
      accent: 'teal',
      image: team3Img,
      alt: 'Vocal, Dance, and Recitation faculty mentor portrait',
    },
  ],
};

export const testimonialsData = {
  eyebrow: 'Testimonials',
  title: 'What Parents & Students Say',
  items: [
    {
      id: 'test-1',
      quote:
        'My daughter wakes up excited every Friday morning for her drawing and handwriting classes. The energy is joyful, colorful, yet wonderfully disciplined.',
      author: 'Parent from Demra',
      role: 'Kids Fine Arts & Handwriting',
      accent: 'coral',
      rating: 5,
    },
    {
      id: 'test-2',
      quote:
        'The mentors genuinely care about every student’s rhythm and confidence. Going from shy humming to singing confidently in Practice to Performance sessions was magical.',
      author: 'Parent from Staff Quarter',
      role: 'Vocal & Guitar Batch',
      accent: 'cobalt',
      rating: 5,
    },
    {
      id: 'test-3',
      quote:
        'A truly inspiring cultural sanctuary right in Demra! Combining art, music, and Spoken English under one roof gives children real confidence.',
      author: 'Community Guardian',
      role: 'Conservatory Track',
      accent: 'teal',
      rating: 5,
    },
  ],
};

export const faqData = {
  eyebrow: 'Common Questions',
  title: 'Frequently Asked Questions',
  items: [
    {
      id: 'faq-1',
      question: 'What age groups can join Dhaka Art & Music School?',
      answer:
        'We welcome students from age 4–5 for Drawing, Handwriting, Dance, and Vocal, age 7 for Keyboard, and age 8+ for Acoustic Guitar. Teen and adult learners are also warmly welcome.',
    },
    {
      id: 'faq-2',
      question: 'Do you offer a free trial class before admission?',
      answer:
        'Yes! Every prospective student receives a complimentary trial session so you can meet the mentors, visit our Demra studio, and experience the class energy before enrolling.',
    },
    {
      id: 'faq-3',
      question: 'Do students need to bring their own instruments or art supplies?',
      answer:
        'For your trial session, basic studio drawing paper, colors, and loaner guitars/keyboards are available at the school. Mentors provide a simple starter checklist after admission.',
    },
    {
      id: 'faq-4',
      question: 'Where in Demra is the school located?',
      answer:
        'Our studio is located at West Hazinagar, Staff Quarter, Demra, Dhaka-1361. Contact us on +880 1813-970405 for directions or to schedule a visit.',
    },
    {
      id: 'faq-5',
      question: 'What courses are currently open for admission?',
      answer:
        'Admissions are open for Drawing & Watercolor (চিত্রাঙ্কন), Vocal Music (সঙ্গীত), Guitar (গিটার), Keyboard (কীবোর্ড), Dance (নৃত্যকলা), Recitation (আবৃত্তি), Beautiful Handwriting (সুন্দর হাতের লেখা), and Spoken English.',
    },
    {
      id: 'faq-6',
      question: 'How does the admission process work?',
      answer:
        'Simply fill out the quick 1-minute form below and click “Submit & Open in WhatsApp”. Your details go straight to our WhatsApp desk (+880 1813-970405) to confirm your trial slot.',
    },
  ],
};

export const admissionsData = {
  eyebrow: 'Admissions Open',
  title: 'Book Your Free Trial & Chat on WhatsApp',
  subtitle:
    'Fill in 4 quick fields and hit submit — your details validate cleanly and open straight inside WhatsApp to our Demra admission desk.',
  batchOptions: [
    'Friday (Weekend)',
    'Saturday (Weekend)',
    'Sun–Tue (Weekday)',
    'Mon–Wed (Weekday)',
  ],
};
