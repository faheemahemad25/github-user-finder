import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../styles/Profile.css"

import { IoMenuOutline } from "react-icons/io5";
import { CiSettings } from "react-icons/ci";
import { CiSquarePlus } from "react-icons/ci";
import { CiBellOn } from "react-icons/ci";


const Profile = () => {
    const urlDataAsObj = useParams() // this useParams() method get data from url.
    console.log(urlDataAsObj);
    console.log(urlDataAsObj.id);

    const searchedUser = urlDataAsObj.id;

    const [user, setUser] = useState({})
    const [userRepos, setUserRepos] = useState([])


    const [userLoading, setUserLoading] = useState(false)
    const [userError, setUserError] = useState("")
    // users.length <= 0;    No need length bcz error come as 404 so error state tackle it.

    const [reposLoading, setReposLoading] = useState(false)
    const [reposError, setReposError] = useState("")


    // =================== 1. getting User Personal Info API  ===================
    const getUserPersInfo = async () => {
        try {
            setUserLoading(true)
            setUserError("")

            const response = await fetch(`https://api.github.com/users/${searchedUser}`)
            const data = await response.json();
            console.log("User info API data", data);

            
            // explicitly handling HTTP errors 
            if (!response.ok) {
                if(response.status === 404){
                    throw new Error("User not Found. this user not exist. Try another user.")
                }
                throw new Error(`HTTP Error ${response.status} means ${response.statusText}`)
            }

            setUser(data);

        } catch (error) {

            setUserError(`${error}`)

        } finally {
            setUserLoading(false)
        }
    }

    // =================== 2. getting User Repos Info API  ===================
    const getUserReposInfo = async () => {
        try {
            setReposLoading(true)
            setReposError("")

            const response = await fetch(`https://api.github.com/users/${searchedUser}/repos?sort=created&direction=desc`)
            const data = await response.json();
            console.log("User Repos API data", data);

            // explicitly handling HTTP errors 
            if (!response.ok) {
                if(response.status === 404){
                    throw new Error("User not Found. that's why their repo also not exist. Try another user.")
                }
                throw new Error(`HTTP Error ${response.status} means ${response.statusText}`)
            }

            setUserRepos(data);

        } catch (error) {

            setReposError(`${error}`)

        } finally {
            setReposLoading(false)
        }
    }

    useEffect(() => {
        getUserPersInfo();
        getUserReposInfo();
    }, [])



    return (
        <main>
            {/* Header section */}
            <header className="header-profile">
                {/* 1 */}
                <div className="header-brand-container  justify-center  ">
                    <IoMenuOutline className="icon-style" />
                    <picture className="brand-logo-image-container">
                        <img
                            className="github-logo-img"
                            src={`/github-user-finder/images/github-logo-img.png`}
                            alt="github-logo-image"
                            onClick={() => window.location.reload()}
                        />
                    </picture>
                    <p className="header-username">
                        {user.login}
                    </p>
                </div>

                {/* 2 */}
                <div className="header-search-container  justify-center  ">
                    <input className="search-input-profile" type="text" placeholder="Type to Search" name="search" />
                </div>

                {/* 3 */}
                <div className="header-actions-container  justify-center  ">
                    <CiSettings className="icon-style" />
                    <CiSquarePlus className="icon-style" />
                    <CiBellOn className="icon-style" />
                    <img
                        className="profile-user-login-img"
                        src={user.avatar_url}
                        alt="userImg"
                    />
                </div>
            </header>

            {/* Navigation section */}
            <section className="navigation-container">
                <div className="icon-container active">
                    <img
                        src={`/github-user-finder/images/action-navigation-images/Overview.png`}
                        alt="overviewIcon"
                        className="icon-img"
                    />
                    <p className="icon-text">Overview</p>
                </div>
                <div className="icon-container ">
                    <img
                        src={`/github-user-finder/images/action-navigation-images/Repositories.png`}
                        alt="repositories"
                        className="icon-img"
                    />
                    <p className="icon-text">Repositories</p>
                    <p className="chip">{user.public_repos}</p>
                </div>
                <div className="icon-container ">
                    <img
                        src={`/github-user-finder/images/action-navigation-images/Projects.png`}
                        alt="repositories"
                        className="icon-img"
                    />
                    <p className="icon-text">Projects</p>
                </div>
                <div className="icon-container ">
                    <img
                        src={`/github-user-finder/images/action-navigation-images/Packages.png`}
                        alt="repositories"
                        className="icon-img"
                    />
                    <p className="icon-text">Packages</p>
                </div>
                <div className="icon-container ">
                    <img
                        src={`/github-user-finder/images/action-navigation-images/Stars.png`}
                        alt="repositories"
                        className="icon-img"
                    />
                    <p className="icon-text">Stars</p>
                </div>
            </section>

            {/* User INFO and REPOS section */}
            <section className="user-section container section">
                {/* Left column */}
                <div className="user-super-container left-column">
                    {
                        userLoading ? (
                            <h1>Loading..</h1>
                        ) : userError ? (
                            <h1>{userError}</h1>
                        ) : (
                            <div className="user-info-container">
                                <div className="user-img-name-container">
                                    <picture className="user-image-container">
                                        <img
                                            className="user-logo-img"
                                            src={user.avatar_url}
                                            alt="user-logo-image"
                                        />
                                    </picture>
                                    <div>
                                        <h1 className="user-full-name">
                                            {user.name}
                                        </h1>
                                        <h2 className="user-username">
                                            {user.login}
                                        </h2>
                                    </div>
                                </div>
                                <button className="follow-btn">
                                    Follow
                                </button>
                                <p className="user-bio">
                                    {user.bio}
                                </p>
                                <div className="flex">
                                    <img
                                        src={`/github-user-finder/images/user-info-images/followers-following.png`}
                                        alt="overviewIcon"
                                        className="icon-img"
                                    />
                                    <div className="icon-text followers-following-text-space">
                                        <span>{user.followers}</span>
                                        <span className="followers-following-text">followers</span>
                                    </div>
                                    &bull;
                                    <div className="icon-text followers-following-text-space">
                                        <span>{user.following}</span>
                                        <span className="followers-following-text">following</span>
                                    </div>
                                </div>
                                {user.company && (
                                    <div className="flex">
                                        <img
                                            src={`/github-user-finder/images/user-info-images/company.png`}
                                            alt="companyIcon"
                                            className="icon-img"
                                        />
                                        <p className="icon-text">{user.company}</p>
                                    </div>
                                )}
                                {user.location && (
                                    <div className="flex">
                                        <img
                                            src={`/github-user-finder/images/user-info-images/location.png`}
                                            alt="locationIcon"
                                            className="icon-img"
                                        />
                                        <p className="icon-text">{user.location}</p>
                                    </div>
                                )}
                                {user.email && (
                                    <div className="flex">
                                        <img
                                            src={`/github-user-finder/images/user-info-images/email.png`}
                                            alt="emailIcon"
                                            className="icon-img"
                                        />
                                        <p className="icon-text">{user.email}</p>
                                    </div>
                                )}
                                {user.blog && (
                                    <div className="flex">
                                        <img
                                            src={`/github-user-finder/images/user-info-images/link.png`}
                                            alt="websiteLinkIcon"
                                            className="icon-img"
                                        />
                                        <a
                                            href={user.blog}
                                            target="_blank"
                                            className="socialLink"
                                        >
                                            <p className="icon-text">{user.blog}</p>
                                        </a>
                                    </div>
                                )}
                                {user.linkedin_username && (
                                    <div className="flex">
                                        <img
                                            src={`/github-user-finder/images/user-info-images/linkedin.png`}
                                            alt="linkedinIcon"
                                            className="icon-img"
                                        />
                                        <p className="icon-text">{user.linkedin_username}</p>
                                    </div>
                                )}
                                {user.twitter_username && (
                                    <div className="flex">
                                        <img
                                            src={`/github-user-finder/images/user-info-images/x.png`}
                                            alt="XIcon"
                                            className="icon-img"
                                        />
                                        <a
                                            href={`https://x.com/${user.twitter_username}`}
                                            target="_blank"
                                            className="socialLink"
                                        >
                                            <p className="icon-text">{user.twitter_username}</p>
                                        </a>
                                    </div>
                                )}

                            </div>
                        )
                    }
                </div>

                {/* Right column */}
                <div className="repos-super-container right-column">
                    <div className="repo-title ">
                        <p>Repositories</p>
                    </div>
                    {
                        reposLoading ? (
                            <h1>Loading..</h1>
                        ) : reposError ? (
                            <h1>{reposError}</h1>
                        ) : (
                            <div className="repos-container ">
                                {
                                    userRepos.map((repo) => (
                                        <div key={repo.id} className="repo-card">
                                            <div className="repo-card-header">
                                                <img
                                                    src={`/github-user-finder/images/action-navigation-images/Repositories.png`}
                                                    alt="overviewIcon"
                                                    className="icon-img"
                                                />
                                                <h2 className="repo-name">{repo.name}</h2>
                                                <p className="chip chip-public">Public</p>
                                            </div>
                                            <p className="respo-des">{repo.description}</p>
                                            <div className="repo-card-footer">
                                                <span className="repo-language">{repo.language}</span>
                                                <div className="repo-icon-container">
                                                    <img
                                                        src={`/github-user-finder/images/action-navigation-images/Stars.png`}
                                                        alt="overviewIcon"
                                                        className="repo-icon-img"
                                                    />
                                                    <p className="repo-icon-text">{repo.stargazers_count}</p>
                                                </div>
                                                <div className="repo-icon-container">
                                                    <img
                                                        src={`/github-user-finder/images/user-info-images/fork.png`}
                                                        alt="overviewIcon"
                                                        className="repo-icon-img"
                                                    />
                                                    <p className="repo-icon-text">{repo.forks}</p>
                                                </div>
                                            </div>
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

export default Profile;