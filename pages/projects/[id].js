import Image from "next/image";
import Link from "next/link";
import Layout from "../../components/Layout";
import { getProjectById } from "../../data/projects";
import styles from "../../styles/ProjectDetail.module.css";

export default function ProjectDetail({ project }) {
  return (
    <Layout title={project.title} description={project.description}>
      <article className={styles.article}>
        <Link href="/projects" className={styles.back}>
          &larr; Back to projects
        </Link>
        <div className={styles.imageWrapper}>
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="100vw"
            className={styles.image}
            priority
          />
        </div>
        <h1>{project.title}</h1>
        <p className={styles.role}>{project.role}</p>
        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className={styles.longDescription}>{project.longDescription}</p>
        <div className={styles.links}>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.primaryButton}>
            Live Demo
          </a>
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className={styles.secondaryButton}>
            Source Code
          </a>
        </div>
      </article>
    </Layout>
  );
}

// Rendered per-request on the server so the page always reflects the
// latest project data (and returns a real 404 for unknown ids).
export async function getServerSideProps({ params }) {
  const project = getProjectById(params.id);

  if (!project) {
    return { notFound: true };
  }

  return { props: { project } };
}
