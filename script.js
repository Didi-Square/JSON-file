fetch("data.json")
.then(response => response.json())
.then(data => {

    document.getElementById("output").textContent =
    "Name:" + data.name + ", Age: " + data.age + ", Course: " + data.course;
})
.catch(error => console.log(error));