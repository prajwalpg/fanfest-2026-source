import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Features } from "@/components/sections/Features";
import { Benefits } from "@/components/sections/Benefits";
import { Eligibility } from "@/components/sections/Eligibility";
import { Timeline } from "@/components/sections/Timeline";
import { ApplicationForm } from "@/components/sections/ApplicationForm";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { ChatAssistant } from "@/components/sections/ChatAssistant";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Features />
        <Benefits />
        <Eligibility />
        <Timeline />
        <ApplicationForm />
        <FAQ />
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
