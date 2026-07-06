import SectionHeading from "@/components/SectionHeading";

const groups = [
  {
    label: "Frontend",
    tags: ["ReactJS", "Tailwind CSS", "Blazor WebAssembly", "Blazor Server", "Ant Design Blazor", "MudBlazor", "TypeScript"],
    delay: "rd1",
  },
  {
    label: "Backend",
    tags: [".NET 8", "ASP.NET Core", "Java Core", "Spring Boot", "Quarkus", "Entity Framework Core", "Hibernate", "Dapper", "SignalR"],
    delay: "rd2",
  },
  {
    label: "Database & Infrastructure",
    tags: ["MS SQL Server", "PostgreSQL", "Docker", "Nginx", "Git", "Golang", "Tauri"],
    delay: "rd3",
  },
];

export default function SectionStack() {
  return (
    <section id="stack" className="relative overflow-hidden px-5 pt-10 pb-16 md:px-18 md:pt-16 md:pb-20">
      <div className="relative z-10">
        <SectionHeading line1="TECH" line2="STACK" />
        <div className="flex flex-col gap-9">
          {groups.map(({ label, tags, delay }) => (
            <div key={label} className={`reveal ${delay}`}>
              <p className="mb-3 text-[9.5px] font-bold uppercase tracking-[0.22em]">
                {label}
              </p>
              <div className="flex flex-wrap gap-1.75">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-code rounded-(--r) bg-(--card) px-3.25 py-1.5 text-[11.5px] font-bold text-(--muted) transition-colors duration-200 hover:border-(--primary)/30 hover:bg-(--raised) hover:text-(--text)"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
