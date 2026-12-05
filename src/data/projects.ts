// Single source of truth for all project data.

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
}

export const projects: Project[] = [
  {
    title: 'Green Village Homestay',
    description: 'Discover Green Village Homestay and explore its accommodation and local experiences.',
    tags: ['Hospitality', 'Website'],
    image: 'https://tktueigbfdpshjztxtvl.supabase.co/storage/v1/object/sign/Sandalu%20Album/One%20village.%20Many.png?token=eyJraWQiOiI0MTQwNmI4NC03NTAyLTQ4YmItYTlkNy1jOTlhNzQxYjFiOTYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJTYW5kYWx1IEFsYnVtL09uZSB2aWxsYWdlLiBNYW55LnBuZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTY0NTEzOTYsImV4cCI6MTgyNzk4NzM5Nn0.NV7VO8lIWYM3H6FiOCijrmQMPeLDLVNZhND1FM_MPRM',
    link: 'https://greenvillagehomestay.com/',
  },
  {
    title: 'DGTL',
    description: 'Explore DGTL and its digital presence.',
    tags: ['Digital', 'Website'],
    image: 'https://tktueigbfdpshjztxtvl.supabase.co/storage/v1/object/sign/Sandalu%20Album/DGTL.jpeg?token=eyJraWQiOiI0MTQwNmI4NC03NTAyLTQ4YmItYTlkNy1jOTlhNzQxYjFiOTYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJTYW5kYWx1IEFsYnVtL0RHVEwuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTY0NTE0NTUsImV4cCI6MTgyNzk4NzQ1NX0.JCEO4bWPYZGDDe2sQGZg_wXEHc-7qpFzQH1L4IVx_Yw',
    link: 'https://dgtl.lk/',
  },
  {
    title: 'Anuradhapura Guide',
    description: 'A guide to exploring Anuradhapura and its attractions.',
    tags: ['Travel', 'Website'],
    image: 'https://tktueigbfdpshjztxtvl.supabase.co/storage/v1/object/sign/Sandalu%20Album/anuradapura%20guide.jpeg?token=eyJraWQiOiI0MTQwNmI4NC03NTAyLTQ4YmItYTlkNy1jOTlhNzQxYjFiOTYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJTYW5kYWx1IEFsYnVtL2FudXJhZGFwdXJhIGd1aWRlLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzk2NDUxNjE4LCJleHAiOjE4Mjc5ODc2MTh9.e0xUs8K06H-Tz8_JCiQepxhdZZDejcMCbZfdFiMS_eE',
    link: 'https://anuradhapuraguide.com/',
  },
  {
    title: 'Dhaham Ceylone Spice',
    description: 'A responsive full-stack platform featuring a dynamic product API, sophisticated Framer Motion animations, and custom dark/light mode for a premium export brand.',
    tags: ['React', 'TypeScript', 'Express'],
    image: 'https://tktueigbfdpshjztxtvl.supabase.co/storage/v1/object/sign/Sandalu%20Album/CylonSpice.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV80MTQwNmI4NC03NTAyLTQ4YmItYTlkNy1jOTlhNzQxYjFiOTYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJTYW5kYWx1IEFsYnVtL0N5bG9uU3BpY2UuanBlZyIsImlhdCI6MTc3NzYzMTI0MywiZXhwIjoyMDkyOTkxMjQzfQ.txks7F3LSD3PY--PibsAF-UZbVpUGOZZqpZBxfpGrSA',
    link: 'https://daham-ceylon-spice.vercel.app/#/',
  },
  {
    title: 'Spero Cementi',
    description: 'A luxury-grade interface with a viewport-adaptive animation system and persistent theme engine, designed for high-fidelity user experiences.',
    tags: ['React', 'Animations', 'UI/UX'],
    image: 'https://tktueigbfdpshjztxtvl.supabase.co/storage/v1/object/sign/Sandalu%20Album/projectsimg/Spero.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV80MTQwNmI4NC03NTAyLTQ4YmItYTlkNy1jOTlhNzQxYjFiOTYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJTYW5kYWx1IEFsYnVtL3Byb2plY3RzaW1nL1NwZXJvLmpwZWciLCJpYXQiOjE3Nzc2MzE3MTUsImV4cCI6MjA5Mjk5MTcxNX0.Utn3RE6nSHbINFj-D2et3mDX91HNMSt1_Evs9Tej9ds',
    link: 'https://spero-project-nine.vercel.app/#/',
  },
  {
    title: 'Grand Silver Ray',
    description: 'A dual-platform ecosystem featuring a Next.js client website and a PHP/MySQL administrative dashboard for managing real-time room availability and guest bookings.',
    tags: ['Next.js', 'PHP', 'MySQL'],
    image: 'https://tktueigbfdpshjztxtvl.supabase.co/storage/v1/object/sign/Sandalu%20Album/projectsimg/Silveray.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV80MTQwNmI4NC03NTAyLTQ4YmItYTlkNy1jOTlhNzQxYjFiOTYiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJTYW5kYWx1IEFsYnVtL3Byb2plY3RzaW1nL1NpbHZlcmF5LmpwZWciLCJpYXQiOjE3Nzc2MzIyNjksImV4cCI6MjA5Mjk5MjI2OX0.F-HPxn0bTfCAKj9kEj-dTSWpYavdrhvz2Qnyj7-nk20',
    link: 'https://silverray.lk/',
  },

];

// Subset shown on the home page
export const featuredProjects = projects.slice(0, 3);
