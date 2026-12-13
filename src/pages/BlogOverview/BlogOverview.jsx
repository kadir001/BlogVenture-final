import "./BlogOverview.css";
import { useState, useEffect } from "react";
import { getAllPosts } from "../../services/blogApi.js";
import { Link } from "react-router-dom";
import BlogForm from "../../components/BlogForm/BlogForm.jsx";


function BlogOverview() {
    const [posts, setPosts] = useState([]);
    const [refresh, setRefresh] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchPosts() {
            try {
                setLoading(true);
                setError("");

                const data = await getAllPosts();
                setPosts(data);
            } catch (error) {
                console.error("Er is iets misgegaan:", error);
                setError("Het ophalen van de blogberichten is mislukt.");
            } finally {
                setLoading(false);
            }
        }

        fetchPosts();
    }, [refresh]);


    return (
        <main className="blog-overview" id="blog-overview">

            <section className="blog-form-section">
                <h2>Nieuwe blogpost</h2>

                <BlogForm
                    onPostCreated={() => setRefresh(refresh + 1)}
                />
            </section>

            <section className="blog-list-section">
                <h2>Blogoverzicht</h2>

                {loading && (
                    <p className="loading-message">
                        Blogberichten laden...
                    </p>
                )}

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                {!loading && !error && posts.length === 0 && (
                    <p className="empty-message">
                        Er zijn nog geen blogberichten.
                    </p>
                )}

                {!loading && !error && posts.length > 0 && (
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
                )}
            </section>

        </main>
    );

}

export default BlogOverview;
