import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { GameIcon } from "@/components/icons/GameIcon";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <div className="bg-[#fff1ea] flex flex-col items-center">
      {/* Header (already px-4 sm:px-8 md:px-12 in globals.css) */}
      <Header />

      {/* Intro */}
      <div className="flex flex-col md:flex-row pt-10 md:pt-24 gap-6 lg:gap-12 max-w-[48rem] mx-4 sm:mx-20">
        <div className="flex flex-col gap-6 pb-4 md:pb-40">
          <h1 className="text-earthy-500">Hey, I'm Naomi!</h1>

          <p className="text-stone-550 text-base md:text-lg leading-7 md:leading-8">
            A <span className="text-accent">Product Designer</span> bridging
            design and development,
            <br className="hidden sm:block" /> making complex products feel{" "}
            <span className="textGradient">simple</span>,{" "}
            <span className="textGradient">delightful</span>, and{" "}
            <span className="textGradient">human</span>.
          </p>
        </div>

        <img
          src="/images/yanxin.gif"
          alt="A pixelated Naomi GIF"
          className="transform scale-x-[-1] object-none self-end bg-auto"
        />
      </div>

      {/* Projects */}
      <div className="bg-white self-stretch pt-16 pb-24 px-4 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 max-w-[62rem] m-auto gap-x-5 gap-y-12">
          <ProjectCard
            title="Internal Tools Design System"
            pageLink="internal-tools-design-system"
            image="images/internalTools/internalTools.png"
            backgroundColor="bg-[#CFE5CE]"
            tags={["Design System", "Design Engineering"]}
            description="Code-ready component repo letting AI-assisted engineering teams build on-brand internal apps in under 30 minutes."
          />

          <ProjectCard
            title="Wysh Life Insurance Flow"
            pageLink="wysh-life-insurance-flow"
            image="/images/wyshLifeInsuranceFlow/wyshLifeInsuranceFlow.png"
            backgroundColor="bg-[#F9DCD2]"
            tags={["Product Design", "User Research"]}
            description="Research-driven redesign of the quote-to-purchase application that cut form errors by 67%."
          />

          <ProjectCard
            title="Lifecycle Recovery Journeys"
            pageLink="lifecycle-recovery-journeys"
            image="images/lifecycleRecoveryJourneys/lifecycleRecoveryJourneys.png"
            backgroundColor="bg-[#F6F0BD]"
            tags={["Lifecycle Design", "Email Design System"]}
            description="Automated Braze email and SMS flows across the life insurance funnel that drove up to 48% conversion, built on a modular system."
          />

          <ProjectCard
            title="Pypeline"
            pageLink="pypeline"
            image="images/pypeline/pypeline.png"
            backgroundColor="bg-[#D5DDF9]"
            tags={["Product Design", "Design Engineering"]}
            description="Drag-and-drop data workflow builder for fintech teams that cut client setup time by up to 60%."
          />
        </div>
      </div>

      {/* Link to interactive portfolio */}
      <div className="flex flex-col sm:flex-row pt-12 md:pt-20 gap-0 sm:gap-16 lg:gap-40 mx-4 sm:mx-12">
        <img
          src="/images/bunny.gif"
          alt="A pixelated bunny GIF"
          className="transform object-none self-center sm:self-end bg-auto order-last sm:order-first"
        />

        <div className="flex flex-col gap-5 items-center pb-20">
          <h2 className="text-earthy-500 text-center">
            Got a bit more time to sp-hare?
          </h2>
          <Link href="game/home.html">
            <button className="flex flex-col items-center md:flex-row gap-2 md:gap-4 bg-lightAccent-100 hover:bg-lightAccent-200">
              <GameIcon />
              Check out my interactive portfolio!
            </button>
          </Link>
        </div>
      </div>

      <div className="bg-earthy-500 self-stretch text-white flex justify-center py-3 px-4">
        <div className="font-body font-normal text-sm">
          Coded with ❤ + good vibes
        </div>
      </div>
    </div>
  );
}
