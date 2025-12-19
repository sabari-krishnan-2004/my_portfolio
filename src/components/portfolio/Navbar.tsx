import { Home, FileText, Briefcase, Mail, Grid } from "lucide-react";
import { AnimeNavBar } from "@/components/ui/anime-navbar";

const navItems = [
  {
    name: "Home",
    url: "#home",
    icon: Home,
  },
  {
    name: "About",
    url: "#about",
    icon: FileText,
  },
  {
    name: "Experience",
    url: "#experience",
    icon: Briefcase,
  },
  {
    name: "Featured Works",
    url: "#projects",
    icon: Grid,
  },
  {
    name: "Contact",
    url: "#contact",
    icon: Mail,
  },
];

export const Navbar = () => {
  return <AnimeNavBar items={navItems} defaultActive="Home" />;
};
