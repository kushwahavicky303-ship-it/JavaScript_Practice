let company ={
    name: "Tech Solutions",
    employee:{
        name: "rahul",
        salary: 50000
    },
    showEmployee(){
        console.log("employee name is", this.employee.name);
        console.log("salary is", this.employee.salary);
    }

}
console.log(company.name);
company.showEmployee();
company.employee.salary = company.employee.salary*1.10;
console.log("updated salary is");
company.showEmployee();

