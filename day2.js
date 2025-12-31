//Task 1
const person = {
    name: "Laxmi",
    greet: function() {
        console.log(`Hello My name is ${this.name}`);
    }
};
person.greet();

//Task 2
const greetFunction = person.greet;
greetFunction();

//Task 3
const boundGreet = person.greet.bind(person);
boundGreet();

//Task 4
const person1 = {
    name: "Ram"
};
const person2 = {
    name: "Hari"
};
function introduce() {
    console.log(`I am ${this.name}`);
}
const ramIntroduce = introduce.bind(person1);
const hariIntroduce = introduce.bind(person2);
ramIntroduce();
hariIntroduce();

//Task 5
const buttonHandler = {
  message: "Button clicked!",
  handleClick: function() {
    console.log(this.message);
    console.log(this); 
  }
};

document.getElementById('myButton').addEventListener('click', buttonHandler.handleClick);
document.getElementById('myButton').addEventListener('click', buttonHandler.handleClick.bind(buttonHandler));

//Task 6