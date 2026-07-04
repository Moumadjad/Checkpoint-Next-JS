import Image from "next/image";
import Layout from "../components/Layout";
import { skillGroups } from "../data/skills";
import styles from "../styles/About.module.css";

export default function About() {
  return (
    <Layout title="About" description="Learn more about Alex Morgan's background and skills.">
      <section className={styles.intro}>
        <Image
          src="/images/profile.svg"
          alt="Portrait illustration of Alex Morgan"
          width={180}
          height={180}
          className={styles.avatar}
        />
        <div>
          <h1>About Me</h1>
          <p>
            I&apos;m a full-stack developer with a passion for building products that feel simple
            even when the systems behind them aren&apos;t. Over the past few years I&apos;ve worked
            across the stack &mdash; from designing REST APIs and database schemas to shipping
            polished, accessible React interfaces.
          </p>
          <p>
            When I&apos;m not coding, I&apos;m usually reading about distributed systems, tinkering
            with side projects, or exploring new frameworks like Next.js to see how they change the
            way we build for the web.
          </p>
        </div>
      </section>

      <section className={styles.skills}>
        <h2>Skills</h2>
        <div className={styles.skillGrid}>
          {skillGroups.map((group) => (
            <div key={group.category} className={styles.skillCard}>
              <h3>{group.category}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
