export default function UserProfile({ user, goBack }) {
  return (
    <div className="flex flex-col items-center p-6">
      <img
        src={user.picture}
        alt="pic"
        className="w-24 h-24 rounded-full mb-4"
      />
      <h2 className="text-xl">{user.username}</h2>
      <p className="text-gray-400">📱 {user.mobile}</p>
      <button
        className="mt-4 bg-blue-500 p-2 rounded hover:bg-blue-600"
        onClick={goBack}
      >
        Back to Dashboard
      </button>
    </div>
  );
}
