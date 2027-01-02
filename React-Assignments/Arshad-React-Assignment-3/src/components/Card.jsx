const Card = () => {
  return (
    <div className="card-container">
      <div className="card">
        <img
          src="./src/assets/boxing.jpg"
          alt="Boxing Image"
          className="card-image"
        />
        <h2 className="card-title">Boxing Training</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>

      <div className="card">
        <img
          src="./src/assets/polifting.jpg"
          alt="Boxing Image"
          className="card-image"
        />
        <h2 className="card-title">Polifting</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>

      <div className="card">
        <img
          src="./src/assets/green-tea.jpg"
          alt="Boxing Image"
          className="card-image"
        />
        <h2 className="card-title">Green Tea</h2>
        <p className="card-description">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid,
          sapiente.
        </p>
        <button className="card-button">Read More</button>
      </div>

      <div className="card">
        <img
          src="./src/assets/recipe1.webp"
          alt="Boxing Image"
          className="card-image"
        />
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
