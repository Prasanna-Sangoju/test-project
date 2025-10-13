import logo from './logo.svg';
import './App.css';
import { NewStart } from "./Prasanna";
import AboutMem from './about/AboutMem';
import Header from './header/header.js';
import MemberList from './components/Memberlist/Memberlist';
// import Section from './components/section/section'; // ✅ only if you actually made this component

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
  { name: "Aarav", city: "Surat" },
  { name: "Kavya", city: "Nagpur" },
  { name: "Nikhil", city: "Indore" },
  { name: "Ritika", city: "Vadodara" },
  { name: "Aditya", city: "Chandigarh" },
  { name: "Pooja", city: "Coimbatore" },
  { name: "Vikram", city: "Patna" },
  { name: "Simran", city: "Visakhapatnam" },
  { name: "Harsh", city: "Lucknow" },
  { name: "Tanvi", city: "Mysore" }
];

function App() {
  return (
    <div>
      <Header />

      <div className="center-screen">
        <section>About Us</section>
        <AboutMem />

        <section title="Members">
          {/* ✅ Pass people here */}
          <MemberList people={people} />
        </section>
      </div>
    </div>
  );
}

export default App;
