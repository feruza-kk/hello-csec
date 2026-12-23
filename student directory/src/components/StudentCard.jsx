function StudentCard({ student }) {
  return (
    <article className="student-card">

      <div
        className="card-header"
        style={{ backgroundColor: student.color }}
      >
        <img
          className="avatar"
          src={student.avatar}
          alt=""
        />

        <div>
          <h3>{student.name}</h3>
          <small>ID · {student.id}</small>
        </div>
      </div>

      <div className="card-body">

        <span
          className="course"
          style={{ backgroundColor: student.color }}
        >
          {student.course}
        </span>

        <p className="email">{student.email}</p>

        <div className="card-footer">
          CAMP CLUB
        </div>

      </div>
    </article>
  );
}

export default StudentCard;