import { Department } from "../model/Department";
import { Employee } from "../model/Employee";

export class Validator {
    static validateDepartment(department: Department): void {
        if (!Number.isInteger(department.id) || department.id <= 0) {
            throw new Error("Department ID must be a positive integer.");
        }
        if (!department.name.trim()) {
            throw new Error("Department name is required.");
        }
        if (!department.location.trim()) {
            throw new Error("Department location is required.");
        }
    }

    static validateEmployee(employee: Employee): void {
        if (!Number.isInteger(employee.id) || employee.id <= 0) {
            throw new Error("Employee ID must be a positive integer.");
        }
        if (!employee.name.trim()) {
            throw new Error("Employee name is required.");
        }
        if (!Number.isInteger(employee.departmentid) || employee.departmentid <= 0) {
            throw new Error("Department ID must be a positive integer.");
        }
        const salary = employee.calculateSalary();
        if (!Number.isFinite(salary) || salary < 0) {
            throw new Error("Employee salary must be a non-negative number.");
        }
    }
}
