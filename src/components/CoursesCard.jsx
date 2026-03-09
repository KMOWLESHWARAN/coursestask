import React from 'react'

function CoursesCard({course}) {
  return (
    <div className="course-card">
        <h3>{course.title}</h3>
        {/* <p>{course.category}</p> */}
        <p className="price">${course.price}</p>
    </div>
  )
}

export default CoursesCard
