
const API_URL = "/api/employees";

const employeeForm = document.getElementById("employeeForm");
const employeeTableBody = document.getElementById("employeeTableBody");
const message = document.getElementById("message");

const employeeId = document.getElementById("employeeId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");

const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

// Display messages
function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "red" : "green";
}

// Load all employees
async function loadEmployees() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load employees");
        }

        const employees = await response.json();
        displayEmployees(employees);

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Display employees in the table
function displayEmployees(employees) {
    employeeTableBody.innerHTML = "";

    if (employees.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No employees found.";

        row.appendChild(cell);
        employeeTableBody.appendChild(row);
        return;
    }

    employees.forEach(employee => {
        const row = document.createElement("tr");

        const values = [
            employee.id,
            employee.name,
            employee.email,
            employee.department,
            employee.salary
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editEmployee(employee));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.addEventListener("click", () => deleteEmployee(employee.id));

        actionsCell.append(editButton, deleteButton);
        row.appendChild(actionsCell);

        employeeTableBody.appendChild(row);
    });
}

// Add or update employee
employeeForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const employee = {
        name: nameInput.value,
        email: emailInput.value,
        department: departmentInput.value,
        salary: Number(salaryInput.value)
    };

    const id = employeeId.value;

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            }
        );

        if (!response.ok) {
            throw new Error("Unable to save employee");
        }

        showMessage(id ? "Employee updated successfully!" : "Employee added successfully!");

        employeeForm.reset();
        resetForm();
        loadEmployees();

    } catch (error) {
        showMessage(error.message, true);
    }
});

// Prepare employee details for editing
function editEmployee(employee) {
    employeeId.value = employee.id;
    nameInput.value = employee.name;
    emailInput.value = employee.email;
    departmentInput.value = employee.department;
    salaryInput.value = employee.salary;

    formTitle.textContent = "Update Employee";
    submitButton.textContent = "Update Employee";
    cancelButton.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete employee
async function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete employee");
        }

        showMessage("Employee deleted successfully!");
        loadEmployees();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Search employee by ID
document.getElementById("searchButton").addEventListener("click", async function () {
    const id = document.getElementById("searchId").value;

    if (!id || Number(id) <= 0) {
        showMessage("Please enter a valid employee ID.", true);
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (response.status === 404) {
            displayEmployees([]);
            showMessage("Employee not found.", true);
            return;
        }

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const employee = await response.json();
        displayEmployees([employee]);
        showMessage("Employee found successfully!");

    } catch (error) {
        showMessage(error.message, true);
    }
});

// Show all employees
document.getElementById("showAllButton").addEventListener("click", function () {
    document.getElementById("searchId").value = "";
    showMessage("");
    loadEmployees();
});

// Reset form
function resetForm() {
    employeeId.value = "";
    formTitle.textContent = "Add New Employee";
    submitButton.textContent = "Add Employee";
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", function () {
    employeeForm.reset();
    resetForm();
    showMessage("");
});

// Load employees when the page starts
loadEmployees();
