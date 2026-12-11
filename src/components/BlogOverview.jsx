import { useState, useEffect } from "react";
import { getAllPosts } from "../services/blogApi";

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