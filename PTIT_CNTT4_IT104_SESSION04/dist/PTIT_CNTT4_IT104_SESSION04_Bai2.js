// tao mang diem so cua 10 sinh vien
var scores = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
// tinh tong diem
var total = scores.reduce(function (sum, scores) { return sum + scores; }, 0);
// tinh diem trung binh
var average = total / scores.length;
// hien thi ket qua
console.log("Diem trung binh:", average.toFixed(2));
