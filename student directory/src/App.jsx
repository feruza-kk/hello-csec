
import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const [students, setStudents] = useState([
    {
      id: "BC001",
      name: "Abebe Bekele",
      email: "abebe@bootcamp.dev",
      course: "React",
      
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Abebe"
    },
    {
      id: "BC002",
      name: "Hana Tesfaye",
      email: "hana@bootcamp.dev",
      course: "Data Science",
      
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Hana"
    },
    {
      id: "BC003",
      name: "Dawit Alemu",
      email: "dawit@bootcamp.dev",
      course: "UI/UX Design",
      
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Dawit"
    },
    {
      id: "BC004",
      name: "Meron Girma",
      email: "meron@bootcamp.dev",
      course: "Backend",
      
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Meron"
    },
    {
      id: "BC005",
      name: "Yonas Tadesse",
      email: "yonas@bootcamp.dev",
      course: "React",
      
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Yonas"
    },
    {
      id: "BC006",
      name: "Selamawit Getachew",
      email: "selamawit@bootcamp.dev",
      course: "Python",
      
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Selamawit"
    }
  ]);

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header />

      <main className="container">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StudentList students={filteredStudents} />
      </main>
    </>
  );
}

export default App;
