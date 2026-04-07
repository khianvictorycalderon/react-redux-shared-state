const UserInput = () => {
  return (
    <div className="flex-[50%] w-full max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg text-center">
        <h2 className="text-2xl font-bold mb-6">User Input Component</h2>
        <div>
            <label className="block mb-1 font-medium" htmlFor="name">Name</label>
            <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <div>
            <label className="block mb-1 font-medium" htmlFor="age">Age</label>
            <input
            type="number"
            id="age"
            name="age"
            placeholder="Enter your age"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
        <div>
            <label className="block mb-1 font-medium" htmlFor="address">Address</label>
            <textarea
            id="address"
            name="address"
            placeholder="Enter your address"
            className="w-full border border-gray-300 rounded px-3 py-2 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        </div>
    </div>
  );
};

export default UserInput;