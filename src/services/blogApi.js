
import axios from "axios";

const endpoint = "https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts";
const projectId = "fa0f33b9-160d-4433-a9ac-013d6ed9f4d7";

const config = {
    headers: {
        "novi-education-project-id": projectId
    }
};

export async function getAllPosts() {
    const response = await axios.get(endpoint, config);
    return response.data;
}

export async function getPostById(id) {
    const response = await axios.get(`${endpoint}/${id}`, config);
    return response.data;
}

export async function deletePost(id) {
    const response = await axios.delete(`${endpoint}/${id}`, config);
    return response.data;
}

export async function updatePost(id, updatedPost) {
    const response = await axios.put(
        `${endpoint}/${id}`,
        updatedPost,
        config
    );

    return response.data;
}

export async function createPost(newPost) {
    const response = await axios.post(
        endpoint,
        newPost,
        config
    );

    return response.data;
}