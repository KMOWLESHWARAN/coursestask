import { useState } from 'react'
import {courses} from "../data/courses"
import CoursesCard from "../Components/CoursesCard"

function Courses() {

    const [selectedCat , setSelectedCat] = useState("All");

    const filterCat = selectedCat === "All"? courses : courses.filter((course) =>
    course.category === selectedCat
    );

  return (
    
    <div className="courses-container">
        <h1>Online Courses</h1>

        <div className="filter-buttons">
            <button onClick={()=> setSelectedCat("All")}>ALL</button>
            <button onClick={()=> setSelectedCat("Programming")}>Programming</button>
            <button onClick={()=> setSelectedCat("Web Development")}>Web Development</button>
            <button onClick={()=> setSelectedCat("Aids")}>Aids</button>
            <button onClick={()=> setSelectedCat("Others")}>Others</button>
        </div>

        <div className="courses-grid">
            {
                filterCat.map((course) =>(<CoursesCard key={course.id} course={course}/>))
            }
        </div>
    </div>

  );
}

export default Courses
