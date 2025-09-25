import request from "./apiClient";
import { User } from "@/types/user";
class UserService {
  static async updateUserProfile(userData: User) {
    return request("/users/updateMe/", {
      method: "PUT",
      body: JSON.stringify(userData),
    });
  }
}

export default UserService;
