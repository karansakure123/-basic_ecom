import API from "./api.js";

const getProducts = async () => {
    await API.get("/products").then(res => {
        res.data
        return res.data;
    }).catch(err => {
        console.error(err);
    })
}

export default getProducts;