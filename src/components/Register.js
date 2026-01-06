import API from "../api";

export default function Register() {
  const submit = async () => {
    await API.post("/auth/register", {
      name: "Anusha",
      email: "anusha@gmail.com",
      password: "123456"
    });
    alert("Registered");
  };

  return <button onClick={submit}>Register</button>;
}
