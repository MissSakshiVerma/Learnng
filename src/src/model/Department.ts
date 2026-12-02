export class Department{
    constructor(public id: number, public name: string, public location: string) {}
    displayDepartment(): void {
        console.log(`Department ID: ${this.id}`);
        console.log(`Department Name: ${this.name}`);
        console.log(`Department Location: ${this.location}`);
    }
    
}