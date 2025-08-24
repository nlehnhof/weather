import { useState } from "react";
import "./Contact.css";

function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: ""});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Form Submitted!\n\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
        setFormData({ name: "", email: "", message: ""});
    };

    return (
        <div className = "contact-container">
            <div className = "contact-form">
            <h1> Contact Us </h1>
            <form onSubmit={handleSubmit} className="contact-form">
                <label>
                    Name:
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </label>
                <label>
                Email:
                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </label>

                <label>
                Message:
                <textarea name="message" value={formData.message} onChange={handleChange} required />
                </label>

            <button type="submit">Send</button>
          </form>
          </div>
        </div>
    );
}

export default Contact;