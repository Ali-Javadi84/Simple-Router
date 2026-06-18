import { useLocation } from "react-router-dom"

export default function Contact() {

  const queryString = useLocation().search
  const QueryParams = new URLSearchParams(queryString)
  const name = QueryParams.get('name')

  return (
    <div>
      {name && <h2>Hello {name} Contact us here...</h2>}
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempore ut, repudiandae facilis doloremque dolore iure omnis, dicta veniam doloribus natus architecto tenetur labore enim perferendis? Ducimus aut explicabo similique.</p>
    </div>
  )
}
