import UserProfile from "./components/UserProfile/index"
import './App.css'
const userDetails =[
  {
    uniqueKey:1,
    imageUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    name: "Aarav Sharma",
    role: "Frontend Developer"
  },
  {
     uniqueKey:2,
    imageUrl: "https://images.unsplash.com/photo-1502767089025-6572583495b0",
    name: "Isha Patel",
    role: "UI/UX Designer"
  },
  {
     uniqueKey:3,
    imageUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
    name: "Rohan Mehta",
    role: "Backend Engineer"
  },
  {
     uniqueKey:4,
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    name: "Saanvi Nair",
    role: "Data Analyst"
  },
  {
     uniqueKey:5,
    imageUrl: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7",
    name: "Vihaan Rao",
    role: "Full Stack Developer"
  },
  {
     uniqueKey:6,
    imageUrl: "https://images.unsplash.com/photo-1546456073-6712f79251bb",
    name: "Ananya Reddy",
    role: "Project Manager"
  },
  {
     uniqueKey:7,
    imageUrl: "https://images.unsplash.com/photo-1552058544-f2b08422138a",
    name: "Kabir Singh",
    role: "Mobile App Developer"
  },
  {
     uniqueKey:8,
    imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    name: "Meera Iyer",
    role: "AI Engineer"
  },
  {
     uniqueKey:9,
    imageUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    name: "Aditya Verma",
    role: "Cloud Architect"
  },
  {
     uniqueKey:10,
    imageUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    name: "Diya Kapoor",
    role: "Cybersecurity Specialist"
  }
]


const App = () => {
  return (
      <div>
        <h2>User Data</h2>
      <ul>
      {
        userDetails.map(eachItem =>(
          <UserProfile userDetails={eachItem} key={eachItem.uniqueKey}/>
        ))
      }
      
      </ul>
      </div>
  )
}

export default App