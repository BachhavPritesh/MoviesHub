const About = () => {
  return (
    <div className="about-page">
      <h1 className="page-title">About Movie Explorer</h1>
      <div className="about-content">
        <p>
          Movie Explorer is a modern React application built by Pritesh, showcasing 
          advanced frontend development skills including React Router, Hooks, 
          localStorage, and API integration.
        </p>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🎯 Search & Filter</h3>
            <p>Search movies and filter by type or year</p>
          </div>
          <div className="feature-card">
            <h3>⭐ Favorites</h3>
            <p>Add and manage favorite movies with localStorage</p>
          </div>
          <div className="feature-card">
            <h3>📱 Responsive</h3>
            <p>Fully responsive design for all devices</p>
          </div>
          <div className="feature-card">
            <h3>⚡ Modern UI</h3>
            <p>Clean, modern design with smooth animations</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
