import type { Block } from "@/lib/types";

export function OutputBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <p className={`whitespace-pre-wrap ${block.className ?? "text-zinc-200"}`}>
          {block.content}
        </p>
      );
    case "header":
      return <h2 className="font-bold text-emerald-400">{block.content}</h2>;
    case "spacer":
      return <div aria-hidden className="h-3" />;
    case "keyvalue":
      return (
        <div className="space-y-1">
          {block.items.map(([label, value]) => (
            <p key={label}>
              <span className="text-sky-300">{label}: </span>
              <span className="text-zinc-300">{value}</span>
            </p>
          ))}
        </div>
      );
    case "list":
      return (
        <ul className="space-y-1">
          {block.items.map((item) => (
            <li key={item} className="text-zinc-300">
              <span aria-hidden className="mr-2 text-emerald-400">
                •
              </span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "projects":
      return (
        <div className="space-y-4">
          {block.items.map((project) => (
            <div key={project.name}>
              <p className="font-bold text-sky-300">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-4 hover:text-sky-200"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </p>
              <p className="text-zinc-500">{project.tech.join(" · ")}</p>
              <p className="text-zinc-300">{project.description}</p>
              {project.href && (
                <p className="text-zinc-600">{project.href}</p>
              )}
            </div>
          ))}
        </div>
      );
    case "experience":
      return (
        <div className="space-y-4">
          {block.items.map((job) => (
            <div key={`${job.company}-${job.period}`}>
              <p>
                <span className="font-bold text-sky-300">{job.role}</span>{" "}
                <span className="text-zinc-500">@</span>{" "}
                <span className="text-zinc-100">{job.company}</span>
              </p>
              <p className="text-zinc-500">{job.period}</p>
              <ul className="mt-1 space-y-1 pl-4">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="text-zinc-300">
                    <span aria-hidden className="mr-2 text-emerald-400">
                      •
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case "education":
      return (
        <div className="space-y-4">
          {block.items.map((item) => (
            <div key={`${item.school}-${item.period}`}>
              <p className="font-bold text-sky-300">{item.degree}</p>
              <p className="text-zinc-100">{item.school}</p>
              <p className="text-zinc-500">{item.period}</p>
              {item.note && <p className="text-zinc-300">{item.note}</p>}
            </div>
          ))}
        </div>
      );
    case "blog":
      return (
        <div className="space-y-4">
          {block.items.map((post) => (
            <div key={post.href}>
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-sky-300 underline decoration-dotted underline-offset-4 hover:text-sky-200"
              >
                {post.title}
              </a>
              <p className="text-zinc-500">
                {post.date} · {post.readTime}
              </p>
            </div>
          ))}
        </div>
      );
    case "links":
      return (
        <ul className="space-y-1">
          {block.items.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline decoration-dotted underline-offset-4 hover:text-emerald-300"
              >
                {link.label}
              </a>
              <span className="ml-2 text-zinc-600">{link.href}</span>
            </li>
          ))}
        </ul>
      );
  }
}
