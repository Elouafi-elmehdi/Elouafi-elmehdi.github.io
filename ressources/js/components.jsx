const { useState, useEffect } = React;

// --- Component 1: ProjectCard ---
const ProjectCard = ({ title, description, imageIcon, tech, link }) => {
    return (
        <div className="project-card glass-card">
            <div className="project-image">
                <i className={imageIcon}></i>
            </div>
            <h3 className="project-title">{title}</h3>
            <p className="project-desc">{description}</p>
            <div className="project-tech">
                {tech.map((t, index) => (
                    <span key={index} className="tech-tag">{t}</span>
                ))}
            </div>
            <a href={link} className="project-link" target="_blank" rel="noopener noreferrer">
                Voir le projet <i className="fas fa-arrow-right"></i>
            </a>
        </div>
    );
};

// --- Component 2: ProjectsSection ---
const ProjectsSection = () => {
    const projectsData = [
        {
            id: 1,
            title: "MonCampusDocs",
            description: "Un site web complet dédié au partage de documents académiques et de ressources pour les étudiants du campus. Interface intuitive et responsive.",
            imageIcon: "fas fa-graduation-cap",
            tech: ["HTML/CSS", "JavaScript", "Web Design"],
            link: "https://github.com/northernblade1/moncampusdocs"
        },
        {
            id: 2,
            title: "Jeu Vidéo 'Train Vie'",
            description: "Un jeu de simulation et de gestion développé en C++, intégrant des mécaniques orientées objet, la gestion de ressources et des interactions en temps réel.",
            imageIcon: "fas fa-train",
            tech: ["C++", "Programmation Orientée Objet", "Algorithmique"],
            link: "#"
        }
    ];

    return (
        <section className="section projects" id="projects">
            <div className="container">
                <h2 className="section-title">Expériences & Projets</h2>
                <div className="projects-grid">
                    {projectsData.map(project => (
                        <ProjectCard 
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            imageIcon={project.imageIcon}
                            tech={project.tech}
                            link={project.link}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- Component 3: ContactSection ---
const ContactSection = () => {
    return (
        <section className="section contact" id="contact">
            <div className="container">
                <h2 className="section-title">Contact</h2>
                <div className="contact-container">
                    <div className="contact-info">
                        <h3>Discutons de votre prochain projet !</h3>
                        <p>Je suis actuellement à la recherche de nouvelles opportunités (stage ou alternance). N'hésitez pas à me contacter via ce formulaire ou directement sur mes réseaux sociaux.</p>
                        
                        <div className="contact-details">
                            <div className="contact-detail-item">
                                <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                                <div className="contact-detail-content">
                                    <span>Email</span>
                                    <a href="mailto:contact@example.com">elmehdi.elouafi@example.com</a>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <div className="contact-icon"><i className="fas fa-phone-alt"></i></div>
                                <div className="contact-detail-content">
                                    <span>Téléphone</span>
                                    <a href="tel:+212600000000">+212 6 00 00 00 00</a>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                                <div className="contact-detail-content">
                                    <span>Localisation</span>
                                    <a>Casablanca, Maroc</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="contact-form-wrapper">
                        {/* Note: Validation is handled globally by jQuery in app.js */}
                        <form id="contact-form" noValidate>
                            <div className="form-group">
                                <input type="text" id="name" className="form-control" placeholder="Votre nom complet" />
                            </div>
                            <div className="form-group">
                                <input type="email" id="email" className="form-control" placeholder="Votre adresse email" />
                            </div>
                            <div className="form-group">
                                <textarea id="message" className="form-control" placeholder="Votre message..."></textarea>
                            </div>
                            <button type="submit" className="btn-submit">
                                Envoyer le message <i className="fas fa-paper-plane" style={{marginLeft: '8px'}}></i>
                            </button>
                            <div id="form-feedback" className="form-message"></div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- Component 4: App (Root) ---
const App = () => {
    return (
        <React.Fragment>
            <ProjectsSection />
            <ContactSection />
        </React.Fragment>
    );
};

// Render the App to the DOM
const rootElement = document.getElementById('react-root');
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
