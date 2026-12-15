import CourseCard from './Components/CourseCard/CourseCard'
import dummyDataBase from './data/data'
import Header from './Components/Header/Header'
import './App.css'
import { useState } from 'react'

function App() {

  const [count, setCount] = useState(0);

  return (
    <>
      <Header/>
      <section className='mainBody'>

        {/* <CourseCard>
          <p>this is from child:</p>
        </CourseCard>
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard /> */}

        {dummyDataBase.map((course) => <CourseCard {...course}/>)}

      </section>

      <p>the count is {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>Incement</button>
    </>
  )
}

export default App
