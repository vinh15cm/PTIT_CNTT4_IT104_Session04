// ham in thong tin nhan vien
var printStaffInfo = function (staff) {
    console.log("Nhan vien :".concat(staff.name, " (").concat(staff.age, " tuoi), Ma nhan vien: ").concat(staff.employeeId, " - Phong: ").concat(staff.department));
};
// vi tri su dung
var staff1 = {
    name: "Nguyen Van A",
    age: 28,
    employeeId: "EMP001",
    department: "Ke Toan"
};
printStaffInfo(staff1);
