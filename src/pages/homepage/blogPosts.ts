export type BlogPost = {
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    category: "Design Strategy",
    date: "Feb 4, 2025",
    title: "Why Clarity Beats Creativity in Web Design",
    excerpt: "Clear beats clever almost every time. Here's how to keep the idea and lose the confusion.",
    image: "/projects/LonelyKnight.png"
  },
  {
    category: "Social Media",
    date: "Feb 4, 2025",
    title: "Why Motion Design Makes Your Website Feel Alive",
    excerpt: "Motion helps your website feel modern and clear. Here's why it matters and how to use it without overdoing it.",
    image: "/projects/Aurora.png"
  },
  {
    category: "Branding",
    date: "Feb 4, 2025",
    title: "What to Look for in a Premium Website Template",
    excerpt: "Not all templates are the same. Here's how to spot the ones worth using for your site or brand.",
    image: "/projects/NextMatch.png"
  }
];
