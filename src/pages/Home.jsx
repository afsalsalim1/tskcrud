import React, { useEffect, useState } from "react";
import { addUser, deleteUser, GetUser, updateUser } from "../services/AllApi";

const Home = () => {
  const [users, setUsers] = useState([]);
  const[edtUser,setEdtUser]=useState([])
  useEffect(() => {
    getAllUsers();
  }, [])
 
  const getAllUsers = async () => {
    try {
      let resp = await GetUser();
      setUsers(resp.data.data);
    } catch (error) {
      console.log(error);
      console.log("error to get user");
    }
  };
   

  const handleDelete =async(id)=>{
   try {
  
     await deleteUser(id)
    setUsers(users.filter((user)=>user.id!==id))

    } catch (error) {
    console.log(error)
    
   }
  }
  const EditUSer =async()=>{
    try {

        
    } catch (error) {
        console.log(error)
        
    }
  }
    
  return (
    <div>
      <h1 className="text-center m-10">USER DATA</h1>

      <div className="max-w-sm mx-auto bg-white rounded-xl shadow-md p-5 border">
        {users.map((user) => (
          <div
            key={user.id}
            className="max-w-sm w-full mx-auto bg-white rounded-xl shadow-md p-5 border"
          >
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt="User"
                className="w-16 h-16 rounded-full"
              />

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {user.first_name} {user.last_name}
                </h2>

                <p className="text-sm text-gray-500">ID: {user.id}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm text-gray-500">Email</p>

              <p className="text-gray-800 font-medium break-all">
                {user.email}
              </p>
            </div>

            <div className="flex gap-3 mt-5">
              <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
                Edit
              </button>

              <button   onClick={() => handleDelete(user.id)}  className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
