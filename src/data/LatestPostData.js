import future from "../assets\\image\\The Future of Web Development.svg";
import mastering from "../assets\\image\\Mastering Productivity.svg";
import design from "../assets\\image\\Design Principles That Matter.png";

export const latestPosts = [
  {
    id: 1,
    category: "Technology",
    date: "Nov 20, 2025",
    title: "The Future of Web Development",
    description:
      "Exploring the latest trends and technologies shaping the future of web development in 2024.",
    image: future,
    linkText: "Read more ->",
    url: "/posts/future-of-web-development",
  },
  {
    id: 2,
    category: "Productivity",
    date: "Nov 18, 2025",
    title: "Mastering Productivity",
    description:
      "Proven strategies and tools to boost your productivity and achieve your goals faster.",
    image: mastering,
    linkText: "Read more ->",
    url: "/posts/mastering-productivity",
  },
  {
    id: 3,
    category: "Design",
    date: "Nov 15, 2025",
    title: "Design Principles That Matter",
    description:
      "Essential design principles every creator should know to build stunning user experiences.",
    image: design,
    linkText: "Read more ->",
    url: "/posts/design-principles-that-matter",
  },
];

export default latestPosts;
