"use strict";
// Type narrowing 
Object.defineProperty(exports, "__esModule", { value: true });
//union--type wedening
function someValue(arg) {
    if (typeof arg === "string") {
        return arg.toLowerCase(); // error because arg can be string or number or boolean
    }
    return arg;
}
someValue("hello");
someValue(12345);
someValue(true);
let e = {
    empId: "cb2023_Project",
    name: "john",
    salary: 50000,
    projectID: "P1001"
};
function returnPhone(args) {
    if ("phone" in args) {
        return args.phone;
    }
    return 0;
}
returnPhone(e);
//# sourceMappingURL=index.js.map