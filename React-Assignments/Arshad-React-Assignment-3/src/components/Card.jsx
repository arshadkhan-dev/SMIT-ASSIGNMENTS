import boxing from "../assets/boxing.jpg";
import tea from "../assets/green-tea.jpg";
import polifting from "../assets/polifting.jpg";
import recipe from "../assets/recipe1.webp";

const Card = () => {
  return (
    <div className="card-container">
      <div className="card">
        <img src={boxing} alt="Boxing Image" className="card-image" />
        <h2 className="card-title">Boxing Training</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>

      <div className="card">
        <img src={polifting} alt="Polifting Image" className="card-image" />
        <h2 className="card-title">Polifting</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>

      <div className="card">
        <img src={tea} alt="Green Tea Image" className="card-image" />
        <h2 className="card-title">Green Tea</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>

      <div className="card">
        <img src={recipe} alt="Recipe Image" className="card-image" />
        <h2 className="card-title">Boxing Training</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>
    </div>
  );
};

export default Card;
