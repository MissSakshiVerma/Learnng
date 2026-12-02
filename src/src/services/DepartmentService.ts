import { Department } from "../model/Department";
import { Validator } from "../utils/Validator";

export class DepartmentService {
    private departments: Department[] = [];

    addDepartment(department: Department): void {
        Validator.validateDepartment(department);
        if (this.getDepartmentById(department.id)) {
            throw new Error(`Department ID ${department.id} already exists.`);
        }
        this.departments.push(department);
        console.log(`Department added: ${department.name}`);
    }

    getAllDepartments(): Department[] {
        return [...this.departments];
    }

    getDepartmentById(id: number): Department | undefined {
        return this.departments.find(department => department.id === id);
    }

    removeDepartment(id: number): boolean {
        const index = this.departments.findIndex(department => department.id === id);
        if (index === -1) {
            return false;
        }
        this.departments.splice(index, 1);
        return true;
    }
}