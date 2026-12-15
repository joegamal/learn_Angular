import { useState } from 'react';
import './CourseCard.css'

export default function CourseCard({ courseName, courseDuration, coursePrice, describtion, children })
{

  const [showDescribtion, setDescribtionVisibility] = useState(false);

  return (
    <div className='CardContainer'>
      <main>
        <h3>Course name: {courseName}</h3>
        <p>course duration: {courseDuration}</p>
        <p>course price: {coursePrice}</p>
        {showDescribtion ? <p>{describtion}</p> : null}
        {describtion ? <button type='button' onClick={() =>
          setDescribtionVisibility(!showDescribtion)}> {showDescribtion ? "Hide Describtion" : "Show Describtion"} </button> : null}
        {children}
        <hr />
      </main>

    </div>
  );
}