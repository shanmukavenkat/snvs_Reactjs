
const UserProfile = (props) => {
    const {userDetails} = props;
    const {imageUrl,name,role} = userDetails

  return (
    <>
    <li>
    <img src={imageUrl}alt="image "/>
    <h1>{name}</h1>
    <h2>{role}</h2>
     </li>
     </> 
  )
}

export default UserProfile