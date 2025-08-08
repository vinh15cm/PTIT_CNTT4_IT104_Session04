// dinh nghia kieu subject
type Subject={
    subjectName:string;
    score:number|string;
};
// dinh nghia kieu student
type Student={
    name:string;
    age:number;
    subjects:Subject[];
}
// danh sach sinh vien
let students :Student[]=[];
// ham chuyen diem chu ve so
function convertScore(score:number|string):number{
    if(typeof score ==="number"){
    return score;
}
switch(score.toUpperCase()){
    case "A":
        return 10;
    case "B":
        return 8;
    case "C":
        return 6;
    case "D"
}
}