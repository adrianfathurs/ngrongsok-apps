"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminOnly = exports.CourierOnly = exports.CollectorOnly = exports.SellerOnly = exports.Roles = exports.ROLES_KEY = exports.UserRole = void 0;
const common_1 = require("@nestjs/common");
var UserRole;
(function (UserRole) {
    UserRole["SELLER"] = "seller";
    UserRole["COLLECTOR"] = "collector";
    UserRole["COURIER"] = "courier";
    UserRole["ADMIN"] = "admin";
})(UserRole || (exports.UserRole = UserRole = {}));
exports.ROLES_KEY = 'roles';
const Roles = (...roles) => (0, common_1.SetMetadata)(exports.ROLES_KEY, roles);
exports.Roles = Roles;
const SellerOnly = () => (0, exports.Roles)(UserRole.SELLER);
exports.SellerOnly = SellerOnly;
const CollectorOnly = () => (0, exports.Roles)(UserRole.COLLECTOR);
exports.CollectorOnly = CollectorOnly;
const CourierOnly = () => (0, exports.Roles)(UserRole.COURIER);
exports.CourierOnly = CourierOnly;
const AdminOnly = () => (0, exports.Roles)(UserRole.ADMIN);
exports.AdminOnly = AdminOnly;
//# sourceMappingURL=roles.decorator.js.map