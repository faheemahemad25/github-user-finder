
import { FiGithub } from "react-icons/fi";
import { LuSearchX } from "react-icons/lu";
import '../styles/Home.css'
import { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
    const [search, setSearch] = useState("");
    console.log("searched user:", search);
    const [users, setUsers] = useState([])
    console.log("found users:", users);

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    users.length <= 0

    const [isSearched, setIsSearched] = useState(false); //📗🔖 L : initial show UI


    // =================== 1. getting input/Searched Item ===================
    // ---- get user data ---- 
    const handleSearch = (e) => {
        console.log(e.target.value);
        setSearch(e.target.value)
    }

    // ---- submit data ---- 
    const handleForm = (e) => {
        e.preventDefault();

        setIsSearched(true);

        getUsers(search);

        setSearch("")
    }


    // =================== 2. getting API data ===================
    const getUsers = async () => {
        try {
            setLoading(true)
            setError("")

            const response = await fetch(`https://api.github.com/search/users?q=${search}`)
            const data = await response.json();
            console.log("API data", data);
            console.log("API data items", data.items);

            // explicitly handling HTTP errors 
            if (!response.ok) {
                throw new Error(`HTTP Error ${response.status} means ${response.statusText}`)
            }

            setUsers(data.items)

        } catch (error) {
            console.log(error);

            setError(`${error}`)

        } finally {
            setLoading(false)
        }
    }


    return (
        <main>
            {/* Header */}
            <header className="header">
                <div className="container header-container ">
                    <div className="brand-logo-image-container">
                        <img
                            className="github-logo-img"
                            src="/images/github-logo-img.png"
                            alt="github-logo-image"
                            onClick={() => window.location.reload()}
                        />
                    </div>

                    <div className="brand-name-container">
                        Github User Finder
                    </div>
                </div>
            </header>


            {/* search form */}
            <section className="container section search-container">
                <form
                    className="search-form"
                    onSubmit={handleForm}
                >
                    <input
                        className="search-input"
                        type="text"
                        placeholder="Search by name or exact username"
                        name="search"
                        required
                        onChange={handleSearch}
                        value={search}
                    />

                    <button
                        className="search-btn"
                        type="submit"
                    >
                        Search
                    </button>
                </form>
            </section>


            {/* users List container */}
            <section className="container section usersList-super-container">
                <div className="usersList-container">
                    {
                        !isSearched ? (
                            /* Initial welcome state */
                            <div className="center search-time-container">
                                <FiGithub className="search-time-icon" />

                                <h2 className="search-time-title">
                                    Welcome to UserFinder
                                </h2>

                                <p className="search-time-desc">
                                    Search any GitHub user by name or exact username <br />
                                    to view profile, repositories and contribution click that particular user.
                                </p>
                            </div>

                        ) : loading ? (

                            <h1 className="center">Loading...</h1>

                        ) : error ? (

                            <h1 className="center">{error}</h1>

                        ) : users.length <= 0 ? (
                            /* Empty search results state */
                            <div className="center search-time-container">
                                <LuSearchX className="search-time-icon" />

                                <h2 className="search-time-title">
                                    User Not Found
                                </h2>

                                <p className="search-time-desc">
                                    Empty data! There is no such user <br />
                                    Try another username.
                                </p>
                            </div>

                        ) : (

                            <div>
                                <div className="total-user-count">
                                    {users.length} results
                                </div>

                                {
                                    users.map((user, id) => (
                                        <div className="card-container" key={id}>
                                            <Link
                                                to={`/profile/${user.login}`}
                                                target="_blank"
                                                className="linkElement"
                                            >
                                                <div className="card ">
                                                    <img
                                                        className="card-user-img"
                                                        src={user.avatar_url}
                                                        alt="userImg"
                                                    />

                                                    <div className="card-usertextInfo-container">
                                                        <h3 className="card-user-name">
                                                            {user.login}
                                                        </h3>

                                                        <h4 className="card-user-id">
                                                            {user.id}
                                                        </h4>
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    ))
                                }
                            </div>
                        )
                    }
                </div>
            </section>
        </main>
    )
}

export default Home;
