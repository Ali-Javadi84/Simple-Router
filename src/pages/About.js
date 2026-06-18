import {Route , Routes} from 'react-router-dom'
import Physitech from './Physitech'


export default function About() {
  return (
    <div>
      <h2>About</h2>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempore ut, repudiandae facilis doloremque dolore iure omnis, dicta veniam doloribus natus architecto tenetur labore enim perferendis? Ducimus aut explicabo similique.</p>

      <Routes>
        <Route path='Physitech' element={<Physitech/>}/>
      </Routes>
    </div>
  )
}
