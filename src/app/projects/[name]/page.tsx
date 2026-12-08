import { readFileSync, readdirSync } from "fs";
import { notFound } from "next/navigation";
import { join } from "path";
import { compileMDX } from "next-mdx-remote/rsc";
import LogoLink from "@/components/LogoLink";
import { ImageContainer } from "@/components/ImageContainer";
import { VideoContainer } from "@/components/VideoContainer";
import { ProjectBotNav } from "@/components/ProjectBotNav";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { Metadata } from "next";

type PageProps = {
  params: {
    name: string;
  };
};

type PageMeta = {
  title: string;
  description: string;
  backgroundColor: string;
  backgroundColorLight: string;
  myRole: string;
  team: string;
  myTools: string;
  topBannerImage: string;
  bottomBannerImage?: string;
  bottomBannerVideo?: string;
  bottomBannerPrototype?: string;
  bottomBannerContentSpecs?: string;

  prevProjectName: string;
  prevProjectLink: string;
  nextProjectName: string;
  nextProjectLink: string;
};

export default async function Page(props: PageProps) {
  try {
    const path = join(
      process.cwd(),
      "src",
      "projects",
      props.params.name,
    ).concat(".mdx");
    const file = readFileSync(path);
    const text = file.toString("utf8");

    const { content, frontmatter } = await compileMDX<PageMeta>({
      source: text,
      components: {
        // Section title
        h2: (props) => (
          <h2 className="text-[1.6875rem] font-semibold pb-6">
            {props.children}
            <span
              className="block h-1 w-12 rounded-full mt-2"
              style={{
                backgroundColor: frontmatter.backgroundColor,
              }}
            />
          </h2>
        ),
        // Bullet point indent
        ul: (props) => (
          <ul className="list-disc *:ml-12 font-body leading-8 font-normal text-base md:text-lg">
            {props.children}
          </ul>
        ),
        p: (props) => <p className="leading-8">{props.children}</p>,
        ImageContainer,
        VideoContainer,
      },
      options: {
        parseFrontmatter: true,
        blockJS: false,
      },
    });

    return (
      <div
        className="flex flex-col"
        style={
          {
            "--project-color": frontmatter.backgroundColor,
          } as React.CSSProperties
        }
      >
        {/* Header */}
        <div>
          <div
            className="header"
            style={{ backgroundColor: frontmatter.backgroundColor }}
          >
            <LogoLink />
          </div>

          {/* Project banner */}
          <div
            className="pt-4 md:pt-0 pb-20 px-4 sm:px-8 lg:px-[max(calc((100%-56rem)/2),_3rem)]"
            style={{ backgroundColor: frontmatter.backgroundColor }}
          >
            <div className="flex flex-col lg:flex-row justify-between items-center gap-2 lg:gap-12">
              <div className="flex flex-col gap-4 max-w-prose lg:max-w-80 text-center lg:text-left">
                <h1>{frontmatter.title as string}</h1>
                <p className="text-stone-550 text-base md:text-lg leading-6 md:leading-7">
                  {frontmatter.description as string}
                </p>
              </div>
              <ImageContainer
                className="w-full md:max-w-[32rem] bg-cover"
                images={[frontmatter.topBannerImage]}
              />
            </div>
          </div>
        </div>

        {/* Project stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-6 self-stretch -mt-20 lg:-mt-12 mb-12 bg-white pt-4 pb-5 px-6 shadow-md rounded-lg mx-4 sm:mx-8 lg:mx-[max(calc((100%-56rem)/2),_3rem)]">
          <div className="flex flex-col">
            <h4 className="projectStatsLabel">My Role</h4>
            <div className="projectStatsText">{frontmatter.myRole}</div>
          </div>

          <div className="flex flex-col">
            <h4 className="projectStatsLabel">Team</h4>
            <div className="projectStatsText">{frontmatter.team}</div>
          </div>

          <div className="flex flex-col">
            <h4 className="projectStatsLabel">My Tools</h4>
            <div className="projectStatsText">{frontmatter.myTools}</div>
          </div>
        </div>

        <div className="*:px-4 sm:*:px-8 lg:*:px-[max(calc((100%-56rem)/2),_3rem)] pb-10">
          {content}
        </div>

        {/* Bottom banner */}
        <div
          className={`flex justify-center px-4 sm:px-8 ${
            frontmatter.bottomBannerContentSpecs ?? ""
          }`}
          style={{ backgroundColor: frontmatter.backgroundColor }}
        >
          {frontmatter.bottomBannerImage && (
            <ImageContainer
              wrapperClassName="w-full max-w-4xl p-0"
              images={[frontmatter.bottomBannerImage]}
            />
          )}

          {frontmatter.bottomBannerVideo && (
            <video preload="metadata" controls className="max-w-4xl rounded-lg">
              <source src={frontmatter.bottomBannerVideo} type="video/mp4" />
            </video>
          )}

          <iframe
            src={frontmatter.bottomBannerPrototype}
            allowFullScreen
            width="500"
            height="800"
            style={
              !frontmatter.bottomBannerPrototype ? { display: "none" } : {}
            }
          ></iframe>
        </div>

        {/* Benchmark for scroll to top of page button */}
        <div id="targetDiv"></div>

        {/* Project bottom navigation bar */}
        <div>
          <ScrollToTopButton />
          <ProjectBotNav
            prevProjectName={frontmatter.prevProjectName}
            prevProjectLink={frontmatter.prevProjectLink}
            nextProjectName={frontmatter.nextProjectName}
            nextProjectLink={frontmatter.nextProjectLink}
          />
        </div>
      </div>
    );
  } catch {
    notFound();
  }
}

/** Convert all md files in src/projects into route segments */
export function generateStaticParams() {
  const path = join(process.cwd(), "src", "projects");
  return readdirSync(path)
    .map((project) => project.replace(".mdx", ""))
    .map((project) => ({
      name: project,
    }));
}

export async function generateMetadata(props: PageProps) {
  const path = join(process.cwd(), "src", "projects", props.params.name).concat(
    ".mdx",
  );
  const file = readFileSync(path);
  const text = file.toString("utf8");

  const { frontmatter } = await compileMDX<PageMeta>({
    source: text,
    options: {
      parseFrontmatter: true,
    },
  });

  return {
    title: `${frontmatter.title} • Naomi Jiang Portfolio`,
  } satisfies Metadata;
}
