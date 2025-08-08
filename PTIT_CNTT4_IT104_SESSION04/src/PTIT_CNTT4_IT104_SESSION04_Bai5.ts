// dinh nghia kieu péon
interface Person{
    name:string;
    age:number;
}
// dinh nghia kieu employee
interface Employee{
    employeeId:string;
    department:string;
}
// intersection
type StaffMember =Person&Employee;
// ham in thong tin nhan vien
const printStaffInfo =(staff:StaffMember):void=>{
    console.log(
        `Nhan vien :${staff.name} (${staff.age} tuoi), Ma nhan vien: ${staff.employeeId} - Phong: ${staff.department}`
    );
    
}
// vi tri su dung
const staff1 : StaffMember={
    name:"Nguyen Van A",
    age:28,
    employeeId:"EMP001",
    department:"Ke Toan"
}
printStaffInfo(staff1)