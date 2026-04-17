# Week 2 Explanation

## Activity: Creating and Using JavaScript Objects
The object in `activity_objects.js` is created using an object literal. It stores related student details as key-value pairs:
- `fullName`, `age`, `college`, and `domain` are simple properties.
- `skills` is an array property holding multiple values.

Property access is shown in two ways:
- Dot notation, for example `studentProfile.fullName`
- Bracket notation, for example `studentProfile["domain"]`

Console output demonstrates direct access to individual object properties.

## Assignment: Object-Oriented JavaScript Model
The object in `assignment_object_model.js` models a real-world employee entity using:
- Properties: `name`, `role`, `department`, `baseSalary`, `bonus`
- Methods: `getTotalCompensation()` and `getSummary()`

The `this` keyword is used inside methods to access the current object's properties, making the model reusable and easy to understand.
