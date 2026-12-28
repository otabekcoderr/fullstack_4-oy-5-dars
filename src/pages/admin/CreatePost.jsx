import { ToastContainer, toast } from "react-toastify";

function CreatePost() {
  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const postData = {
      title: formData.get("title"),
      content: formData.get("content"),
      category: formData.get("category"),
    };
    sendData(postData);
  }

  async function sendData(postData) {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("https://blogify-oquvchi.vercel.app/api/posts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });
      if (!res.ok) {
        throw new Error(`Post qo'shishda xatolik (HTTP ${res.status})`);
      }
      toast.success("Post muvaffaqiyatli qo'shildi!");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <>
      <ToastContainer position="top-center" />
      <div className="form-wrapper w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8 flex flex-col items-start">
        <div className="text-start w-full">
          <h1 className="text-[26px] sm:text-[30px] font-bold text-[#0F172A]">
            Create New Post
          </h1>
          <p className="create-post-text mt-1 text-[rgba(107,114,128,1)]">
            Fill in the details to create a new blog post
          </p>
        </div>

        <form
          className="create-form w-full flex flex-col lg:flex-row items-stretch lg:items-start gap-6 mt-6"
          onSubmit={handleSubmit}
        >
          <div className="text-title flex-1 min-w-0 w-full border border-[#E5E7EB] rounded-xl">
            <div className="p-4 sm:p-6">
              <label className="block">
                <p className="text-[14px] font-medium mb-2">Post title</p>
                <input
                  className="w-full border border-[#E5E7EB] py-2.5 px-3.5 rounded-[10px]"
                  name="title"
                  type="text"
                  placeholder="Enter post title..."
                  required
                />
              </label>

              <label className="block mt-4">
                <p className="text-[14px] font-medium mb-2">Content</p>
                <textarea
                  className="w-full h-64 sm:h-80 lg:h-96 border border-[#E5E7EB] rounded-[10px] py-2.5 px-3.5 resize-y"
                  name="content"
                  placeholder="Write your post content here"
                  required
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-6 w-full lg:w-[300px] shrink-0">
            <div className="w-full border border-[#E5E7EB] p-4 sm:p-6 rounded-xl">
              <h2 className="text-[20px] sm:text-[22px] font-semibold mb-4">
                Post Settings
              </h2>
              <p className="text-[14px] font-medium">Category</p>
              <select
                className="w-full border border-[#E5E7EB] rounded-xl px-3 py-3 mt-2 cursor-pointer"
                name="category"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Choose category
                </option>
                <option value="Technology">Technology</option>
                <option value="Productivity">Productivity</option>
                <option value="Design">Design</option>
              </select>
            </div>

            <div className="border border-[#E5E7EB] rounded-xl p-4 sm:p-6 w-full">
              <h2 className="font-semibold text-[20px] sm:text-[22px]">
                Featured Image
              </h2>
              <div className="upload-image border border-[#E5E7EB] rounded-xl mt-4 py-5 px-4 cursor-pointer">
                <input
                  className="w-full max-w-full text-sm mb-3"
                  type="file"
                  accept="image/*"
                  name="image"
                />
                <p className="text-center font-normal text-[14px] text-[#6B7280]">
                  Click to upload or drag and drop
                </p>
                <p className="text-center font-normal text-[13px] text-[#6B7280] mt-1">
                  PNG, JPG or WEBP
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                type="submit"
                className="flex-1 border-none bg-[#4346EF] py-3 px-6 rounded-xl text-white text-[14px] font-medium cursor-pointer disabled:opacity-60"
              >
                Submit
              </button>
              <button
                type="button"
                className="sm:w-auto py-3 px-6 rounded-xl border border-[#E5E7EB] cursor-pointer text-[14px]"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default CreatePost;
