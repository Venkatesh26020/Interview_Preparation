class Employee{
    private name:string
    private salary:number
    private eid:number
    constructor(){
        this.name='Venkatesh'
        this.salary=50000
        this.eid=18498
    }
    department(){
        console.log(`${this.name} works in Tools Department`)
    }
    totalsalary(){
        console.log(`Total Salary is:`+(this.salary-(0.18*this.salary)));
        
    }
    getsalary(){
        console.log(this.salary)
    }
}
const emp=new Employee();
emp.department();
emp.totalsalary();