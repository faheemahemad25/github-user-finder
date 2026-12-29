# GitHub User Finder 🔍

A fast, responsive **React Application** that provide GitHub Users List and then Detailed profiles of individual user so you can Explore GitHub user information, view profile details, and discover repositories through GitHub's REST API.

**🔗 Live Demo:** [GitHub User Finder](https://faheemahemad25.github.io/github-user-finder/)

## Preview

![GitHub User Finder Preview](./public/images/githubuserfinder.gif)

## Features ✨

- 🔍 **User Search** – Search GitHub users by name or exact username.
- 👤 **Users List** – View List of GitHub Users.
- 👤 **User Profiles** – View detailed GitHub profile information.
- ⚡ **Loading State** – Display loading indicators while fetching API data.
- 🛡️ **Error Handling** – Handle API errors, HTTP errors, and unsuccessful requests.
- 📭 **Empty State Handling** – Display appropriate feedback when no matching users or repositories are available.
- 🔗 **Dynamic Routing** – Navigate between search results and individual user profiles using React Router.
- 📱 **Responsive Design** – Responsive interface optimized for different screen sizes.
- 🌙 **GitHub-Inspired UI** – Dark-themed interface inspired by GitHub's design system.

## Tech Stack 🛠️

- **Routing:** React Router DOM
- **Frontend:** React.js (vite)
- **Styling:** HTML5, CSS3
- **API Integration:** GitHub REST API
- **Icons:** React Icons
- **Version Control:** Git & GitHub

## API Integration 🔌

This application uses the GitHub REST API to retrieve user and repository information.

- **User Search API:** `GET /search/users?q={query}`
- **User Profile API:** `GET /users/{username}`
- **User Repositories API:** `GET /users/{username}/repos`

## Getting Started 🚀

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd github-user-finder
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

## What I Learned 📚

- Integrating third-party REST APIs into React applications.
- Fetching and managing asynchronous API data.
- Managing loading, error, and empty states.
- Implementing dynamic routing with React Router DOM.
- Working with URL parameters using `useParams()`.
- Handling conditional rendering based on API responses.
- Building reusable and responsive UI components.

## Contributor 🤝

**Faheem Ahemad**

---

*If you find this project useful, consider giving it a ⭐ on GitHub.*