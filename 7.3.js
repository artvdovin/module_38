const users = [
        { name: "Иван", age: 38 },
        { name: "Николай", age: 11 },
        { name: "Дарья", age: 21 },
        { name: "Василиса", age: 16 },
    ];

const userAge18 = users.filter((user)=> user.age >= 18)

console.log(userAge18)

const userName = users.map((user) => user.name)

console.log (userName)