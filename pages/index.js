import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import ProjectCard from "../components/ProjectCard";
import { getAllProjects } from "../data/projects";
import styles from "../styles/Home.module.css";

export default function Home({ featuredProjects }) {
  return (
    <Layout>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Hi, I&apos;m</p>
          <h1 className={styles.name}>Alex Morgan</h1>
          <h2 className={styles.tagline}>Full-Stack Developer building fast, accessible web apps</h2>
          <p className={styles.intro}>
            I design and build end-to-end web products with React, Next.js, and Node.js &mdash;
            from database schema to pixel-perfect UI.
          </p>
          <div className={styles.ctaRow}>
            <Link href="/projects" className={styles.primaryButton}>
              View My Work
            </Link>
            <Link href="/contact" className={styles.secondaryButton}>
              Get In Touch
            </Link>
          </div>
        </div>
        <div className={styles.heroImageWrapper}>
          <Image
            src="/images/profile.svg"
            alt="Portrait illustration of Alex Morgan"
            width={320}
            height={320}
            priority
            className={styles.heroImage}
          />
        </div>
      </section>

      <section className={styles.featured}>
        <div className={styles.sectionHeading}>
          <h2>Featured Projects</h2>
          <Link href="/projects" className={styles.link}>
            See all projects &rarr;
          </Link>
        </div>
        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const featuredProjects = getAllProjects().slice(0, 2);

  return {
    props: { featuredProjects },
  };
}
