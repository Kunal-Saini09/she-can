"use client";

import { useState } from "react";

export default function Form() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");

    const validate = () => {
        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
        ) {
            newErrors.email = "Invalid email address";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        }

        return newErrors;
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (data.success) {
                setSuccessMessage("Form submitted successfully!");

                setFormData({
                    name: "",
                    email: "",
                    message: "",
                });
            } else {
                alert(data.message);
            }
        } catch (error) {
            alert("Something went wrong");
        }
    };

    return (
        <div className="flex justify-center items-center mb-2">
            <form
                onSubmit={handleSubmit}
                className="bg-gray-200 p-8 rounded-xl shadow-gray-400 shadow-lg max-w-md w-100"
            >
                <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                    Contact Form
                </h1>


                {/* Name */}
                <div className="mb-4">
                    <label className="block mb-1 text-gray-700">Name</label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border-2 p-2 rounded border-gray-300 text-black"
                    />

                    {errors.name && (
                        <p className="text-red-500 text-sm">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div className="mb-4">
                    <label className="block mb-1 text-gray-700">Email</label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border-2 p-2 rounded border-gray-300 text-blue-400"
                    />

                    {errors.email && (
                        <p className="text-red-500 text-sm">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Message */}
                <div className="mb-4">
                    <label className="block mb-1 text-gray-700">Message</label>

                    <textarea
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full border-2 p-2 rounded border-gray-300 text-gray-700"
                    ></textarea>

                    {errors.message && (
                        <p className="text-red-500 text-sm">
                            {errors.message}
                        </p>
                    )}
                </div>

                <button type="submit" className='px-1 py-1 w-full rounded-full bg-linear-to-br from-purple-600 to-blue-500  text-white mt-3 '>
                    <span className='block bg-blue-500 text-black hover:bg-black hover:text-white rounded-full px-5 py-2'>Submit</span>
                </button>

                {successMessage && (
                    <p className="text-green-600 mt-4">
                        {successMessage}
                    </p>
                )}

            </form>
        </div>
    );
}