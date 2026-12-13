import "./BlogOverview.css";
import { useState, useEffect } from "react";
import { getAllPosts } from "../../services/blogApi.js";
import { Link } from "react-router-dom";
import BlogForm from "../../components/BlogForm/BlogForm.jsx";


function BlogOverview() {
    const [posts, setPosts] = useState([]);
    const [refresh, setRefresh] = useState(0);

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
    }, [refresh]);


    return (
        <main className="blog-overview">

            <section className="blog-form-section">
                <h2>Nieuwe blogpost</h2>
                <BlogForm
                    onPostCreated={() => setRefresh(refresh + 1)}
                />
            </section>

            <section className="blog-list-section">
                <h2>Blogoverzicht</h2>

                <div className="blog-list">
                    {Array.isArray(posts) && posts.map((post) => (
                        <article className="blog-card" key={post.id}>
                            <h3>
                                <Link to={`/blogposts/${post.id}`}>
                                    {post.title}
                                </Link>
                            </h3>
                            <p>{post.subtitle}</p>
                        </article>
                    ))}
                </div>
            </section>

        </main>
    );

}

export default BlogOverview;
