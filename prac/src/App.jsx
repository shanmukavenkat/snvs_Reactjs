import './App.css'
import FirstComponent from './propsContainer/FirstComponent'
import FourthComponent from './propsContainer/FourthComponent'
import SecondComponent from './propsContainer/SecondComponent'
import ThirdComponent from './propsContainer/ThirdComponent'

const user = {
  name:"my name is S N V S komal",
  city:"Dubai",
  area:"Ajman"

}



function App() {

  return (
    <>
  <div className='one'>

    <FirstComponent name ={user.name}/>
    <SecondComponent city = {user.city}/>
    <ThirdComponent area = {user.area}/>
    <FourthComponent name = "name4"/>

  </div>
    </>
  )
}

export default App
