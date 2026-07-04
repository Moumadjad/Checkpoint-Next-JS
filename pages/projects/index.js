import Layout from "../../components/Layout";
import ProjectCard from "../../components/ProjectCard";
import { getAllProjects } from "../../data/projects";
import styles from "../../styles/Projects.module.css";

export default function Projects({ projects, renderedAt }) {
  return (
    <Layout title="Projects" description="A selection of projects built by Alex Morgan.">
      <section>
        <h1 className={styles.heading}>Projects</h1>
        <p className={styles.subheading}>
          A few things I&apos;ve built recently. Each card links to a detail page rendered on the
          server for that project.
        </p>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <p className={styles.timestamp}>Page rendered on the server at {renderedAt}</p>
      </section>
    </Layout>
  );
}

// getServerSideProps runs on every request, so this page is rendered
// fresh on the server each time it's visited (server-side rendering).
export async function getServerSideProps() {
  const projects = getAllProjects();

  return {
    props: {
      projects,
      renderedAt: new Date().toISOString(),
    },
  };
}
