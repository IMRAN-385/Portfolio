
export type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  imageClass: string;
  liveUrl: string;
  githubUrl: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  improvements: string[];
};

export const projects: Project[] = [
  {
    slug: "wanderlust",
    name: "Wanderlust — Travel Discovery Platform",
    shortDescription:
      "A modern travel discovery platform for exploring destinations, managing favorites, and planning memorable trips.",
    description:
      "Wanderlust is a full-stack travel discovery platform that helps users explore breathtaking destinations, discover travel experiences, search packages, and manage favorite trips. It focuses on a fast, responsive, and visually engaging user experience with secure authentication and protected dashboard features.",
    imageClass: "wanderlust-image",
    liveUrl: "https://wander-client-gilt.vercel.app/",
    githubUrl: "https://github.com/IMRAN-385",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "JWT",
      "Framer Motion",
      "Axios",
      "Zod",
    ],
    features: [
      "JWT authentication and authorization",
      "Secure login and registration",
      "Explore popular travel destinations",
      "Search, filter, sort, and pagination",
      "Save and manage favorite destinations",
      "Detailed destination information",
      "Protected add-destination feature",
      "Personal destination management dashboard",
      "Responsive design for mobile, tablet, and desktop",
    ],
    challenges: [
      "Managing protected routes and JWT authentication securely",
      "Creating smooth search, filtering, sorting, and pagination together",
      "Keeping the dashboard responsive while showing complex travel data",
      "Connecting the Next.js client with the Express and MongoDB backend",
    ],
    improvements: [
      "Add real-time booking and payment support",
      "Add travel reviews and ratings",
      "Integrate an interactive map for every destination",
      "Add personalized destination recommendations",
    ],
  },
  {
    slug: "pet-adoption",
    name: "Pet Adoption Platform",
    shortDescription:
      "A secure full-stack platform for discovering pets, submitting adoption requests, and managing pet listings.",
    description:
      "The Pet Adoption Platform helps users browse pets available for adoption, view details, submit adoption requests, and track their request status. Pet owners can add, update, and delete listings from a secure dashboard, then approve or reject adoption requests.",
    imageClass: "pet-adoption-image",
    liveUrl: "https://pet-adoption-client-phi-two.vercel.app/",
    githubUrl: "https://github.com/IMRAN-385/pet-adoption-client",
    technologies: [
      "React.js",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "JWT",
    ],
    features: [
      "Email/password and Google login",
      "Browse, search, filter, and sort pets",
      "Complete pet details before requesting adoption",
      "Add, update, and delete pet listings",
      "Approve or reject adoption requests",
      "Prevent owners from adopting their own pets",
      "JWT authentication with HTTPOnly cookies",
      "Responsive dashboard for all devices",
      "Custom 404 page and toast notifications",
    ],
    challenges: [
      "Managing adoption-request status between pet owners and users",
      "Preventing users from adopting their own pet listing",
      "Protecting private dashboard routes with authentication",
      "Building responsive filtering and search experiences",
    ],
    improvements: [
      "Add in-app chat between adopters and pet owners",
      "Add pet location map and distance filter",
      "Add pet medical history and vaccination records",
      "Send email notifications when request status changes",
    ],
  },
  {
    slug: "fable",
    name: "Fable — Ebook Sharing Platform",
    shortDescription:
      "A modern ebook platform connecting readers and writers through publishing, discovery, purchasing, and reading.",
    description:
      "Fable is a digital ebook-sharing platform where readers discover original ebooks and writers publish and sell their work. The application includes role-based dashboards for readers, writers, and admins, secure Google authentication, payment integration, bookmarks, analytics, and responsive UI.",
    imageClass: "fable-image",
    liveUrl: "https://fable-client-mu.vercel.app",
    githubUrl: "https://github.com/IMRAN-385",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "NextAuth",
      "MongoDB",
      "Stripe",
      "Framer Motion",
      "imgBB API",
    ],
    features: [
      "Email/password and Google OAuth authentication",
      "Reader, writer, and admin role-based access",
      "Browse, search, filter, sort, and paginate ebooks",
      "Stripe payment integration for ebook purchases",
      "Bookmark system for readers",
      "Writer dashboard to publish and manage ebooks",
      "Admin analytics dashboard with charts",
      "Cover image upload with imgBB API",
      "Loading animation, skeleton loaders, and custom 404 page",
    ],
    challenges: [
      "Managing separate permissions for reader, writer, and admin roles",
      "Integrating Stripe payment flow securely",
      "Building a complete ebook publishing and dashboard workflow",
      "Keeping data loading fast with skeleton loaders and pagination",
    ],
    improvements: [
      "Add online ebook reader with font-size and theme controls",
      "Add reviews, ratings, and reading progress",
      "Add author follow system and notifications",
      "Add recommendation engine based on reader interests",
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}