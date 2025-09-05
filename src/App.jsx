import './App.css'
import Name from './components/name'
import Age from './components/age'
import Location from './components/location'
import array from './components/users'
function App() {
  return (
    <>
    <div className='app'>
    { array.map((user) => (
      <div className='user' >
       
      <Name name={user.name} pic={user.profilePic}/>
      <Age age={user.age}/>
      <Location location={user.location}/>
        </div>
      ))}
      </div>
    </>
  )
}

export default App
