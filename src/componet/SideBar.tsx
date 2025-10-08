import Chatroom  from "./sidebar/Chatroom"; 

export default function SideBar() {
  return (
    <aside className=" right-0 w-[340px] min-h-screen rounded-xl shadow-md bg-white border border-gray-200 p-6 flex flex-col gap-6 order-last mr-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <span className="font-bold text-lg">
            AI-Powered Shopping Experience
          </span>
        </div>
        <button className="text-gray-400 hover:text-gray-600 text-xl">
          &times;
        </button>
      </div>
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <span className="font-medium">Colorful patterned puffer jackets</span>
        </div>
        <div className="bg-gray-100 rounded-lg p-3 text-sm">
          <span>
            Absolutely! 🛍️ We have a variety of colorful puffer jackets with
            unique patterns...
          </span>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 text-sm">
          <span>
            I like multicolor and geometric patterns. Something stylish but
            warm.
          </span>
        </div>
        {/* More messages... */}
      </div>
      {/* Actions */}
      <div className="mt-4 flex flex-col gap-2">
        <div className="flex gap-2 flex-wrap">
          <span className="bg-gray-200 rounded-full px-3 py-1 text-xs">
            denim Jacket
          </span>
          <span className="bg-gray-200 rounded-full px-3 py-1 text-xs">
            Puffer Jacket
          </span>
          <span className="bg-gray-200 rounded-full px-3 py-1 text-xs">
            leather Jacket
          </span>
        </div>
        <Chatroom />

      </div>
    </aside>
  );
}
