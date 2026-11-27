import { StatItem, InstitutionItem, CommunityPersona, FaqItem } from "@/types";

export const STATS_DATA: StatItem[] = [
  {
    value: "36+",
    label: "Higher Institutions",
    sublabel: "OAU, UNILAG, UI, ABU & more",
  },
  {
    value: "420+",
    label: "Department Classes",
    sublabel: "Coordinated in one link",
  },
  {
    value: "100%",
    label: "Private to Device",
    sublabel: "CGPA never exposed to reps",
  },
  {
    value: "₦0",
    label: "Money Handled",
    sublabel: "Zero financial liability",
  },
];

export const INSTITUTIONS_DATA: InstitutionItem[] = [
  {
    title: "Universities & Faculties",
    description: "Eliminate administrative bottlenecks. Classes self-guide through registration without overloading school portal servers or creating queues at faculty doors.",
    image: "/assets/oau-landscape.jpg",
    alt: "Obafemi Awolowo University Senate Building and Great Ife campus landscape",
    actionText: "Partner with us",
    actionHref: "/waitlist",
  },
  {
    title: "Class Reps & part advisers",
    description: "One join link replaces 500 WhatsApp messages. part advisers and reps verify classmates by matric number, guide everyone behind 5 steps, and monitor counts without handling money.",
    image: "/assets/pexels-african-educator.jpg",
    alt: "Nigerian educator in blazer teaching at a university chalkboard",
    actionText: "Coordinate class",
    actionHref: "/waitlist",
  },
  {
    title: "Students & Freshers",
    description: "Never miss a deadline. A clear 5-step checklist customized for your level, with amber 7-day countdown warnings and a private on-device CGPA target calculator.",
    image: "/assets/pexels-ui-entrance.jpg",
    alt: "University of Ibadan main campus entrance gate on a sunny day",
    actionText: "Join your route",
    actionHref: "/waitlist",
  },
];

export const COMMUNITY_PERSONAS: CommunityPersona[] = [
  {
    title: "Students",
    tagline: "Join with one link and follow every step.",
    image: "/assets/ng-oau-students-walk.jpg",
    className: "wa",
  },
  {
    title: "Class reps",
    tagline: "See how many have finished, never who.",
    image: "/assets/pexels-african-educator.jpg",
    className: "wb",
  },
  {
    title: "Department contacts",
    tagline: "Help classes stay on track.",
    image: "/assets/community-department-contacts.jpg",
    className: "wc",
  },
  {
    title: "Class groups",
    tagline: "One link, shared once in the group chat.",
    image: "/assets/ng-ui-students.jpg",
    className: "wd",
  },
  {
    title: "Freshers",
    tagline: "Your first registration week, made clear.",
    image: "/assets/ng-lecture-hall.jpg",
    className: "we",
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    question: "How do I join my class?",
    answer: "Open the link your class rep shared in the class group. Install Zora, enter the code, then add your name and matric number. Your rep approves you, and you pick a PIN.",
    defaultOpen: true,
  },
  {
    question: "How do I sign in?",
    answer: "With your matric number and a 4 to 6 digit PIN, on any phone.",
  },
  {
    question: "Can my rep see my grades?",
    answer: "No. The CGPA checker is private to your phone. Not even your rep can see it.",
  },
  {
    question: "Which phones does it run on?",
    answer: "Android and iPhone.",
  },
  {
    question: "Does Zora handle money?",
    answer: "No. Dues tracking tracks steps. The paying happens elsewhere.",
  },
  {
    question: "Is Zora run by a university?",
    answer: "No. Zora is not run by any university.",
  },
];
