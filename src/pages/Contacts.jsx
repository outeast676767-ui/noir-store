import "../styles/contacts.css";
import { supabase } from "../lib/supabase";
import React, { useState } from "react";

function Contacts() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus("");
        const { error } = await supabase
        .from("contacts")
        .insert([formData]);
        setLoading(false);
        if (error) {
            console.error("Contact error:", error);
            setStatus("Something went wrong. Please try again.");
            return;
        }
        setStatus("MESSAGE SENT SUCCESSFULLY.");
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };
    return (
        <main className="contacts-page">

            <section className="contacts-hero">
                <span>NOIR / CONTACTS</span>

                <h1>
                    LET'S
                    <br />
                    <span>TALK.</span>
                </h1>

                <p>
                    Have a question?
                    Let's make something happen.
                </p>
            </section>
            <section className="contacts-content">
                <div className="contacts-heading">
                    <span>01 / GET IN TOUCH</span>
                    <h2>
                        LET'S MAKE
                        <br />
                        <span>CONNECTION.</span>
                    </h2>
                    <p>
                        Whether you have a question, an idea
                        or just want to say hello — we're here.
                    </p>
                </div>
                <div className="contacts-details">
                    <div className="contact-item">
                        <span>EMAIL</span>
                        <h3>hello@noir.com</h3>
                    </div>
                    <div className="contact-item">
                        <span>SOCIAL MEDIA</span>
                        <h3>INSTAGRAM</h3>
                    </div>
                    <div className="contact-item">
                        <span>LOCATION</span>
                        <h3>ONLINE STORE</h3>
                    </div>
                </div>
            </section>
            <section className="contacts-form-section">
                <div className="form-heading">
                    <span>02 / SEND A MESSAGE</span>
                    <h2>GET IN <span>TOUCH.</span></h2>
                    <p>Have something in mind? Tell us about it.</p>
                </div>
                <form className="noir-contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <input
                        type="text"
                        name="name"
                        placeholder="YOUR NAME"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        />
                        <input
                        type="email"
                        name="email"
                        placeholder="YOUR EMAIL"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        />
                    </div>
                    <input
                    type="text"
                    name="subject"
                    placeholder="SUBJECT"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    />
                    <textarea
                    name="message"
                    placeholder="YOUR MESSAGE"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? "SENDING..." : "SEND MESSAGE"}
                        <span>↗</span>
                    </button>
                    {status && <p className="form-status">{status}</p>}
                </form>
            </section>

        </main>
    );
}

export default Contacts;