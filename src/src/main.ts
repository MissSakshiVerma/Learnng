import { Department } from "./model/Department";
import { Employee } from "./model/Employee";
import { Manager } from "./model/Manager";
import { DepartmentService } from "./services/DepartmentService";
import { EmployeeService } from "./services/EmployeeService";
import { ReportService } from "./services/ReportService";

const employeeService = new EmployeeService();
const departmentService = new DepartmentService();
const reportService = new ReportService();

departmentService.addDepartment(new Department(1, "IT", "Mumbai"));
departmentService.addDepartment(new Department(2, "HR", "Mumbai"));

employeeService.addEmployee(new Employee(101, "Anand", 1, 50000));
employeeService.addEmployee(new Employee(102, "Priya", 2, 45000));
employeeService.addEmployee(new Manager(103, "Ravi", 1, 70000, 15000));

console.log("\n******** Departments ********");
departmentService.getAllDepartments().forEach(department => department.displayDepartment());

console.log("\n******** Employee Details ********");
employeeService.displayAllEmployeeDetails();

console.log("\n******** Salary Report ********");
const salaryReport = reportService.generateSalaryReport(employeeService.getAllEmployee());
console.log(`Employees: ${salaryReport.employeeCount}`);
console.log(`Total salary: ${salaryReport.totalSalary}`);
console.log(`Average salary: ${salaryReport.averageSalary}`);

console.log("\n******** Department Report ********");
reportService.generateDepartmentReport(
    departmentService.getAllDepartments(),
    employeeService.getAllEmployee()
).forEach(report => {
    console.log(
        `${report.departmentName}: ${report.employeeCount} employees, ` +
        `total salary ${report.totalSalary}`
    );
});



