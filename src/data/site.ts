export const SITE = {
  businessName: 'Bandari Picks',
  ownerName: 'Bandari Prashanth',
  firstName: 'Prashanth',
  initials: 'BP',
  audience: 'friends and family',
  cityShort: 'Hyderabad, India',
  heroKicker: 'For friends and family. Based in Hyderabad, working across India.',
  promiseBefore: 'One film ',
  promiseItalic: 'tonight,',
  promiseAfter: ' no scrolling.',
  heroSubline:
    'I set up a short pick form, a watchlist board, and a Friday email, with Google Sheets and Excel keeping the lists behind them tidy.',
  price: 'Rs 15,000 setup + Rs 3,000 a month',
  bookingUrl: 'https://cal.com/bandari-prashanth-9yp7gk/20-min-call',
  whatsappNumber: '916302496989',
  whatsappUrl: 'https://wa.me/916302496989',
  email: 'prashanthbandari6906@gmail.com',
  emailUrl: 'mailto:prashanthbandari6906@gmail.com',
  problemSentence:
    'You sit down with your friends and family to pick something to watch, scroll through the same lists again and again, lose track of the films you meant to see, and still end up starting nothing.',
} as const;

export interface WorkItem {
  number: string;
  image: string;
  alt: string;
  title: string;
  today: string;
  withBrand: string;
}

export const WORK_ITEMS: WorkItem[] = [
  {
    number: '01',
    image: '/work-1.jpg',
    alt: 'Short film pick form setup for Bandari Picks',
    title: 'Short film pick form',
    today:
      'Choosing a genre and matching your free time turns into a long scroll through menus.',
    withBrand:
      'A short form turns a genre and your free time into one film plus two backups.',
  },
  {
    number: '02',
    image: '/work-2.jpg',
    alt: 'Watchlist board setup for Bandari Picks',
    title: 'Watchlist board',
    today:
      'Every film you mean to watch sits scattered across chats, notes, and memory.',
    withBrand:
      'A watchlist board keeps every film you mean to watch, with genre and status in one place.',
  },
  {
    number: '03',
    image: '/work-3.jpg',
    alt: 'Friday picks email and tidy lists setup for Bandari Picks',
    title: 'Friday picks email',
    today:
      'The weekend arrives with no fresh list ready for the genres you follow, and messy sheets behind it.',
    withBrand:
      'Each Friday an email brings fresh picks for the genres you follow, while Google Sheets and Excel keep the lists behind all three tidy.',
  },
];

export const WITHOUT_LINES = [
  'You open different menus with your friends and family and keep scrolling.',
  'Films you meant to watch stay buried and forgotten when you finally sit down.',
  'A genre and the free time you have turn into another long debate.',
  'Friday evening arrives with no fresh picks waiting for the genres you follow.',
];

export const WITH_LINES = [
  'A short form turns a genre and the free time into one film plus two backups.',
  'A watchlist board keeps every film you mean to watch, with genre and status in one place.',
  'Each Friday an email brings fresh picks for the genres you follow.',
  'Google Sheets and Excel keep the lists behind all three tidy.',
];

export interface StepItem {
  number: string;
  title: string;
  description: string;
  showPrice?: boolean;
}

export const START_STEPS: StepItem[] = [
  {
    number: '1',
    title: 'A 20 minute call',
    description:
      'We talk through how you, your friends, and your family pick films today and what lists you already keep.',
  },
  {
    number: '2',
    title: 'A plan for your movie nights',
    description:
      'I map out your short form, watchlist board, Friday email, and the Google Sheets and Excel lists behind them.',
  },
  {
    number: '3',
    title: 'I set it up and show you through it',
    description:
      'I build all three, tidy the lists behind them, and walk you, your friends, and your family through how to use them.',
    showPrice: true,
  },
];

export const LETTER_PARAGRAPHS = [
  'I am a student in Hyderabad. I built Bandari Picks because deciding what to watch with friends and family often ends in more scrolling than watching.',
  'I keep things simple and tidy: a short form that turns a genre and free time into one film plus two backups, a watchlist board with genre and status in one place, and a Friday email with fresh picks for the genres you follow. Google Sheets and Excel hold the lists behind all three in order.',
  'I work directly with people across India, one person to another. If you want to talk it through, book a call and we can figure out what fits you.',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is Bandari Picks for?',
    answer:
      'Bandari Picks is for friends and family. I live in Hyderabad and work with people from all over India.',
  },
  {
    question: 'What do you set up?',
    answer:
      'I set up a short form that turns a genre and free time into one film plus two backups, a watchlist board that keeps every film you mean to watch with genre and status in one place, and a Friday email with fresh picks for the genres you follow. I also keep the Google Sheets and Excel lists behind all three tidy.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'We agree on the setup timing during our 20 minute call, once I see what lists you already have.',
  },
  {
    question: 'What does it cost?',
    answer:
      'The setup and monthly price is listed under Step 3 in How we start above, and we walk through it on our call.',
  },
  {
    question: 'How do we start?',
    answer:
      'Use any booking button on this page to pick a 20 minute call, message me on WhatsApp, or send me an email.',
  },
];
