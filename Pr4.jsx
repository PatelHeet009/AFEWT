import React from "react";
import useFetch from "../../hooks/useFetch";

function Pr4() {
  const { data, loading, error } = useFetch(
    "https://6aa2d260ccb3db9689a71063.mockapi.io/student"
  );

  return (
    <div>
      <h2>Student List</h2>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {data.map((student) => (
        <div key={student.id}>
          <h4>Roll No: {student.rno}</h4>
          <h4>Name: {student.name}</h4>
          <h4>Class: {student.class}</h4>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Pr4;