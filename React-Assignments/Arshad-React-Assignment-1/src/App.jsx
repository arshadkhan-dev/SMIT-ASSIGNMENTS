import "./App.css";

function App() {
  return (
    <>
      <div className="profile-contianer">
        <img
          src="./src/assets/photo.png.png"
          alt="Profile Image"
          className="profile-image"
        />
        <h2 className="name">Arshad Khan</h2>
        <p className="intro">
          I am student at FATA University. I am from Computer Science
          departement fifth semester. On weekends, i go SMIT learning modern web
          development there. I want to become full stack AI engeneer.
        </p>
        <h3 className="skills">My Skills:</h3>
        <ul className="skill-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JS</li>
          <li>React</li>
          <li>Tailwind CSS</li>
        </ul>

        <hr />
        <footer className="footer">
          <p>MERN Stack Developer &copy; Arshad Khan</p>
        </footer>
      </div>
    </>
  );
}

export default App;
