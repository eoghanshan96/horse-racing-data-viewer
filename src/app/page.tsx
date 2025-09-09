"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { LogoIcon } from "@/components/icons";
import { WaitlistDialog } from "@/components/waitlist-dialog";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // Ensure the year is only set on the client to avoid hydration mismatch.
    setYear(new Date().getFullYear());
  }, []);

  return (
    <>
      <div className="relative flex flex-col items-center justify-center min-h-screen w-full px-4 text-center text-white bg-background overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-grid"></div>
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

        <main className="relative z-10 flex flex-col items-center">
          <div className="flex items-center gap-4">
            <LogoIcon className="w-12 h-12 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white font-headline">
              StableM8
            </h1>
          </div>

          <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-300">
            The ultimate toolkit for horse racing enthusiasts. Access live data, advanced analytics, and insights like never before.
          </p>

          <Button
            onClick={() => setIsModalOpen(true)}
            size="lg"
            className="mt-10 px-8 h-auto text-lg font-bold bg-primary text-primary-foreground rounded-lg shadow-lg hover:bg-primary/90 transform hover:scale-105 focus:ring-4 focus:ring-primary/50 transition-all duration-300"
          >
            Get Early Access
          </Button>
        </main>

        <footer className="absolute bottom-6 z-10 text-gray-500 text-sm">
          © {year} StableM8. All rights reserved.
        </footer>
      </div>

      <WaitlistDialog open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
}
