import { Department } from "../model/Department";
import { Employee } from "../model/Employee";

export interface SalaryReport {
    employeeCount: number;
    totalSalary: number;
    averageSalary: number;
}

export interface DepartmentReport {
    departmentId: number;
    departmentName: string;
    employeeCount: number;
    totalSalary: number;
}

export class ReportService {
    generateSalaryReport(employees: Employee[]): SalaryReport {
        const totalSalary = employees.reduce(
            (total, employee) => total + employee.calculateSalary(),
            0
        );
        return {
            employeeCount: employees.length,
            totalSalary,
            averageSalary: employees.length === 0 ? 0 : totalSalary / employees.length
        };
    }

    generateDepartmentReport(
        departments: Department[],
        employees: Employee[]
    ): DepartmentReport[] {
        return departments.map(department => {
            const departmentEmployees = employees.filter(
                employee => employee.departmentid === department.id
            );
            return {
                departmentId: department.id,
                departmentName: department.name,
                employeeCount: departmentEmployees.length,
                totalSalary: departmentEmployees.reduce(
                    (total, employee) => total + employee.calculateSalary(),
                    0
                )
            };
        });
    }
}