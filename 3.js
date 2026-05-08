let student = {
    name: prompt("Enter student name:"),
    grade: parseInt(prompt("Enter student grade:")),
    subjects: prompt("Enter subjects separated by commas:").split(",")
 };

    student.passed = student.grade >= 40;

       
    console.log("Student Details");

    for (let key in student) {
        console.log(key + ": " + student[key]);
    }
 