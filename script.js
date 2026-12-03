// let user = new Object();
// let user = {};

let user = {
  // an object
  name: "John", // by key "name" store value "John"
  age: 30, // by key "age" store value 30
};

alert(user.name);
alert(user.age);

user.isAdmin = true;

delete user.age;

let user = {
  name: "John",
  age: 30,
  "likes birds": true, // multiword property name must be quoted
};
// To be cont'nued from `Square brackets`
