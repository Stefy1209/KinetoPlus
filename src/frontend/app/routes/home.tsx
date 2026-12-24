import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "KinetoPlus" },
    { name: "description", content: "Find the perfect physiotherapy clinic near you" },
  ];
}

export default function Home() {
  return <h1>Welcome to KinetoPlus!</h1>;
}
