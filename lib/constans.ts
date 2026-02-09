export type Event = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string; // YYYY-MM-DD
  time: string;
};

export const events: Event[] = [
  {
    title: 'KubeCon + CloudNativeCon Europe',
    image: '/images/event1.png',
    slug: 'kubecon-cloudnativecon-europe',
    location: 'Amsterdam, Netherlands',
    date: '2026-03-24',
    time: '09:00 AM',
  },
  {
    title: 'PyCon US',
    image: '/images/event2.png',
    slug: 'pycon-us',
    location: 'Pittsburgh, PA, USA',
    date: '2026-04-17',
    time: '10:00 AM',
  },
  {
    title: 'Google I/O',
    image: '/images/event3.png',
    slug: 'google-io',
    location: 'Mountain View, CA, USA',
    date: '2026-05-13',
    time: '09:30 AM',
  },
  {
    title: 'WWDC (Apple Worldwide Developers Conference)',
    image: '/images/event4.png',
    slug: 'wwdc',
    location: 'Cupertino, CA, USA',
    date: '2026-06-08',
    time: '10:00 AM',
  },
  {
    title: 'DEF CON',
    image: '/images/event5.png',
    slug: 'def-con',
    location: 'Las Vegas, NV, USA',
    date: '2026-08-06',
    time: '08:00 AM',
  },
  {
    title: 'Hack the North',
    image: '/images/event6.png',
    slug: 'hack-the-north',
    location: 'Waterloo, ON, Canada',
    date: '2026-09-19',
    time: '11:00 AM',
  },
];
