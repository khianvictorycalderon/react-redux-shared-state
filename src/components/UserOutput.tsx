const UserOutput = () => {
  return (
    <div className="flex-[50%] w-full max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg text-center">
      <h2 className="text-2xl font-bold mb-6">User Output Component</h2>
      <div className="space-y-4 text-left">
        <div className="p-4 bg-gray-100 rounded">
          <span className="font-medium">Name:</span> <span className="text-gray-700">—</span>
        </div>
        <div className="p-4 bg-gray-100 rounded">
          <span className="font-medium">Age:</span> <span className="text-gray-700">—</span>
        </div>
        <div className="p-4 bg-gray-100 rounded">
          <span className="font-medium">Address:</span> <span className="text-gray-700">—</span>
        </div>
      </div>
    </div>
  );
};

export default UserOutput;