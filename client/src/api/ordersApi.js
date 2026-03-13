import API from './api.js';

const getProducts = async () => {
    try {
        const res = await API.get("/orders");
        return res.data;
    } catch (err) {
        console.error(err);
        return [];
    }
};

export default getProducts;