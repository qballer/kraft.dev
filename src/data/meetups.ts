/** Past meetups: shown on /meetups and teased on the home page. */
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

const talks1 = [
  {
    time: '17:45',
    speaker: 'Ariel Kaspit',
    role: 'AIOps Engineer, HiBob',
    title: 'Who Runs The Factory?',
    photo: `${base}speakers/ariel.jpg`,
    url: 'https://www.linkedin.com/in/ariel-kaspit-79b908196/',
    site: 'LinkedIn',
  },
  {
    time: '18:20',
    speaker: 'Doron Tsur',
    role: 'System Architect, Partner at Codo',
    title: 'Turning Lights in the Dark: Harness Engineering, Verification & Missing Evidence Layer',
    photo: `${base}speakers/doron.jpg`,
    url: 'https://www.linkedin.com/in/doron-tsur',
    site: 'LinkedIn',
  },
  {
    time: '18:55',
    speaker: 'Benjamin Gruenbaum',
    role: 'Founding developer at Eon, Node.js core maintainer',
    title: 'Graph Engineering in Reverse',
    photo: `${base}speakers/benji.jpg`,
    url: 'https://github.com/benjamingr',
    site: 'GitHub',
  },
];

const photos1 = [
  ['1.jpg', 'Ariel Kaspit on stage with the "Who runs the factory?" title slide, in front of a full room'],
  ['2.jpg', 'Ariel Kaspit walking through the agent pipeline architecture'],
  ['3.jpg', 'Doron Tsur asking the room "Do you trust green checks?"'],
  ['4.jpg', 'Doron Tsur: "Checks stayed green. Confidence fell."'],
  ['5.jpg', 'Benjamin Gruenbaum opening his talk'],
  ['6.jpg', 'Benjamin Gruenbaum: "Everyone is building a company brain"'],
].map(([file, alt]) => ({ src: `${base}meetups/1/${file}`, alt }));


export const meetup1 = {
  number: 1,
  date: 'Wednesday 9 December 2026',
  venue: 'HiBob, Derech Menachem Begin 148, Tel Aviv',
  host: 'HiBob',
  luma: 'https://luma.com/mbvm63vq',
  talks: talks1,
  photos: photos1,
};
