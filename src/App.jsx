import { Suspense, use } from "react";

const fetchData = () => fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => res.json());





const App = () => {
  console.log(fetchData)
    const usersData = use(fetchData);
  return (
    <>
      <Suspense fallback={<h1>Users is Loading...</h1>}>
        <h2>Users: {usersData.length}</h2>
      </Suspense>
    </>
  );
};

export default App;
