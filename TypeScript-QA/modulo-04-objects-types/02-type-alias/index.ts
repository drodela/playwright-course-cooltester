import { adminUser, viewerUser } from "./test-users";
 
console.log(`Admin: ${adminUser.username}, Active: ${adminUser.isActive}`);
console.log(`Viewer: ${viewerUser.username}, Active: ${viewerUser.isActive}`);