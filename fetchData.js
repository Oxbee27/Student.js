let fs = require("fs/promises");

function myDisplayer(title, value){
console.log(title, value);

} 

async function fetchData(){
let [studentFile, courseFile, gradesFile] = await Promise.all([
fs.readFile("student.json"),
fs.readFile("courses.json"),
fs.readFile("grades.json")


]);
let student = JSON.parse(studentFile);
let courses = JSON.parse(courseFile);
let grades = JSON.parse(gradesFile)

myDisplayer("Student Name:", student.name);
myDisplayer("Courses:", courses.length);
myDisplayer("Total Grades:", grades.length)

}

fetchData()
