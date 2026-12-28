import Hero from "./components/Hero";
import BusinessFooter from "./components/BusinessFooter";

export default function Home() {
  return <Hero businessFooter={<BusinessFooter />} />;
}