const handleSubmit = async () => {
  const token = localStorage.getItem("token");

  await fetch("http://localhost:5000/users/profile", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(profileData)
  });

  alert("Profile updated ✅");
};