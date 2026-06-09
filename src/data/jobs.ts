export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  description: string;
  requirements: string[];
};

export const jobs: Job[] = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore",
    salary: "₹18-24 LPA",
    type: "Full-time",
    description:
      "Build and maintain user interfaces for Google's core products. Work closely with designers and backend engineers to ship high-quality features at scale.",
    requirements: [
      "3+ years of experience with React",
      "Strong understanding of TypeScript",
      "Experience with performance optimization",
      "Familiarity with testing frameworks",
    ],
  },
  {
    id: "2",
    title: "React Engineer",
    company: "Razorpay",
    location: "Remote",
    salary: "₹15-20 LPA",
    type: "Remote",
    description:
      "Join Razorpay's frontend platform team to build scalable payment interfaces used by millions of businesses across India.",
    requirements: [
      "2+ years of React experience",
      "Understanding of REST APIs and async patterns",
      "Experience with state management (Redux or Context)",
      "Good eye for UI/UX details",
    ],
  },
  {
    id: "3",
    title: "UI Engineer",
    company: "Swiggy",
    location: "Mumbai",
    salary: "₹12-18 LPA",
    type: "Full-time",
    description:
      "Own the frontend of Swiggy's consumer app. Build fast, accessible, and delightful experiences for users ordering food across India.",
    requirements: [
      "Proficiency in React and CSS",
      "Experience with mobile-first design",
      "Knowledge of web performance metrics",
      "Ability to work in a fast-paced environment",
    ],
  },
  {
    id: "4",
    title: "Frontend Lead",
    company: "Atlassian",
    location: "Pune",
    salary: "₹25-35 LPA",
    type: "Full-time",
    description:
      "Lead a team of frontend engineers building Jira's next-generation project management interface. Drive technical decisions and mentor junior engineers.",
    requirements: [
      "5+ years of frontend engineering experience",
      "Proven experience leading engineering teams",
      "Deep knowledge of React and modern tooling",
      "Strong communication and collaboration skills",
    ],
  },
];
