// Week 2 Activity: Creating and Using JavaScript Objects
// Deliverable: One object with minimum 5 properties and property access output

const studentProfile = {
  fullName: "Mayank Raj",
  age: 20,
  college: "Bangalore Institute of Technology",
  domain: "Robotics and Artificial Intelligence",
  skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js"],
};

console.log("Object:", studentProfile);
console.log("Name:", studentProfile.fullName);
console.log("College:", studentProfile.college);
console.log("Domain:", studentProfile["domain"]);
console.log("First Skill:", studentProfile.skills[0]);
