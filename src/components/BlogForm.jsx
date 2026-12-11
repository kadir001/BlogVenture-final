
import { useState } from "react";

function BlogForm() {
    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        content: ""
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        console.log(formData);
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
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

            <div>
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

            <div>
                <label htmlFor="content">Inhoud</label>
                <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    required
                />
            </div>

            <button type="submit">Blogpost toevoegen</button>
        </form>
    );
}

export default BlogForm;
