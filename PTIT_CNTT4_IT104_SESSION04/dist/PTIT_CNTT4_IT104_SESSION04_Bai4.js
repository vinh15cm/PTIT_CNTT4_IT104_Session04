var handleUnionType = function (value) {
    if (typeof value === "string") {
        console.log("".concat(value.length, " ki tu"));
    }
    else {
        if (value % 2 === 0) {
            console.log("Day la so chan");
        }
        else {
            console.log("Day la so le");
        }
    }
};
handleUnionType("Demo123");
handleUnionType(10);
handleUnionType(15);
