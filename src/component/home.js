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
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="Enter your Names"
                value={form.name}
                onChange={handleChange}
            />
            <br /><br />

            <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
            />
            <br /><br />

            <button type="submit">Submit</button>
        </form>
    );
}

export default Form;