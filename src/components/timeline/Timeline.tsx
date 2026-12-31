import Carousel from "./Carousel";
import { useLayoutEffect, useRef } from "react";
import portrait from "../../assets/timeline/me.png";
import gown from "../../assets/timeline/graduated2.webp";
import graduated from "../../assets/timeline/graduated1.jpg";
import wecode1 from "../../assets/timeline/wecode.webp";
import wecode2 from "../../assets/timeline/wecode2.webp";
import print from "../../assets/timeline/print.webp";
import baby2 from "../../assets/timeline/baby2.webp";
import cat from "../../assets/timeline/cat.jpg";
import ceramic from "../../assets/timeline/ceramic.jpg";
import hackharvard1 from "../../assets/timeline/hackHarvard1.webp";
import hackharvard2 from "../../assets/timeline/hackHarvard 2.webp";
import iclub from "../../assets/timeline/iclub.webp";
import impactFellowship1 from "../../assets/timeline/impactFellowship1.webp";
import impactFellowship2 from "../../assets/timeline/impactFellowship2.webp";
import impactFellowship3 from "../../assets/timeline/impactFellowship3.webp";
import impactFellowship4 from "../../assets/timeline/impactFellowship4.webp";
import intern1 from "../../assets/timeline/intern1.webp";
import intern2 from "../../assets/timeline/intern2.webp";
import intern3 from "../../assets/timeline/intern3.webp";
import intern4 from "../../assets/timeline/intern4.webp";
import intern5 from "../../assets/timeline/intern5.webp";
import styles from "./Timeline.module.css";


const milestones = [
  {
    date: "June 2025 – Present",
    title: "Software Engineer I @ MidAmerican Energy",
    description:
      "Building and maintaining software that supports field operations and the people who keep the lights on.",
    flower: "#b3ade8",
  },
  {
    date: "May 2025",
    title: "Graduated from Northwestern College",
    description:
      "Earned my degree in Computer Science and became the first in my family to graduate from college. ♡",
    photos: [
      { image: graduated, alt: "Me on graduation day" },
      { image: gown, alt: "My graduation gown and honor cords" },
    ],
    flower: "#edb8cb",
  },
  {
    date: "Dec 2026",
    title: "Attended WECode @ Harvard",
    description:
      "Spent a weekend surrounded by women in tech, listening to inspiring speakers and meeting people who share my love for technology.",
    photos: [
      {
        image: wecode1,
        alt: "Five attendees posing in front of the WECode backdrop",
      },
      {
        image: wecode2,
        alt: "A speaker presenting at the WECode conference",
      },
      {
        image: print,
        alt: "A 500 Internal Server Error letterpress print",
      },
    ],
    flower: "#99a7d5",
  },
  {
    date: "Dec 2025",
    title: "Impact Fellowship",
    description:
      "My first time in San Francisco! Exploring the intersection of technology and social impact, with a little sightseeing along the way.",
    photos: [
      { image: impactFellowship1, alt: "My time at the Impact Fellowship" },
      { image: impactFellowship2, alt: "A moment from the fellowship" },
      { image: impactFellowship3, alt: "Exploring San Francisco" },
      { image: impactFellowship4, alt: "Memories from my first trip to SF" },
    ],
    flower: "#edb8cb",
  },
  {
    date: "Dec 2025",
    title: "Software Engineering Intern @ Vermeer",
    description:
      "Took what I learned in the classroom into the workplace and got a taste of what it's like to build software as part of an engineering team.",
    photos: [
      { image: intern3, alt: "My internship at Vermeer" },
      { image: intern2, alt: "A day at Vermeer" },
      { image: intern1, alt: "My experience as a software engineering intern" },
      { image: intern4, alt: "A moment from my internship" },
      { image: intern5, alt: "Memories from my time at Vermeer" },
    ],
    flower: "#b3ade8",
  },
  {
    date: "Dec 2026",
    title: "Made my first ceramic mug :)",
    description:
      "A little break from writing code to make something with my hands.",
    photos: [
      { image: ceramic, alt: "My first handmade ceramic mug" },
    ],
    flower: "#edb8cb",
  },
  {
    date: "Dec 2026",
    title: "The last time I saw my favorite random cat :(",
    description:
      "Didn't know it would be the last time. I hope you're doing well, little buddy.",
    photos: [
      { image: cat, alt: "My favorite little neighborhood cat" },
    ],
    flower: "#99a7d5",
  },
  {
    date: "Dec 2025",
    title: "Participated in HackHarvard",
    description:
      "A weekend of brainstorming, building, debugging, and probably a little less sleep than recommended.",
    photos: [
      { image: hackharvard2, alt: "My experience at HackHarvard" },
      { image: hackharvard1, alt: "A moment from HackHarvard" },
    ],
    flower: "#edb8cb",
  },
  {
    date: "Dec 2026",
    title: "Volunteered with Develop for Good",
    description:
      "Put my technical skills to use for a good cause, working alongside other volunteers to build software for nonprofits.",
    flower: "#b3ade8",
  },
  {
    date: "Dec 2026",
    title: "Became President of the Intercultural Club",
    description:
      "Helped bring students from different backgrounds together to celebrate our cultures and create a little sense of home away from home.",
    photos: [
      { image: iclub, alt: "The Intercultural Club at Northwestern College" },
    ],
    flower: "#99a7d5",
  },
  {
    date: "Dec 2025",
    title: "Moved to the U.S. for college",
    description:
      "Packed my bags and moved halfway across the world to a small town in Iowa to study Computer Science.",
    flower: "#edb8cb",
  },
  {
    date: "Dec 2026",
    title: "Moved to Japan at 12",
    description:
      "A new country, a new language, and a whole lot of figuring things out along the way.",
    flower: "#b3ade8",
  },
  {
    date: "Jan 2003",
    title: "Born in Thailand",
    description:
      "Where it all began. Just a tiny human with absolutely no idea what a computer was.",
    photos: [
      { image: baby2, alt: "A childhood photo of me in Thailand" },
    ],
    flower: "#edb8cb",
  },
];

