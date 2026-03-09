import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-container">
        <h1>Welcome To MyPage</h1>

        <p>Learn Programming Courses Easily</p>

        <Link to="/courses">
            <button>View Courses</button>
        </Link>
    </div>
  )
}

export default Home
