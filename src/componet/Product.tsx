import List from "./product/List";

function Product() {
    return (
        <>
        <div 
        style={{ boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", minHeight: "622px" }}
        className="flex-col bg-white w-[100%]  rounded-[15px]"
        >
            <div className="text-2xl font-semibold p-4">Product</div>
            <List />
        
        </div>
        </>
    )
}

export default Product;