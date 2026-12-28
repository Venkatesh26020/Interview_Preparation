"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    rollno;
    name;
    marks;
    subjects;
    constructor() {
        this.rollno = 123;
        this.name = 'Venkatesh';
        this.marks = [99, 89, 98];
        this.subjects = ['Maths', 'English', 'Science'];
    }
    totalmarks() {
        let totalmark = (this.marks[0] + this.marks[1] + this.marks[2]);
        console.log(`Total Marks is:` + totalmark);
    }
}
class Details extends Student {
    constructor() {
        super();
    }
    namestudent() {
        console.log(`The Name of the Student is ${this.name}`);
    }
}
const A = new Details();
A.totalmarks();
A.namestudent();
//# sourceMappingURL=Inheritance.js.map