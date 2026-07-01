function showCourses() {
alert("Show courses");
    fetch("http://localhost:8080/courses")
        .then(response => response.json())
        .then(courses => {

            console.log(courses); // Check if data is received

            const dataTable = document.getElementById("coursetable");

            courses.forEach(course => {

                console.log(course);

                dataTable.innerHTML += `
                    <tr>
                        <td>${course.courseid}</td>
                        <td>${course.courseName}</td>
                        <td>${course.durationTime}</td>
                        <td>${course.trainer}</td>
                    </tr>
                `;
            });

        })
        .catch(error => console.log(error));
}

function showEnrolledStudents() {

    fetch("http://localhost:8080/registry")
        .then(response => response.json())
        .then(students => {

            console.log(students);

            const dataTable = document.getElementById("enrolledtable");

            students.forEach(student => {

                console.log(student);

                dataTable.innerHTML += `
                    <tr>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.courseName}</td>
                    </tr>
                `;
            });

        })
        .catch(error => console.log(error));
}