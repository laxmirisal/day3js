//Task 1
let colors=["red","pink","purple","yellow","green"];
console.log(colors);

//Task 2
let book={
    title:"Book",
    author:"Author",
    pages:100,
    publishedYear:2000,
};

//Task 3
let updatedBook={
    ...book,
    isTrue:true
};
console.log(updatedBook);

//Task 4
const Student=[{name:"Laxmi",grade:"Third sem"},{name:"Ram",grade:12},{name:"Sita",grade:11}];
console.log(Student);

//Task 5
const Company={
    name:"Abc",
    location:"Kathmandu",
    employees:[
        {
            id:1,
            name:"Laxmi",
        },
        {
            id:2,
            name:"Hari",
        }
    ]
};
console.log(Company);

//Task 6
let arrNumbers=[10,20,30];
let incrementedArr=arrNumbers.map(num=>num+5);
console.log(incrementedArr);

//Task 7
const Car={
    company:"Toyota"
};
const newCar={
    ...Car,
    color:"Black"
};
console.log(newCar);

//Task 8
const shoppingList=["milk","butter","bread"];
const updatedList=["fruits",...shoppingList];
console.log(shoppingList);

//Task 9
const Profile={
    name:"Laxmi",
    age:19,
    address:{
        city:"Bhaktapur",
        country:"Nepal"
    }
};
console.log(Profile);

