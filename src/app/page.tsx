import { Button } from "@/components/shadcnui/button";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Nextjs Starter Frontend",
  description: "Production grade Next.js starter template",
};

const page = () => {
  return (
    <section className="grid h-[90dvh] place-items-center">
      <div className="space-y-2 text-center">
        <h1 className="text-5xl font-semibold">Nextjs Starter Frontend</h1>
        <h2 className="text-3xl">Production grade Next.js starter template</h2>
        <Button
          variant="outline"
          size="lg"
          className="mt-6 px-10 font-semibold tracking-wider">
          Get Started
        </Button>
      </div>
    </section>
  );
};

export default page;
