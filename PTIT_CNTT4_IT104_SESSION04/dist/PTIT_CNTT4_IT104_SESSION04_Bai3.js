// ham in ra thong tin sinh vien
function introduceStudent(student) {
    console.log("Ten toi la ".concat(student.name, ", toi ").concat(student.age, " tuoi va email cua toi la ").concat(student.email));
}
// tao mot object Student mau
var student1 = {
    name: "Nguyen Van Anh",
    age: 20,
    email: "Nguyenvananh@mail.com"
};
introduceStudent(student1);
