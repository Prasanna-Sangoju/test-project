import {AboutMe} from "./react2.js";
console.log("Iam Script file");

//const changeButton = document.getElementById("changebtn");
//console.log(changeButton);
//function greetMe() {
   // console.log("Hello Good Morning");
//}

const rootElement = document.getElementById("root");
rootElement.innerHTML = AboutMe("Random Value");

//greetMe();

const numb1 = 100;
changeButton.addEventListener('click',function(){
    //const titleElement = document.getElementById("title");
    //console.log(titleElement);
    //titleElement.textContent = "lakshmi prasanna";
    const divElement = document.getElementById("root");
    divElement.innerHTML = "<p>Checking</p>";
    
});

//npx create-react-app appname