import Button from "../components/Button";
import Card from "../components/Card";

function HomePage() {
  return (
    <div>
      <h1 className="title">My First React App</h1>

      <div className="intro">
      <img
      src="/profile.jpg"
      alt="Andrea"
      className="profile"
      />
      <p className="subtitle">Hello, I'm Andrea!👋</p>
</div>
      <Button text="About Me" />
      <div className="about">

      <h2 className="section-title">About Me</h2>
      <p>I'm a BSIT Student currently learning React and Typescript.</p> 
      <p>I enjoy creating websites and learning new technologies.</p></div>

    <h2 className="skills-title">Skills</h2>
    <Button text="My Skills" />

    <div className="skills-container">

    <Card 
    title="HTML"
    description="50%"
    cardClass="html-card"
     />

      <Card 
      title="CSS"
      description="40%"
      cardClass="css-card"
       />

      <Card
      title="JavaScript"
      description="30%"
      cardClass="javascript-card"
       />
    
    </div>

    <h2 className="hobbies-title">Hobbies</h2>
    <div className="hobbies-container">

      <Card 
      title="Reading"
      description="Books and Novels"
      cardClass="reading-card"
      />

      <Card
      title="Editing"
      description="Photos and Videos"
      cardClass="editing-card"
      />

    <Card 
    title="Photography"
    description="Taking Pictures"
    cardClass="photography-card"
    />
</div>

    <footer>
    <p>2026, Andrea</p>
    <p>Thank you for visiting my first React app!</p>
    </footer>
    </div>
  );
}

export default HomePage;