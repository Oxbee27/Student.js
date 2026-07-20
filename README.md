# Student.js

A Node.js application that manages and displays student data by fetching information from JSON files and displaying student details, course enrollments, and grades.

## Features

- **Asynchronous Data Fetching**: Uses `Promise.all()` to efficiently fetch multiple JSON files simultaneously
- **Student Information**: Retrieves and displays student names
- **Course Management**: Tracks the number of courses a student is enrolled in
- **Grade Tracking**: Displays the total number of grades recorded for a student
- **File System Operations**: Utilizes Node.js `fs/promises` API for modern async file handling

## Prerequisites

- Node.js (version 12.0.0 or higher)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Oxbee27/Student.js.git
cd Student.js
