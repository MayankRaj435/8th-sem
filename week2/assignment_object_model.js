// Week 2 Assignment: Object-Oriented JavaScript Model
// Real-world object using object literal, methods, and `this`

const employee = {
  name: "Mayank Raj",
  role: "Software Intern",
  department: "Web Development",
  baseSalary: 25000,
  bonus: 5000,
  getTotalCompensation: function () {
    return this.baseSalary + this.bonus;
  },
  getSummary: function () {
    return `${this.name} works as a ${this.role} in ${this.department}.`;
  },
};

console.log("Employee Object:", employee);
console.log("Summary:", employee.getSummary());
console.log("Total Compensation:", employee.getTotalCompensation());
