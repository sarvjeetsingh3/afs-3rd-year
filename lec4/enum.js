"use strict";
//enum --->set of constant value;
Object.defineProperty(exports, "__esModule", { value: true });
function addProduct(role) {
    if (role === "user") {
        return "not authorise";
    }
    //login to add product
    return "product added";
}
addProduct("admin");
addProduct("user");
//addProduct("asdfgh"); 
//enum
var UserRole;
(function (UserRole) {
    UserRole[UserRole["user"] = 0] = "user";
    UserRole[UserRole["admin"] = 1] = "admin";
})(UserRole || (UserRole = {}));
console.log(UserRole.user);
//# sourceMappingURL=enum.js.map