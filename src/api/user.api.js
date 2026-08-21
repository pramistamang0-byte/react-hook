import axios from "axios";
import { API_BASE_URL } from "../../config";

export async function createUser(userData){
    const res = await axios.post(`${API_BASE_URL}/users` , userData)
    return res.data
}