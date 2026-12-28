"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    salary;
    eid;
    constructor() {
        this.name = 'Venkatesh';
        this.salary = 50000;
        this.eid = 18498;
    }
    department() {
        console.log(`${this.name} works in Tools Department`);
    }
    totalsalary() {
        console.log(`Total Salary is:` + (this.salary - (0.18 * this.salary)));
    }
}
const emp = new Employee();
emp.department();
emp.totalsalary();
//# sourceMappingURL=Encapsulation.js.map