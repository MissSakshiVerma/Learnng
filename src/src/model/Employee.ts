import { Payable } from "../interface/Payable";

export class Employee implements Payable {

    constructor(public id: number, public name: string, public departmentid: number, protected basicSalary: number) {}
    calculateSalary(): number {
       return this.basicSalary;
      
    }
    displayDetails(): void {
        console.log(`Employee ID: ${this.id}`);
        console.log(`Employee Name: ${this.name}`);
        console.log(`Department ID: ${this.departmentid}`);
        console.log(`Basic Salary: ${this.basicSalary}`);
    }
}