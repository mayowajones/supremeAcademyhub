import useAuth from "../hooks/useAuth";

function Dashboard() {

  const { user, logout } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-6">
        Student Dashboard
      </h1>

      {user ? (
        <div className="bg-secondary p-8 rounded-2xl">

          <h2 className="text-2xl mb-4">
            Welcome, {user.name}
          </h2>

          <p className="text-gray-300 mb-6">
            Manage your enrolled courses and learning progress.
          </p>

          <button
            onClick={logout}
            className="bg-red-500 px-6 py-3 rounded-lg"
          >
            Logout
          </button>

        </div>
      ) : (
        <p>No user logged in.</p>
      )}

    </div>
  );
}

export default Dashboard;