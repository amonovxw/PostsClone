import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Users() {
  return (
    <div className="p-4"> {/* ortaga turmasligi uchun faqat padding */}
      <UsersUI />
    </div>
  );
}

function UsersUI() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios({
      url: "http://localhost:8080/api/student/get",
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    }).then((res) => {
      console.log(res.data);
      setUsers(res.data);
    });
  }, []);

  return (
    <div className="w-full max-w-4xl overflow-x-auto rounded-xl shadow-lg mx-auto">
      <table className="min-w-full text-gray-200">
        <thead>
          <tr className="border-b border-gray-600">
            <th className="px-4 py-3 text-left">№</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Phone</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item, index) => (
            <tr
              key={item.username || index}
              className="hover:bg-[#3a3a3a] transition-colors"
            >
              <td className="px-4 py-2">{index + 1}</td>
              <td className="px-4 py-2">{item.email || "No Email"}</td>
              <td className="px-4 py-2">{item.phone || "No Phone"}</td>
              <td className="px-4 py-2 space-x-2">
                <button className="px-3 py-1 rounded text-white bg-red-600 hover:bg-red-500 focus:ring-2 focus:ring-pink-500 transition">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
