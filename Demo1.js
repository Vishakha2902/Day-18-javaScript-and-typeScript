var Student = /** @class */ (function () {
    function Student(name) {
        this.name = name;
    }
    Student.prototype.great = function () {
        console.log("hello,".concat(this.name));
    };
    return Student;
}());
//Creating object of the class and invoking great()
var s1 = new Student("Vishakha");
s1.great();
var s2 = new Student("Prasad");
s2.great();
