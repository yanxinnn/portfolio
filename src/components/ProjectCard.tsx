import Link from "next/link";

type ProjectCardProps = {
  title: string;
  pageLink: string;
  image: string;
  backgroundColor: string;
  tags: string[];
  description: string;
};

export function ProjectCard(props: ProjectCardProps) {
  return (
    <Link
      href={"projects/" + props.pageLink}
      className="group hover:bg-neutral-100 rounded-xl p-3 sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Project image */}
        <div
          className={`${props.backgroundColor} flex items-center justify-center overflow-hidden rounded-xl h-[15rem] sm:h-[16rem] md:h-[22.5rem] p-4 sm:p-8 md:p-10`}
        >
          <img
            src={props.image}
            alt={props.title}
            className="max-w-full max-h-full object-contain group-hover:scale-[1.08] transition ease-in-out"
          />
        </div>

        {/* Text content (Title, tags, description) */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <h2 className="font-medium">{props.title}</h2>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              {props.tags.map((tag) => (
                <div className="bg-neutral-150 group-hover:bg-neutral-200 rounded-full">
                  <h4 className="px-3">{tag}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <p>{props.description}</p>
        </div>
      </div>
    </Link>
  );
}
