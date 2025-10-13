import NewStart from '../../Prasanna';
import "./Memberlist.css";
import StyledButton from "../styledbutton/styledbutton";
import {useState} from "react";
import Confetti from 'react-confetti'


function MemberList({ people }) {
  const[LuckyPerson, setLuckyPerson] = useState("");
  const [showCelebration, setShowCelebration] = useState(false)
  const [isLoading, setLoading] = useState(false);
  function pickPerson(){
    setLoading(true)
    const randomNumber = Math.floor(Math.random() * people.length);
    //console.log(people[randomNumber].name);
    const person = people[randomNumber];
    const LuckyMessage =  `${person.name} from ${person.city}`;
    setTimeout(function () {
    setLuckyPerson(LuckyMessage);
    setLoading(false);
    setShowCelebration(true);
    }, 5000);

  } 
  return (
    <>
    {showCelebration && <Confetti />}
    <div className="members-container">
      {people.map((person, index) => (
        <NewStart
          key={index}
          values={{ name: person.name, city: person.city }}
          className="memberCard"
        />
      ))}
    </div>
    <div className="flex-center">
      {isLoading && <h3>Loading...</h3>}
      <h2>{LuckyPerson}</h2>
    <StyledButton text="Lucky Draw" onClick={pickPerson} />
    </div>
    </>
  );
}

export default MemberList;
