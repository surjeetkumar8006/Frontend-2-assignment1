let employees = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" }
];

// Utility function to display output on screen
function printOutput(data) {
  document.getElementById("output").textContent =
    JSON.stringify(data, null, 2);
}

// 1. Print developers using map
function PrintDeveloperbyMap() {
  employees.map(emp => {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });

  const devs = employees.filter(emp => emp.profession === "developer");
  printOutput(devs);
}

// 2. Print developers using forEach
function PrintDeveloperbyForEach() {
  employees.forEach(emp => {
    if (emp.profession === "developer") {
      console.log(emp);
    }
  });

  const developers = employees.filter(emp => emp.profession === "developer");
  printOutput(developers);
}

// 3. Add new employee
function addData() {
  let newEmployee = {
    id: 4,
    name: "susan",
    age: "20",
    profession: "intern"
  };

  employees.push(newEmployee);
  console.log(employees);

  printOutput(employees);
}

// 4. Remove admin
function removeAdmin() {
  employees = employees.filter(emp => emp.profession !== "admin");
  console.log(employees);

  printOutput(employees);
}

// 5. Concat 2 arrays
function ConcatinateArray() {
  let newArray = [
    { id: 5, name: "ram", age: "22", profession: "designer" },
    { id: 6, name: "sita", age: "23", profession: "tester" },
    { id: 7, name: "mohan", age: "25", profession: "manager" }
  ];

  let finalArray = employees.concat(newArray);
  console.log(finalArray);

  printOutput(finalArray);
}
