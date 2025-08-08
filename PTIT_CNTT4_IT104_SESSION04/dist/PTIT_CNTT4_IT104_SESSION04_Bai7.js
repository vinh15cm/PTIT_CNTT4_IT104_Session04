function precessInput(input) {
    if (typeof input === "string") {
        // kiem tra chuoi toan so
        if (/^\d+$/.test(input)) {
            var num = Number(input);
            console.log(Math.pow(num, 2));
        }
        else {
            var letters = input.match(/[a-zA-Z]/g);
            console.log("".concat(letters ? letters.length : 0, " ky tu chua cai"));
        }
    }
    else if (typeof input === "number") {
        // kiem tra so nguyen to
        var isPrime = function (n) {
            if (n < 2)
                return false;
            for (var i = 2; i < Math.sqrt(n); i++) {
                if (n % i === 0)
                    return false;
            }
            return true;
        };
        console.log(isPrime(input) ? "La so nguyen to" : "Khong phai so nguyen to");
    }
    else if (typeof input === "boolean") {
        console.log(input ? "Gia tri true - tien hanh xu li" : "Gia tri la false - dung xi li");
    }
}
precessInput(123);
precessInput("abc123!");
precessInput(7);
precessInput(true);
