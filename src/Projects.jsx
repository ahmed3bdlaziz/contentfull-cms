import { useFetchProjects } from "./fetchProjects";
const Projects = () => {
  const { projects, loading } = useFetchProjects();
  console.log(projects, loading);

  return (
    <section className="projects">
      <div className="projects-center">
        {loading && <div>Loading...</div>}
        {projects.length < 1 && <div>no projects found</div>}
        {projects.map((project) => {
          const { id, title, image, url } = project;
          return (
            <article key={id} className="project">
              <h5>{title}</h5>
              <a href={url}>
                <img src={image} alt="" className="img" />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
