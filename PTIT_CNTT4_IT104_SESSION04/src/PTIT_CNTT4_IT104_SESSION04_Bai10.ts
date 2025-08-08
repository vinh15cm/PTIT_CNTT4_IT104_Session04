interface Learner {
    readonly id: string;
    fullName: string;
    contact: string;
    completed: boolean;
    score?: number;
}

interface Program {
    code: string;
    name: string;
    mentor: string;
    participants: Learner[];
    open: boolean;
}

interface AcademyManager {
    academy: string;
    academicYear: number;
    programs: Program[];
}

function listGraduates(program: Program): Learner[] {
    return program.participants.filter(l => l.completed);
}

function avgScore(program: Program): number | null {
    const marks = program.participants
        .filter(l => l.score !== undefined)
        .map(l => l.score as number);

    if (marks.length === 0) return null;

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    return total / marks.length;
}

function showProgramsReport(manager: AcademyManager): void {
    manager.programs.forEach((prog, idx) => {
        const totalCount = prog.participants.length;
        const completedCount = listGraduates(prog).length;
        const average = avgScore(prog);
        const status = prog.open ? "ĐANG MỞ" : "ĐÃ ĐÓNG";

        console.log(`${idx + 1}. Chương trình: ${prog.name} (GV: ${prog.mentor})`);
        console.log(`   - Tổng học viên: ${totalCount}`);
        console.log(`   - Hoàn thành: ${completedCount} học viên`);
        console.log(`   - Điểm TB: ${average !== null ? average.toFixed(1) : "N/A"}`);
        console.log(`   - Trạng thái: ${status}\n`);
    });
}

const myAcademy: AcademyManager = {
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
