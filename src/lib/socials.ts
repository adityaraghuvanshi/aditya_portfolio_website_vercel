import { Github, Linkedin, Twitter, type LucideIcon } from "lucide-react";

/** One list of social profiles, shared by the nav rail, the phone menu and the Let's Connect boxes. */
export const SOCIALS: readonly { label: string; name: string; handle: string; href: string; icon: LucideIcon }[] = [
  { label: "GitHub", name: "GitHub", handle: "adityaraghuvanshi", href: "https://github.com/adityaraghuvanshi", icon: Github },
  { label: "LinkedIn", name: "LinkedIn", handle: "raghuvanshiaditya", href: "https://www.linkedin.com/in/raghuvanshiaditya/", icon: Linkedin },
  { label: "X", name: "X (Twitter)", handle: "@adityaraghuv", href: "https://x.com/adityaraghuv", icon: Twitter },
];
