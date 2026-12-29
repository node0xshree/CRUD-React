
const UserCard = ({ user, handleDelete, index, handleUpdate }) => {
  return (
    <div className="bg-white border-2 border-red-500 p-2 overflow-hidden shadow-sm hover:shadow-md transition">

      <img
        className="w-full h-60 object-cover"
        src={user.url}
        alt={user.name}
      />

      <div className="p-5">
        <h2 className="text-xl font-bold text-black">
          {user.name} 
        </h2>

        <p className="text-gray-500 mt-1 break-all">
          {user.email}
        </p>

        <div className="flex gap-3 mt-5">
          <button
            onClick={() => handleUpdate(index)}
            className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold p-2 rounded-lg cursor-pointer"
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(index)}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold p-2 rounded-lg cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
