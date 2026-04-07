import { useSelector } from "react-redux";
import type { UserRootState } from "../store";

const UserOutput = () => {

  const user = useSelector((state: UserRootState) => state.user);

  return (
    <div className="flex-[50%] w-full max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg text-center">
      <h2 className="text-2xl font-bold mb-6">User Output Component</h2>
      <div className="space-y-4 text-left">
        <div className="p-4 bg-gray-100 rounded">
          <span className="font-medium mr-2">Name:</span>
          <span className="text-gray-700">{user.name || "---"}</span>
        </div>
        <div className="p-4 bg-gray-100 rounded">
          <span className="font-medium mr-2">Age:</span>
          <span className="text-gray-700">{user.age ? `${user.age} years old` : "---"}</span>
        </div>
        <div className="p-4 bg-gray-100 rounded">
          <span className="font-medium mr-2">Address:</span>
          <span className="text-gray-700 whitespace-pre-wrap break-words">{user.address || "---"}</span>
        </div>
      </div>
    </div>
  );
};

export default UserOutput;