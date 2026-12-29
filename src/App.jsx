
import { useState } from "react";
import Form from "./components/Form";
import UserCard from "./components/UserCard";

function App() {
  const [usersData, setUsersData] = useState(
    JSON.parse(localStorage.getItem("usersData")) || [],
  );
  const [updateUserData, setUpdateUserData] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  const handleDelete = (index) => {
    const arr = usersData.filter((_user, i) => {
      if (i !== index) {
        return true;
      }
      return false;
    });

    setUsersData(arr);
    localStorage.setItem("usersData",JSON.stringify(arr))
  };

  const handleUpdate = (index) => {    
    setUpdateUserData(usersData[index]);
    setEditIndex(index);
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <h2 className="text-2xl font-bold text-black mb-6 text-center">
        👩‍💻 Registered Users ({usersData.length})
        </h2>
         <div className="max-w-6xl mx-auto">
        <div className="mt-16 max-w-xl">
        <Form
          setUsersData={setUsersData}
          usersData ={usersData}
          updateUserData={updateUserData}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
          setUpdateUserData={setUpdateUserData}
        />
      </div>  
     
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {usersData.map((user, index) => (
            <UserCard
              key={index}
              user={user}
              index={index}
              handleDelete={handleDelete}
              handleUpdate={handleUpdate}
            />
          ))} 
        </div> 

      </div>      
    
    </div>
  );
}

export default App;
