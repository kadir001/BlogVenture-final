
import "./BlogForm.css";
import { useState } from "react";
import { createPost } from "../../services/blogApi.js";
import { Link } from "react-router-dom";
import Button from "../Button/Button.jsx";

function BlogForm({ onPostCreated }) {
    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        content: "",
        author: "Kadir",
        readTime: 2,
        comments: 0,
        shares: 0
    });

    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);
    const [createdPostId, setCreatedPostId] = useState(null);

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setSuccess(false);
        setError(false);

        try {
            const data = await createPost(formData);

            console.log("Blogpost succesvol toegevoegd:", data);
            setCreatedPostId(data.id);
            setSuccess(true);
            onPostCreated();

        } catch (error) {
            console.error(
                "Er is iets misgegaan:",
                error.response?.data || error
            );

            setError(true);
        }
    }

    return (
        <div className="blog-form">

            {success ? (
                <div className="form-success">
                    <p>
                        De blogpost is succesvol toegevoegd.
                    </p>
                    <p>
                        Je kunt deze hier{" "}
                        <Link to={`/blogposts/${createdPostId}`}>
                            bekijken
                        </Link>.
                    </p>
                </div>
            ) : (
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="title">Titel</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="subtitle">Subtitel</label>
                        <input
                            type="text"
                            id="subtitle"
                            name="subtitle"
                            value={formData.subtitle}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">Inhoud</label>
                        <textarea
                            id="content"
                            name="content"
                            value={formData.content}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && (
                        <p className="form-error">
                            Het toevoegen van de blogpost is mislukt.
                            Probeer het opnieuw.
                        </p>
                    )}

                    <Button type="submit">
                        Blogpost toevoegen
                    </Button>

                </form>
            )}

        </div>
    );
}

export default BlogForm;
