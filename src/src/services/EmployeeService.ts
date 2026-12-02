import { Employee } from "../model/Employee";
import { Logger } from "../utils/Logger";
import { Validator } from "../utils/Validator";


export class EmployeeService {
    private employees: Employee[] = [];

    addEmployee(employee: Employee): void {
        Validator.validateEmployee(employee);
        if (this.getEmployeeById(employee.id)) {
            throw new Error(`Employee ID ${employee.id} already exists.`);
        }
        this.employees.push(employee);
        Logger.info(`Employee added: ${employee.name}`);
    }

    getAllEmployee(): Employee[] {
        return [...this.employees];
    }

    getEmployeeById(id: number): Employee | undefined {
        return this.employees.find(employee => employee.id === id);
    }

    getEmployeesByDepartmentId(departmentId: number): Employee[] {
        return this.employees.filter(employee => employee.departmentid === departmentId);
    }

    removeEmployee(id: number): boolean {
        const index = this.employees.findIndex(employee => employee.id === id);
        if (index === -1) {
            return false;
        }
        this.employees.splice(index, 1);
        return true;
    }

    calculateTotalSalary(): number {
        return this.employees.reduce((total, employee) => total + employee.calculateSalary(), 0);
    }

    displayAllEmployeeDetails(): void {
        if (this.employees.length === 0) {
            console.log("No employees found.");
            return;
        }
        this.employees.forEach(employee => {
            employee.displayDetails();
            console.log('-------------------');
        });
    }

}