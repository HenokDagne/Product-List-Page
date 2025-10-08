function Chatroom() {
    return (
        <>
            <form className="w-full">
  <label htmlFor="chat" className="sr-only">
    Your message
  </label>
  <div className="flex items-center px-3 py-2 rounded-full bg-white border border-gray-200 shadow-sm gap-2">
    {/* Upload image button */}
    <button
      type="button"
      className="inline-flex justify-center items-center p-2 text-gray-500 rounded-full hover:bg-gray-100 hover:text-blue-600 transition"
    >
      <svg
        className="w-5 h-5"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 18"
      >
        <path
          fill="currentColor"
          d="M13 5.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0ZM7.565 7.423 4.5 14h11.518l-2.516-3.71L11 13 7.565 7.423Z"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M18 1H2a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1Z"
        />
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 5.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0ZM7.565 7.423 4.5 14h11.518l-2.516-3.71L11 13 7.565 7.423Z"
        />
      </svg>
      <span className="sr-only">Upload image</span>
    </button>
    {/* Emoji button */}
    <button
      type="button"
      className="inline-flex justify-center items-center p-2 text-gray-500 rounded-full hover:bg-gray-100 hover:text-yellow-500 transition"
    >
      <svg
        className="w-5 h-5"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13.408 7.5h.01m-6.876 0h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM4.6 11a5.5 5.5 0 0 0 10.81 0H4.6Z"
        />
      </svg>
      <span className="sr-only">Add emoji</span>
    </button>
    {/* Chat input */}
    <textarea
      id="chat"
      rows={1}
      className="block mx-2 p-2 w-full text-sm text-gray-900 bg-gray-50 rounded-full border border-gray-300 focus:ring-blue-500 focus:border-blue-500 resize-none"
      placeholder="Type your message..."
    ></textarea>
    {/* Send button */}
    <button
      type="submit"
      className="inline-flex justify-center items-center p-2 text-white bg-blue-600 rounded-full hover:bg-blue-700 transition"
    >
      <svg
        className="w-5 h-5 rotate-90"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 18 20"
      >
        <path d="m17.914 18.594-8-18a1 1 0 0 0-1.828 0l-8 18a1 1 0 0 0 1.157 1.376L8 18.281V9a1 1 0 0 1 2 0v9.281l6.758 1.689a1 1 0 0 0 1.156-1.376Z" />
      </svg>
      <span className="sr-only">Send message</span>
    </button>
  </div>
</form>
        </>
    )
}
export default Chatroom;