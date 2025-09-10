import { student } from "../data";
import { useState } from "react";
const StudentAttendance = () => {
  const [studentsIsPresent, setStudentsIsPresent] = useState(true);
  const [studentsIsAbsent, setStudentsIsAbsent] = useState(false);

  const handlePresent = () => {
    if (!studentsIsPresent === false) {
      setStudentsIsPresent("Absent");
    } else {
      setStudentsIsPresent("Present");
    }
  };

  const handleAbsent = () => {
    if (!studentsIsAbsent === false) {
      setStudentsIsAbsent("Present");
    } else {
      setStudentsIsAbsent("Absent");
    }
  };
  return (
    <>
      <h1>Student Attendance</h1>
      <ul>
        {student.map(({ id, name, attendance }) => (
          <li key={id}>
            {name}: is{" "}
            <span>{`${
              studentsIsPresent === true ? `${attendance}` : studentsIsAbsent
            }`}</span>
          </li>
        ))}
      </ul>

      <button onClick={handlePresent}>Present</button>
      <button onClick={handleAbsent}>Absent</button>
    </>
  );
};
export default StudentAttendance;
