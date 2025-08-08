// dinh nghia interface Student
interface Student{
    name:string;
    age:number;
    email:string;
}
// ham in ra thong tin sinh vien
function introduceStudent(student:Student):void{
    console.log(`Ten toi la ${student.name}, toi ${student.age} tuoi va email cua toi la ${student.email}`);
}
// tao mot object Student mau
const student1 :Student={
    name:"Nguyen Van Anh",
    age:20,
    email:"Nguyenvananh@mail.com"
};
introduceStudent(student1)