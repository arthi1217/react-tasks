import React, { useState } from "react";

const EmployeeList = () => {
  const [employees] = useState([
    { name: "Arthi", age: 19, salary: 20000, designation: "Developer" },
    { name: "Kavi", age: 21, salary: 25000, designation: "Tester" },
    { name: "Ram", age: 23, salary: 30000, designation: "Manager" }
  ]);

  return (
    <div>
      <h2>Employee List</h2>
      {employees.map((emp, index) => (
        <p key={index}>
          {emp.name} - {emp.age} - {emp.salary} - {emp.designation}
        </p>
      ))}
    </div>
  );
};

export default EmployeeList;