// type
type User = {
    id?: number;
    username: string;
    age: string | number;
    canDrive: boolean
}

let user: User = {
    id: 101,
    username: "abc",
    age: 25,
    canDrive: false
}

// interface
interface Employee {
    empId?: number;
    empName: string;
    department: string;
    salary: number;
    onContract: boolean
}

const emp1: Employee = {
    empId: 110,
    empName: "employee 1",
    department: "Development",
    salary: 50000,
    onContract: true
}

// extending interface
interface Manager extends Employee {
    role: "manager" | "head"
}

const manager1: Manager = {
    empId: 210,
    empName: "manager1",
    department: "QA",
    salary: 45000,
    onContract: false,
    role: "head"
}