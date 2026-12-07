export default function About() {
  return (
    <main className="page content-page">
      <p className="eyebrow">ABOUT THE PROJECT</p>
      <h1>About SkyCast</h1>
      <p className="subheading">SkyCast is a simple weather application that helps users check current weather conditions in selected cities.</p>
      <section className="info-card">
        <h2>Tools and technologies</h2>
        <ul>
          <li><strong>React:</strong> builds the user interface with reusable components.</li>
          <li><strong>Vite:</strong> runs the development server and creates the production build.</li>
          <li><strong>React Router:</strong> moves between pages without a full browser refresh.</li>
          <li><strong>Open-Meteo API:</strong> provides current weather information without requiring an API key.</li>
          <li><strong>Local Storage:</strong> remembers the selected temperature unit in the browser.</li>
          <li><strong>CSS:</strong> makes the application responsive on different screen sizes.</li>
        </ul>
      </section>
      <section className="info-card">
        <h2>Main features</h2>
        <p>Users can select a city, view its current temperature and weather conditions, and switch between Celsius and Fahrenheit. The selected temperature unit is saved in the browser.</p>
      </section>
    </main>
  );
}