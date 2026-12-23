// Create an event target
const student = new EventTarget();

// Step 1: Create Student Registered Event
student.addEventListener("studentRegistered", function(event) {
    console.log("Student Registered Successfully!");
    console.log("Name: " + event.detail.name);
    console.log("Roll Number: " + event.detail.rollNo);
});


student.addEventListener("studentLogout", function(event) {
    console.log(event.detail.name + " has logged out successfully.");
});

// Step 3: Trigger Registration Event
student.dispatchEvent(new CustomEvent("studentRegistered", {
    detail: {
        name: "Yashvi Kesharwani",
        rollNo: 108
    }
}));

// Step 4: Trigger Logout Event
student.dispatchEvent(new CustomEvent("studentLogout", {
    detail: {
        name: "Yashvi Kesharwani"
    }
}));