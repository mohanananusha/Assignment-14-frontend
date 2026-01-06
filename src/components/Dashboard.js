import API from "../api";

export default function Dashboard() {
  const addCustomer = async () => {
    await API.post("/customers", {
      name: "Customer One",
      email: "cust@gmail.com",
      phone: "9999999999"
    });
    alert("Customer Added");
  };

  return <button onClick={addCustomer}>Add Customer</button>;
}
