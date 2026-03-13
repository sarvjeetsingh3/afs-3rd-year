// enum ---> set of constant value;

type Role = "admin" | "user";

function addProduct(role: Role): string {
    if (role === "user") {
        return "not authorise";
    }
    // logic to add product
    return "product added";
}

addProduct("admin");
addProduct("user");
// addProduct("asdfgh"); // ❌ correctly gives error


// enum
enum UserRole {
    user = "user",
    admin = "admin"
}

console.log(UserRole.user);
console.log(UserRole.admin);

function addProduct2(role: UserRole): string {
    if (role === UserRole.user) {
        return "not authorise";
    }
    // logic to add product
    return "product added";
}

addProduct2(UserRole.admin);
addProduct2(UserRole.user);
