import Header from "./components/Header"
import Content from "./components/Content.jsx";
import {Footer} from "./components/Footer.jsx";
import './App.css';
import {useState} from "react";

function App() {
    const refUsers = [
        {firstName: "Guillaume", lastName: "CVR", age: 19, department: "Savoie"},
        {firstName: "John", lastName: "Doe", age: 45, department: "Savoie"},
        {firstName: "Jane", lastName: "Doe", age: 43, department: "Savoie"},
        {firstName: "Lucie", lastName: "Doe", age: 19, department: "Savoie"},
        {firstName: "Marc", lastName: "Doe", age: 7, department: "Savoie"},
    ]

    const [users, setUsers] = useState(refUsers)
    const [firstName, setFirstName] = useState("")

    function handleSubmit(e) {
        e.preventDefault();

        const form = new FormData(e.target);
        const newUser = {
            firstName: form.get("firstName"),
            lastName: form.get("lastName"),
            age: form.get("age"),
            department: form.get("department"),
        }

        setUsers([...users, newUser])
    }

    return (
        <>
            <Header/>
            {firstName.length > 0 ? (
                // Si firstName.length > 0 = true
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Bienvenue {firstName}</h2>
            ) : (
                // Si firstName.length > 0 = false
                <h2 className="text-2xl font-bold text-center text-gray-500 mb-6">Aucun prénom</h2>
            )}

            <form
                onSubmit={handleSubmit}
                className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 mb-8"
            >
                <div className="mb-4">
                    <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-2">Prénom</label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                </div>

                <div className="mb-4">
                    <label htmlFor="lastName" className="block text-gray-700 font-semibold mb-2">Nom</label>
                    <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="age" className="block text-gray-700 font-semibold mb-2">Âge</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="department" className="block text-gray-700 font-semibold mb-2">Département</label>
                    <input
                        type="text"
                        id="department"
                        name="department"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg">
                    Ajouter
                </button>
            </form>


            <div className="flex flex-wrap gap-4 p-4">
                {users.map((user, index) => (
                    <Content
                        key={index}
                        firstName={user.firstName}
                        lastName={user.lastName}
                        age={user.age}
                        department={user.department}
                    />
                ))}
            </div>
            <Footer/>
        </>
    )
}

export default App
