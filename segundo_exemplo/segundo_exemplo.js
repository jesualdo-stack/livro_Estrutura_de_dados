var myObj = {name: 'Jhon', age: '21'};
delete myObj.age; //apaga uma propriedade de um objeto
console.log(myObj); //exibe Object {name: 'Jhon'}

var person1 = {name: 'John'};
var person2 = {name: 'John'};

console.log(person1 === person2);