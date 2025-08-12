import img1 from "../images/images (1).jpeg";
import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../Components/ProductsCard";
import Products from "../Components/Products";

function Home() {
    //logic render API products
    const [data, setData] = useState([]);

    const getProducts = async () => {
        const response = await axios.get("https://fakestoreapi.com/products");
        // console.log(response.data);
        setData(response.data);
    };

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <>
           <div className="flex items-center justify-around px-8 mt-32">
             {/* Qaybta qoraalka */}
            <div className="">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    Best Place For Shopping <br /> In Your Area
                </h1>
                <p className="text-gray-600 mb-6">
                    We got you everything that you need. Visit us <br /> anywhere and anytime.
                </p>
                <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition">
                    Explore More
                </button>
            </div>

            {/* Qaybta sawirka */}
            <div className="mt-10">
                <img
                    src={img1}
                    alt="Shopping Place"
                    className="w-full rounded-lg shadow-lg"
                />
            </div>
           </div>

            <div className="flex items-center justify-center w-full h-96 mt-32">
                <div className="flex flex-row flex-wrap justify-center gap-2 w-[1250px] h-96 ">
                {
                        data.map((item) => (
                        <ProductCard 
                        key={item.id}
                        title={item.title}
                        ImageURL={item.image}     
                        price={item.price}
                        />
                    ))        
                }
                </div>
            </div>

            <Products />

        </>
    );
}

export default Home;
