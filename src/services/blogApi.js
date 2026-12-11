export async function deletePost(id) {
    const response = await axios.delete(`${endpoint}/${id}`, config);
    return response.data;
}