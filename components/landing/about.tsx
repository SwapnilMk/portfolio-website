import { aboutGreetings, aboutItems, siteConfig } from "@/config/site";
import dynamic from "next/dynamic";
import { AboutGreeting } from "./about-greeting";
import { AboutIllustration } from "./about-illustration";

const AboutMascots = dynamic(() =>
  import("./about-mascots").then((mod) => mod.AboutMascots),
);

export const About = () => {
  return (
    <section className="no-js-visible border-t border-dashed pt-14">
      <div className="relative mb-3">
        <AboutMascots />
        <h2 className="section-heading px-[21px] py-px font-serif text-[25px] leading-8 font-medium italic">
          <AboutGreeting
            fallback={siteConfig.about.title}
            greetings={aboutGreetings}
          />
        </h2>
      </div>
      <ul className="marker:text-muted-foreground/40 list-disc space-y-2 px-6 pb-2 pl-10">
        {aboutItems.map((item) => (
          <li
            key={item.id}
            className="text-muted-foreground pl-1 text-base leading-8"
          >
            <span className="text-foreground font-medium">{item.lead}</span>{" "}
            <AboutIllustration kind={item.illustration} /> {item.body}
          </li>
        ))}
      </ul>
    </section>
  );
};
