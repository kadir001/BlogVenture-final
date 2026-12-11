import { useState, useEffect } from "react";
import { getAllPosts } from "../services/blogApi.js";
import { Link } from "react-router-dom";
import BlogForm from "../components/BlogForm.jsx";

function BlogOverview() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const data = await getAllPosts();
                console.log(data);
                setPosts(data);
            } catch (error) {
                console.error("Er is iets misgegaan:", error);
            }
        }

        fetchPosts();
    }, []);

    return (
        <div>

            <h2>Nieuwe blogpost</h2>
            <BlogForm />

            <h2>Blogoverzicht</h2>


            {Array.isArray(posts) && posts.map((post) => (
                <article key={post.id}>
                    <h3>
                        <Link to={`/blogposts/${post.id}`}>
                            {post.title}
                        </Link>
                    </h3>
                    <p>{post.subtitle}</p>
                </article>
            ))}

        </div>
    );
}

export default BlogOverview;
