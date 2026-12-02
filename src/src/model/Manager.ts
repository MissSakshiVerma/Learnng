import {Employee} from './Employee';

export class Manager extends Employee {
    constructor(id: number, name: string, departmentid: number, basicSalary: number, private bonus: number) {
        super(id, name, departmentid, basicSalary);
    }
    override calculateSalary(): number {
        return this.basicSalary + this.bonus;
    }

    displayDetails(): void {
       console.log("Manager Details:");
       super.displayDetails();
       console.log(`Bonus: ${this.bonus}`);

    }

}