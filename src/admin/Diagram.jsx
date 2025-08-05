import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

export default function Diagram() {
  const dispatch = useDispatch();
  const { posts } = useSelector((state) => state.posts);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    dispatch({ type: "WORK/FETCH/POSTS" });

    axios({
      method: "GET",
      url: "http://localhost:8080/api/student/get",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
    })
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Users fetch error:", err));
  }, [dispatch]);

  const postData = [
    { name: "News", count: posts.length },
  ];

  const userData = [
    { name: "Users", count: users.length },
  ];

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-8">Statistics Diagrams</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-6xl">
        {/* News Diagram */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 shadow hover:scale-[1.02] transition duration-300">
          <h2 className="text-2xl font-semibold mb-4 text-center">Yangiliklar soni</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={postData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e1e",
                  border: "1px solid #555",
                  color: "white",
                }}
                cursor={{ fill: "#333" }}
              />
              <Bar dataKey="count" fill="#ec4899" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Users Diagram */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 shadow hover:scale-[1.02] transition duration-300">
          <h2 className="text-2xl font-semibold mb-4 text-center">Foydalanuvchilar soni</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={userData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e1e1e",
                  border: "1px solid #555",
                  color: "white",
                }}
                cursor={{ fill: "#333" }}
              />
              <Bar dataKey="count" fill="#ec4899" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
