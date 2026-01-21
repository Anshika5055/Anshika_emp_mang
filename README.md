# Employee Management System

A simple and easy-to-use web application for managing employee information. Built with React and styled with Tailwind CSS.

---

## What This App Does

This application helps you manage your team's employee information. You can add new employees, update their details, search for specific employees, and remove them when needed.

---

## Key Features

### 1. Add New Employees
- Click the "Add Employee" button to open a form
- Enter employee details like name, role, email, and phone number
- The form checks for valid email format automatically
- Required fields are marked with an asterisk (*)

### 2. Edit Employee Information
- Find the employee you want to update in the list
- Click the pencil/edit icon next to their information
- Make changes in the form and save
- All changes are saved automatically

### 3. Delete Employees
- Click the trash icon next to the employee you want to remove
- A confirmation dialog will appear
- Confirm to permanently delete the employee
- You can cancel if you changed your mind

### 4. Search Employees
- Use the search bar to find employees quickly
- Search by name, role, or email address
- Results update automatically as you type
- Clear the search by clicking the X button

### 5. Sort Employee List
- Click on "Name" or "Role" headers to sort the list
- Click again to reverse the sort order (ascending/descending)
- A small arrow shows which column is sorted and in what direction

### 6. Data Persistence
- All employee data is saved in your browser's local storage
- Data stays saved even if you close and reopen the browser
- No database or server setup required

### 7. Responsive Design
- Works great on desktop computers
- Also works on tablets and mobile phones
- Changes layout automatically for smaller screens

### 8. User-Friendly Notifications
- Get a success message when you add, edit, or delete an employee
- Notifications disappear automatically after 3 seconds
- Clear confirmation before deleting anyone

---

## How to Run the App

### Step 1: Install Required Software
Make sure you have these installed on your computer:
- **Node.js** (version 14 or higher) - Download from nodejs.org
- **npm** (comes with Node.js)

### Step 2: Open Terminal
Open the Terminal or Command Prompt application on your computer.

### Step 3: Go to Project Folder
Navigate to the employee-management folder:
```bash
cd /Users/kushalsharma/Desktop/anshika_project/employee-management
```

### Step 4: Install Dependencies
Install all the required packages:
```bash
npm install
```

### Step 5: Start the App
Run the development server:
```bash
npm run start
```

### Step 6: Open in Browser
The terminal will show a local web address (usually http://localhost:5173). Open this link in your web browser to use the app.

---

## Technologies Used

- **React** - For building the user interface
- **Vite** - For fast development and building
- **Tailwind CSS** - For styling and design
- **Lucide React** - For icons (search, edit, delete, etc.)
- **Local Storage** - For saving data in the browser

---

## Project Structure

```
employee-management/
├── src/
│   ├── components/
│   │   ├── ConfirmDialog.jsx    # Popup for delete confirmation
│   │   ├── EmployeeForm.jsx     # Form for adding/editing employees
│   │   ├── EmployeeList.jsx     # Displays all employees
│   │   ├── Modal.jsx            # Reusable popup container
│   │   └── SearchBar.jsx        # Search input component
│   ├── data/
│   │   └── initialEmployees.js  # Sample employee data
│   ├── hooks/
│   │   └── useLocalStorage.js   # Custom hook for data storage
│   ├── App.css                  # App-specific styles
│   ├── App.jsx                  # Main app component
│   ├── index.css                # Global styles with Tailwind
│   └── main.jsx                 # App entry point
├── public/                      # Static files
├── index.html                   # HTML entry file
├── package.json                 # Project dependencies
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── vite.config.js               # Vite configuration
---

## Need Help?

If you encounter any issues:
1. Make sure Node.js is installed correctly
2. Try running `npm install` again
3. Check that all files are in the correct locations
4. Restart the development server

---

## License

This project is open source and free to use.

# Anshika_emp_mang
