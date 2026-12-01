let student = {
    name: "aditya",
    age: 22,
    education: function(){//education(){you can create a function also like this another method}
        console.log("my name is", this.name);
        console.log("my age is", this.age);
    }
};
student.education();