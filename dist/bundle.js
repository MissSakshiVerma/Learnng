"use strict";

// src/src/model/Department.ts
var Department = class {
  constructor(id, name, location) {
    this.id = id;
    this.name = name;
    this.location = location;
  }
  id;
  name;
  location;
  displayDepartment() {
    console.log(`Department ID: ${this.id}`);
    console.log(`Department Name: ${this.name}`);
    console.log(`Department Location: ${this.location}`);
  }
};

// src/src/model/Employee.ts
var Employee = class {
  constructor(id, name, departmentid, basicSalary) {
    this.id = id;
    this.name = name;
    this.departmentid = departmentid;
    this.basicSalary = basicSalary;
  }
  id;
  name;
  departmentid;
  basicSalary;
  calculateSalary() {
    return this.basicSalary;
  }
  displayDetails() {
    console.log(`Employee ID: ${this.id}`);
    console.log(`Employee Name: ${this.name}`);
    console.log(`Department ID: ${this.departmentid}`);
    console.log(`Basic Salary: ${this.basicSalary}`);
  }
};

// src/src/model/Manager.ts
var Manager = class extends Employee {
  constructor(id, name, departmentid, basicSalary, bonus) {
    super(id, name, departmentid, basicSalary);
    this.bonus = bonus;
  }
  bonus;
  calculateSalary() {
    return this.basicSalary + this.bonus;
  }
  displayDetails() {
    console.log("Manager Details:");
    super.displayDetails();
    console.log(`Bonus: ${this.bonus}`);
  }
};

// src/src/utils/Validator.ts
var Validator = class {
  static validateDepartment(department) {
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
  static validateEmployee(employee) {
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
};

// src/src/services/DepartmentService.ts
var DepartmentService = class {
  departments = [];
  addDepartment(department) {
    Validator.validateDepartment(department);
    if (this.getDepartmentById(department.id)) {
      throw new Error(`Department ID ${department.id} already exists.`);
    }
    this.departments.push(department);
    console.log(`Department added: ${department.name}`);
  }
  getAllDepartments() {
    return [...this.departments];
  }
  getDepartmentById(id) {
    return this.departments.find((department) => department.id === id);
  }
  removeDepartment(id) {
    const index = this.departments.findIndex((department) => department.id === id);
    if (index === -1) {
      return false;
    }
    this.departments.splice(index, 1);
    return true;
  }
};

// src/src/utils/Logger.ts
var Logger = class {
  static info(message) {
    console.log(`INFO: ${message}`);
  }
  static error(message) {
    console.error(`ERROR: ${message}`);
  }
};

// src/src/services/EmployeeService.ts
var EmployeeService = class {
  employees = [];
  addEmployee(employee) {
    Validator.validateEmployee(employee);
    if (this.getEmployeeById(employee.id)) {
      throw new Error(`Employee ID ${employee.id} already exists.`);
    }
    this.employees.push(employee);
    Logger.info(`Employee added: ${employee.name}`);
  }
  getAllEmployee() {
    return [...this.employees];
  }
  getEmployeeById(id) {
    return this.employees.find((employee) => employee.id === id);
  }
  getEmployeesByDepartmentId(departmentId) {
    return this.employees.filter((employee) => employee.departmentid === departmentId);
  }
  removeEmployee(id) {
    const index = this.employees.findIndex((employee) => employee.id === id);
    if (index === -1) {
      return false;
    }
    this.employees.splice(index, 1);
    return true;
  }
  calculateTotalSalary() {
    return this.employees.reduce((total, employee) => total + employee.calculateSalary(), 0);
  }
  displayAllEmployeeDetails() {
    if (this.employees.length === 0) {
      console.log("No employees found.");
      return;
    }
    this.employees.forEach((employee) => {
      employee.displayDetails();
      console.log("-------------------");
    });
  }
};

// src/src/services/ReportService.ts
var ReportService = class {
  generateSalaryReport(employees) {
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
  generateDepartmentReport(departments, employees) {
    return departments.map((department) => {
      const departmentEmployees = employees.filter(
        (employee) => employee.departmentid === department.id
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
};

// src/src/main.ts
var employeeService = new EmployeeService();
var departmentService = new DepartmentService();
var reportService = new ReportService();
departmentService.addDepartment(new Department(1, "IT", "Mumbai"));
departmentService.addDepartment(new Department(2, "HR", "Mumbai"));
employeeService.addEmployee(new Employee(101, "Anand", 1, 5e4));
employeeService.addEmployee(new Employee(102, "Priya", 2, 45e3));
employeeService.addEmployee(new Manager(103, "Ravi", 1, 7e4, 15e3));
console.log("\n******** Departments ********");
departmentService.getAllDepartments().forEach((department) => department.displayDepartment());
console.log("\n******** Employee Details ********");
employeeService.displayAllEmployeeDetails();
console.log("\n******** Salary Report ********");
var salaryReport = reportService.generateSalaryReport(employeeService.getAllEmployee());
console.log(`Employees: ${salaryReport.employeeCount}`);
console.log(`Total salary: ${salaryReport.totalSalary}`);
console.log(`Average salary: ${salaryReport.averageSalary}`);
console.log("\n******** Department Report ********");
reportService.generateDepartmentReport(
  departmentService.getAllDepartments(),
  employeeService.getAllEmployee()
).forEach((report) => {
  console.log(
    `${report.departmentName}: ${report.employeeCount} employees, total salary ${report.totalSalary}`
  );
});
