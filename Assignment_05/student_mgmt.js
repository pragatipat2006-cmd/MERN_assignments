const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
]

// 1. Display all student records.
students.forEach(e => console.log(e))

//2. Display only the name, email and course of each student using the map() method.

const result = students.map(student => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    }
})

console.log(result)

students.filter(student =>
    student.course === "MERN Stack"
).forEach(student => console.log(student))

const res = students.map((student) => {
    return student.course === "MERN Stack"
})

console.log(res)

// 4. Display all students who have scored more than 75 marks using the filter() method

students.filter(student => student.marks > 75).forEach(student => console.log(student))

// 5. Find the student whose ID is 3 using the find() method.

// students.find(student => student.id == 3).forEach(student => console.log(student))

// find returns single object so forEach can't be used

const res1 = students.find(student => student.id === 3);

console.log(res1);

// 7. Display the names of all students in uppercase using the map() method.

students.map(student => student.name.toUpperCase()).forEach(student => console.log(student))

// 6. Sort students by their marks in descending order using the sort() method.

const res2 = students.sort((s1, s2) => s2.marks - s1.marks);

console.log(res2);