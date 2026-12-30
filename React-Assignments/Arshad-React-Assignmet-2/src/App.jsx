import "./App.css";

function App() {
  let name = "Arshad Khan";
  let profession = "Frontend Developer";
  const experince = 2;
  const skills = ["HTML", "CSS", "JS", "React"];

  let developers = [
    { name: "Ali", profession: "UI/UX", experince: 4 },
    {
      name: "Kamran",
      profession: "Teacher",
      experince: 5,
    },
    {
      name: "Jalil",
      profession: "Full Stack Developer",
      experince: 6,
    },
  ];

  return (
    <>
      <div className="profile-card">
        <img
          src="./src/assets/photo.png.png"
          alt="Profile Image"
          className="profile-image"
        />
        <h1 className="profile-name">Arshad Khan</h1>
        <p className="profile-intro">
          I am a student. I am currently learning Modern Web Development in
          SMIT. I want to become a MERN Stack developer.
        </p>
        <h2>Skills: </h2>
        <ul className="profile-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JS</li>
          <li>React</li>
        </ul>
        <button className="contact-button">Contact Me</button>
      </div>
      <hr />
      {/* Task 2  */}
      <h3>Name: {name}</h3>
      <h3>Profession: {profession}</h3>
      <h3>Experience: {experince}</h3>
      <hr />

      {/* Task 3 */}
      <h3>My Skills:</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>

      {/* task 4  done above */}
      {/* task 5 done above */}
      {/* task 6 done above */}
      {/* task 7  */}

      {developers.map((developer) => (
        <div className="multiple-cards">
          <div className="card">
            <h3>Name: {developer.name}</h3>
            <p>Professtion: {developer.profession}</p>
            <p>Expericence: {developer.experince}</p>
          </div>
        </div>
      ))}
    </>
  );
}

export default App;
