import { useState } from 'react';

function Form() {
    const [form, setForm] = useState({
        name: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
        alert('Data inserted well');
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            
            <form 
                onSubmit={handleSubmit} 
                className="bg-white p-8 rounded-xl shadow-md w-80"
            >
                <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
                    React Form
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter your Names"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button 
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition"
                >
                    Submit
                </button>
            </form>

        </div>
    );
}

export default Form;