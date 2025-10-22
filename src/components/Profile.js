const Profile = () => {

    const auth = localStorage.getItem('user');
    const username = JSON.parse(auth).name;
    return (
        <div>
            <h1>Welcome {username}</h1>
        </div>
      );
}
  
export default Profile;