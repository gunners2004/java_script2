
let age: number = 25;

let score: number = 0;

const username: string = "";

let isAdmin: boolean = false;

console.log("--- TypeScript Grundlagen (Ausgabe) ---");
console.log("age: " + age);
console.log("score: " + score);
console.log("username: " + username);
console.log("isAdmin: " + isAdmin);


console.log("\n--- TypeScript Grundlagen (Vergleiche) ---");

console.log("Vergleich 'age' >= 18: " + (age >= 18));


console.log("Vergleich 'score' === 100: " + (score === 100));


console.log("Vergleich 'username' === 'John': " + (username === 'John'));


console.log("Vergleich 'isAdmin' === true: " + (isAdmin = true));


type Student = {
    name: string;
    age: number;
    isStudent: boolean;
    grades: number[];
};

const student: Student = {
    name: "Max ",
    age: 22,
    isStudent: true,
    grades: [1, 2, 1, 3]
};
console.log("\n--- Objekt und Array (Einzelner Student) ---");
console.log(student);

console.log("Name des Studenten: " + student.name);

console.log("Noten des Studenten: " + student.grades);

const student2: Student = {
    name: "Erika ",
    age: 24,
    isStudent: false,
    grades: [2, 2, 3]
};

const students: Student[] = [student, student2];

console.log("\n--- Objekt und Array (Studenten-Liste) ---");
console.log(students);