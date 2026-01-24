import RevahClinic from "./Projects/RevahClinic";
import styles from './Modules/Projects.module.css';
import React from "react";
import TrabalhoMultimidia from "./Projects/TrabalhoMultimidia";
import Column from "./Projects/3-column";
import ProductPreviewCard from "./Projects/ProductPreviewCard";
function Projects() {
    return (
        <section className={styles.section} id="projects">
            <div className={styles.container}>
                <h1>My Projects</h1>
                <div className={styles.projectsGrid}>
                    <RevahClinic/>
                    <TrabalhoMultimidia/>
                    <Column/>
                    <ProductPreviewCard/>
                </div>
            </div>
        </section>
    );
}
export default Projects;