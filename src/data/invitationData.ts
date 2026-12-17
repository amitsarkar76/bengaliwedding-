export interface StoryBeat {
  label: string;
  text: string;
}

export interface FamilyField {
  label: string;
  value: string;
}

export interface CeremonyEvent {
  id: string;
  image: string;
  name: string;
  day: string;
  time: string;
}

export interface ScheduleEventCopy {
  title: string;
  date: string;
  time: string;
  venueLabel: string;
  venue: string;
  mapQuery: string;
}

export const toBengaliDigits = (input: number | string): string =>
  String(input).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export function artSrc(name: string, wideName?: string, isDesktop?: boolean): string {
  const desktop = isDesktop ?? (typeof window !== 'undefined' && window.innerWidth >= 1024);
  if (desktop && wideName) return `/img/${wideName}.webp`;
  return `/img/${name}.webp`;
}

export const INVITATION_DATA = {
  couple: {
    bride: 'অনিতা',
    groom: 'প্রীতম',
    groomShort: 'প্রীত',
  },
  opening: {
    blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
    titleTop: 'শুভ',
    titleBottom: 'বিবাহ',
    names: 'অনিতা ও প্রীতম',
    dateBn: '১১শে মাঘ ১৪৩৩',
    hint: 'নিচে নামুন',
    tapHint: 'ছুঁয়ে দেখুন',
    guestLine: '{name}, আপনার নিমন্ত্রণ রইল',
  },
  bride: {
    title: 'আমাদের মেয়ে বিয়ে',
    line: 'লজ্জা পাচ্ছে, তবু হাসিটা লুকোতে পারছে না।',
    knockerPrompt: 'কড়া নাড়ুন',
    knockerAria: 'দরজায় কড়া নাড়ুন',
  },
  groom: {
    title: ' প্রীতম এর সাথে',
    line: 'টোপরটা এখনও সোজা করে পরতে শেখেনি।',
    curtainPrompt: 'পর্দা সরান',
    toporAria: 'টোপর সোজা করুন',
  },
  story: {
    title: 'গাঁটছড়া',
    line: 'দুজনের গল্প, তিন লাইনে',
    beats: [
      {
        label: 'প্রথম দেখা',
        text: 'কলেজ স্ট্রিটের এক বইয়ের দোকানে, একই বই দুজনে একসঙ্গে টেনে ধরেছিল।',
      },
      {
        label: 'তারপর',
        text: 'অনেক কাপ চা, অনেক তর্ক, অনেক বৃষ্টির বিকেল।',
      },
      {
        label: 'এবার',
        text: 'সাত পাক, আর বাকি রাস্তাটা একসঙ্গে।',
      },
    ] as StoryBeat[],
  },
  families: {
    title: 'দুই বাড়ি',
    line: 'যাঁদের আশীর্বাদে এই দিন',
    brideCaption: 'কনেপক্ষ',
    groomCaption: 'বরপক্ষ',
    bride: [
      { label: 'কনে', value: 'কল্যাণীয়া অনিতা' },
      { label: 'পিতা', value: 'শ্রী অখিল সরকার' },
      { label: 'মাতা', value: 'শ্রীমতী অপর্ণা সরকার' },
      { label: 'নিবাস', value: 'ভাটভাঙা, নদিয়া' },
    ] as FamilyField[],
    groom: [
      { label: 'বর', value: 'কল্যাণীয় প্রীতম' },
      { label: 'পিতা', value: 'শ্রী পবিত্র কীর্তনীয়া' },
      { label: 'মাতা', value: 'শ্রীমতী নমিতা কীর্তনীয়া' },
      { label: 'নিবাস', value: 'রায়নগর, নদিয়া' },
    ] as FamilyField[],
  },
  events: {
    title: 'অনুষ্ঠান',
    hint: 'পট খুলছে, নিচে নামুন',
    items: [
      {
        id: 'aiburobhat',
        image: 'event-aiburobhat-soft',
        name: 'আইবুড়ো ভাত',
        day: 'সোমবার, ১০শে মাঘ ১৪৩৩',
        time: 'দুপুর ১টা',
      },
      {
        id: 'mehendi',
        image: 'event-mehendi-soft',
        name: 'মেহেন্দি',
        day: 'সোমবার, ১০শে মাঘ ১৪৩৩',
        time: 'সন্ধে ৬টা',
      },
      {
        id: 'gayeholud',
        image: 'event-gayeholud-soft',
        name: 'গায়ে হলুদ',
        day: 'মঙ্গলবার, ১১শে মাঘ ১৪৩৩',
        time: 'সকাল ৯টা',
      },
      {
        id: 'biye',
        image: 'event-biye-soft',
        name: 'বিয়ে',
        day: 'মঙ্গলবার, ১১শে মাঘ ১৪৩৩',
        time: 'লগ্ন রাত ৮টা ০০ মিনিট',
      },
      
    ] as CeremonyEvent[],
  },
  letter: {
    blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
    heading: 'সবিনয় নিবেদন',
    salutation: 'মহাশয় / মহাশয়া,',
    paragraphs: [
      'প্রজাপতির আশীর্বাদে আগামী ১১শে মাঘ ১৪৩৩, মঙ্গলবার আমাদের একমাত্র কন্যা কল্যাণীয়া অনিতার সঙ্গে কল্যাণীয় প্রীতমের শুভ বিবাহ স্থির হয়েছে।',
      'এই শুভদিনে আপনি সপরিবারে এসে নবদম্পতিকে আশীর্বাদ করলে আমরা খুশি হব।',
      'পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
    ],
    closing: 'বিনীত',
    signers: ['শ্রী অখিল সরকার', 'শ্রীমতী অপর্ণা সরকার'],
    tapPrompt: 'পত্র খুলুন',
  },
  schedule: {
    countdownTarget: '2027-01-26T20:00:00+05:30',
    bn: {
      title: 'দিনক্ষণ',
      events: [
        {
          title: 'শুভ বিবাহ',
          date: 'মঙ্গলবার, ১১শে মাঘ ১৪৩৩',
          time: 'লগ্ন রাত ৮টা ০০ মিনিট',
          venueLabel: 'স্থান',
          venue: 'ভাতভাঙ্গা, দলুয়াবাড়ি, নদিয়া',
          mapQuery: 'https://maps.app.goo.gl/rdKN5p5xoKXfTAdaA',
        },
        
      ] as ScheduleEventCopy[],
      countdownLabels: {
        days: 'দিন',
        hours: 'ঘণ্টা',
        minutes: 'মিনিট',
        seconds: 'সেকেন্ড',
      },
      countdownToday: 'আজ বিয়ে!',
      countdownDone: 'শুভ বিবাহ সম্পন্ন',
      calendarButton: 'ক্যালেন্ডারে রাখুন',
    },
    en: {
      title: 'Programme',
      events: [
        {
          title: 'Wedding',
          date: 'Sunday, 26 January 2027',
          time: 'Muhurat 8:00 pm',
          venueLabel: 'Venue',
          venue: 'Bhatbhaga, Daluabari, Nadia',
          mapQuery: 'https://maps.app.goo.gl/rdKN5p5xoKXfTAdaA',
        },
      ] as ScheduleEventCopy[],
      countdownLabels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      countdownToday: 'Today is the Wedding!',
      countdownDone: 'Wedding celebrations completed',
      calendarButton: 'Add to calendar',
    },
    ics: [
      {
        uid: 'wedding-20270126@anita-pritam',
        summary: 'শুভ বিবাহ — অনিতা ও প্রীতম',
        description: 'অনিতা ও প্রীতমের শুভ বিবাহ',
        location: 'ভাতভাঙ্গা, দলুয়াবাড়ি, নদিয়া, পশ্চিমবঙ্গ',
        start: '2027-01-25T20:00:00Z',
        end: '2027-01-25T23:30:00Z',
      },
    ],
  },
  footer: {
    line: 'আসবেন কিন্তু।',
    names: 'অনিতা ও প্রীতম',
    shower: 'ফুল ছড়ান',
    share: 'নিমন্ত্রণ পাঠান',
    shareText: 'অনিতা আর প্রীতমের বিয়ের নিমন্ত্রণ',
    copied: 'লিংক কপি হয়েছে',
  },
};

export const triggerPetalShower = (x: number, y: number, count = 24, spread = 1) => {
  window.dispatchEvent(new CustomEvent('gaatchhora:shower', { detail: { x, y, count, spread } }));
};

export const triggerFullShower = (count = 54) => {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
  for (let i = 0; i < 6; i++) {
    triggerPetalShower((w * (i + 0.5)) / 6, -15, Math.round(count / 6), 0.45);
  }
};

export const triggerButterflyVisit = (x: number, y: number) => {
  window.dispatchEvent(new CustomEvent('gaatchhora:visit', { detail: { x, y } }));
};
