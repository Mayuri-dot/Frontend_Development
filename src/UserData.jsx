function UserData({data}) {
  return (
    <>
      <h3>Name: {data.name}</h3>
      <h3>Age: {data.age}</h3>
      <h3>ID: {data.id}</h3>
    </>
  )
}

export default UserData;
