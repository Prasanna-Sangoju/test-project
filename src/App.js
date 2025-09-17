import logo from './logo.svg';
import './App.css';
import { NewStart } from "./Prasanna";
import AboutMem from './about/AboutMem';

const people = [
  { name: "Rajesh", city: "Mumbai" },
  { name: "Priya", city: "Kolkata" },
  { name: "Anil", city: "Delhi" },
  { name: "Meera", city: "Chennai" },
  { name: "Suresh", city: "Hyderabad" },
  { name: "Kiran", city: "Bangalore" },
  { name: "Ravi", city: "Ahmedabad" },
  { name: "Deepa", city: "Pune" },
  { name: "Mohit", city: "Jaipur" },
  { name: "Ananya", city: "Bhubaneswar" },
];

//jsx - javascript xml
function App() {
  return (
    <div>
      {/* Example heading */}
      <h1 style={{ backgroundColor: "green", textAlign: "center" }}>
        Learning React-JS is very Simple
      </h1>

      {/* About component */}
      <AboutMem />

      {/* Render members */}
      <div className="members-container">
        {people.map((person, index) => (
          <NewStart
            key={index}
            values={{ name: person.name, city: person.city }}
            className="memberCard"
          />
        ))}
      </div>
    </div>
  );
}

export default App;
