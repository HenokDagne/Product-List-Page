import NavBar from "./componet/Navbar";
import SideBar from "./componet/SideBar";
import Product from "./componet/Product";
function App() {
  return (
    <div>
      <NavBar />
      <div className="flex gap-[10px] mt-[10px]">
        <SideBar />
        <main className="flex-1 bg-[#f2f3f7] pl-6">
          {/* Main content goes here */}
          <Product />
          
        </main>
      </div>
    </div>
  );
}

export default App;
