import React, { useState } from 'react'


const UserProfileCard = ({ user, theme, actions }) => {
  return (
    <div
      className={`
        rounded-xl p-4 shadow
        ${theme.backgroundColor}
        ${theme.textColor}
      `}
    >
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div
          className={`
            w-20 h-20 flex items-center justify-center
            rounded-full text-3xl
            ${theme.avatarBg}
          `}
        >
          {user.avatar}
        </div>

        <div>
          <h2 className="font-semibold text-lg">{user.name}</h2>
          <p className="text-sm opacity-80">{user.email}</p>

          <div className="flex gap-2 mt-2">
            <span
              className={`text-xs px-2 py-1 rounded ${theme.badgeBg}`}
            >
              {user.role}
            </span>
            <span
              className={`text-xs px-2 py-1 rounded ${theme.badgeBg}`}
            >
              {user.status}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-between text-center mt-4">
        {
          Object.entries(user.stats).map(([key,value]) => (
            <div>
             <h3 className="font-bold">{value}</h3>
            <p className="text-xs capitalize">{key}</p>
            </div>
          ))
        }
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={actions.primary.onClick}
          className={`flex-1 py-2 rounded text-sm ${actions.primary.className}`}
        >
          {actions.primary.label}
        </button>
        <button
          onClick={actions.secondary.onClick}
          className={`flex-1 py-2 rounded text-sm ${actions.secondary.className}`}
        >
          {actions.secondary.label}
        </button>
      </div>
    </div>
  );
};

  const users = [
    {
      user: {
        name: "Alice Johnson",
        email: "alice@example.com",
        avatar: "👩‍💼",
        role: "Admin",
        status: "Active",
        stats: {
          posts: 145,
          followers: 2834,
          following: 421,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from-purple-100 to-blue-100",
        textColor: "text-gray-800",
        avatarBg: "bg-purple-300",
        badgeBg: "bg-purple-200",
      },
      actions: {
        primary: {
          label: "View Profile",
          onClick: () => setMessage("Viewing Alice's profile"),
          className: "bg-purple-500 text-white hover:bg-purple-600",
        },
        secondary: {
          label: "Message",
          onClick: () => setMessage("Opening message to Alice"),
          className: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        },
      },
    },
    {
      user: {
        name: "Bob Smith",
        email: "bob@example.com",
        avatar: "👨‍💻",
        role: "Developer",
        status: "Online",
        stats: {
          projects: 28,
          commits: 1523,
          reviews: 89,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from-green-100 to-teal-100",
        textColor: "text-gray-800",
        avatarBg: "bg-green-300",
        badgeBg: "bg-green-200",
      },
      actions: {
        primary: {
          label: "View Profile",
          onClick: () => setMessage("Viewing Bob's profile"),
          className: "bg-green-500 text-white hover:bg-green-600",
        },
        secondary: {
          label: "Collaborate",
          onClick: () => setMessage("Starting collaboration with Bob"),
          className: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        },
      },
    },
      {
      user: {
        name: "Alice Johnson",
        email: "alice@example.com",
        avatar: "👩‍💼",
        role: "Admin",
        status: "Active",
        stats: {
          posts: 145,
          followers: 2834,
          following: 421,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from-purple-100 to-blue-100",
        textColor: "text-gray-800",
        avatarBg: "bg-purple-300",
        badgeBg: "bg-purple-200",
      },
      actions: {
        primary: {
          label: "View Profile",
          onClick: () => setMessage("Viewing Alice's profile"),
          className: "bg-purple-500 text-white hover:bg-purple-600",
        },
        secondary: {
          label: "Message",
          onClick: () => setMessage("Opening message to Alice"),
          className: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        },
      },
    },
  ];



const ComplexProps = () => {
  const [message,setMessage] = useState('')

  console.log(message ,'messgee')
  return (
  <div className=" w-full bg-white rounded-lg  ">
  <div className=" flex-wrap  flex w-full sm:w1/2 md:w-1/3  gap-2  ">
  {users.map((userData, index) => (
    <div
      key={index}
      className="">
      <UserProfileCard {...userData}  />
    </div>
  ))}
</div>

</div>

  )
}

export default ComplexProps
