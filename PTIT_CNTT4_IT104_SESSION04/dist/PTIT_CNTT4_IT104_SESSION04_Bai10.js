function listGraduates(program) {
    return program.participants.filter(function (l) { return l.completed; });
}
function avgScore(program) {
    var marks = program.participants
        .filter(function (l) { return l.score !== undefined; })
        .map(function (l) { return l.score; });
    if (marks.length === 0)
        return null;
    var total = marks.reduce(function (sum, mark) { return sum + mark; }, 0);
    return total / marks.length;
}
function showProgramsReport(manager) {
    manager.programs.forEach(function (prog, idx) {
        var totalCount = prog.participants.length;
        var completedCount = listGraduates(prog).length;
        var average = avgScore(prog);
        var status = prog.open ? "ĐANG MỞ" : "ĐÃ ĐÓNG";
        console.log("".concat(idx + 1, ". Ch\u01B0\u01A1ng tr\u00ECnh: ").concat(prog.name, " (GV: ").concat(prog.mentor, ")"));
        console.log("   - T\u1ED5ng h\u1ECDc vi\u00EAn: ".concat(totalCount));
        console.log("   - Ho\u00E0n th\u00E0nh: ".concat(completedCount, " h\u1ECDc vi\u00EAn"));
        console.log("   - \u0110i\u1EC3m TB: ".concat(average !== null ? average.toFixed(1) : "N/A"));
        console.log("   - Tr\u1EA1ng th\u00E1i: ".concat(status, "\n"));
    });
}
var myAcademy = {
    academy: "Rikkei Academy",
    academicYear: 2025,
    programs: [
        {
            code: "P001",
            name: "TypeScript Cơ Bản",
            mentor: "Nguyễn Văn A",
            open: true,
            participants: [
                { id: "L001", fullName: "Lê Thị B", contact: "b@example.com", completed: true, score: 8.0 },
                { id: "L002", fullName: "Trần Văn C", contact: "c@example.com", completed: true, score: 9.0 },
                { id: "L003", fullName: "Phạm Thị D", contact: "d@example.com", completed: false }
            ]
        },
        {
            code: "P002",
            name: "HTML & CSS",
            mentor: "Trần Thị B",
            open: false,
            participants: [
                { id: "L004", fullName: "Nguyễn Văn E", contact: "e@example.com", completed: false },
                { id: "L005", fullName: "Hoàng Thị F", contact: "f@example.com", completed: false }
            ]
        }
    ]
};
showProgramsReport(myAcademy);
