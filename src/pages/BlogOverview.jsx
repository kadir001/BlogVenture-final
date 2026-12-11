import { useState, useEffect } from "react";
import { getAllPosts } from "../services/blogApi.js";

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
            <h2>Blogoverzicht</h2>

            {Array.isArray(posts) && posts.map((post) => (
                <article key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.subtitle}</p>
                </article>
            ))}
        </div>
    );
}

export default BlogOverview;