export default function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<SVGPolylineElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    const image = portraitRef.current;
    if (!list || !image) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const flowers = Array.from(list.querySelectorAll<SVGElement>(`.${styles.flower}`));
    let points: { x: number; y: number }[] = [];
    let start = 0;
    let end = 0;

    function update() {
      if (!image) return;
      if (reducedMotion.matches) {
        image.style.removeProperty("translate");
        return;
      }

      const progress = Math.max(0, Math.min(1, (window.scrollY - start) / (end - start)));
      const y = points[0].y + progress * (points[points.length - 1].y - points[0].y);
      let index = 1;
      while (index < points.length - 1 && points[index].y < y) index++;
      const from = points[index - 1];
      const to = points[index];
      const fraction = (y - from.y) / (to.y - from.y);
      const x = from.x + (to.x - from.x) * fraction;
      image.style.translate = `${x}px ${y}px`;
    }

    function measure() {
      if (!image?.parentElement) return;
      const origin = image.parentElement.getBoundingClientRect();
      points = flowers.map(flower => {
        const rect = flower.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - (origin.left + origin.width / 2),
          y: rect.top + rect.height / 2 - (origin.top + origin.height / 2),
        };
      });
      // Use the same flower centers for the line and portrait across unequal rows.
      lineRef.current?.setAttribute("points", points.map(({ x, y }) =>
        `${x + origin.width / 2},${y + origin.height / 2}`
      ).join(" "));
      const anchor = origin.top + origin.height / 2 + window.scrollY - window.innerHeight * 0.4;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      start = Math.max(0, anchor + points[0].y);
      end = Math.max(start + 1, Math.min(maxScroll, anchor + points[points.length - 1].y));
      update();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    Array.from(list.children).forEach(row => observer.observe(row));
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });
    reducedMotion.addEventListener("change", update);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <ol className={styles.timeline} ref={listRef}>
      {milestones.map(({ date, title, description, flower, photos }, index) => (
        <li key={title}>
          <div className={styles.trail} aria-hidden="true">
            {index === 0 && (
              <svg className={styles.line}>
                <polyline ref={lineRef} />
              </svg>
            )}
            <svg className={styles.flower} viewBox="-12 -12 24 24" fill={flower}>
              {[0, 72, 144, 216, 288].map(angle => (
                <circle key={angle} cy="-6.5" r="5" transform={`rotate(${angle})`} />
              ))}
              <circle r="3.6" fill="#fff2bb" />
            </svg>
            {index === 0 && (
              <div className={styles.portrait} ref={portraitRef}>
                <img src={portrait} alt="" />
              </div>
            )}
          </div>
          <div className={styles.entry}>
            <div className={styles.date}>{date}</div>
            <h2>{title}</h2>
            {description && <p>{description}</p>}
            {photos && (
              <Carousel items={photos} label={title} theme="light" className={styles.photos} />
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
