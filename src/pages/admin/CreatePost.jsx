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
      <div className="form-wrapper max-w-1200px w-full mx-40 my-8 flex flex-col items-start">
        <div className="title text-start">
          <h1 className="text-[30px] font-bold">Create New Post</h1>
          <p className="create-post-text -mt-2! text-[rgba(107,114,128,1)]">
            Fill in the details to create a new blog post
          </p>
        </div>

        <form
          className="create-form max-w-4xl w-full flex items-start gap-6"
          onSubmit={handleSubmit}
        >
          <div className="text-title max-w-147.5 w-full border border-[#E5E7EB] rounded-xl mt-8">
            <div className="p-6.25 text-title">
              <label>
                <p className="text-[14px] font-medium mb-3">Post title</p>
                <input
                  className="w-full border border-[#E5E7EB] py-2.75 px-3.25 rounded-[10px]"
                  name="title"
                  type="text"
                  placeholder="Enter post title..."
                  required
                />
              </label>

              <label>
                <p className="text-[14px] font-medium mt-4">Content</p>
                <textarea
                  className="w-full h-100 border border-[#E5E7EB] rounded-[10px] py-2.25 px-3.25"
                  name="content"
                  placeholder="Write your post content here"
                  required
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-6 mt-4">
            <div className="max-w-70.5 w-full border border-[#E5E7EB] p-6 rounded-xl">
              <h1 className="text-[30px] font-semibold font-['Inter'] mb-5.25">
                Post Settings
              </h1>
              <p className="text-[14px] font-medium">Category</p>
              <select
                className="w-full border border-[#E5E7EB] rounded-xl px-2.25 py-3 mt-3 cursor-pointer"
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

            <div className="border border-[#E5E7EB] rounded-xl max-w-70.5 p-6 w-full">
              <h1 className="font-semibold text-[30px]">Featured Image</h1>
              <div className="upload-image border border-[#E5E7EB] rounded-xl mt-4 py-6 px-5 cursor-pointer">
                <input type="file" accept="image/*" name="image" />
                <>
                  <p className="text-center font-normal text-[14px] text-[#6B7280]">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-center font-normal text-[14px] text-[#6B7280]">
                    PNG, JPG or WEBP
                  </p>
                </>
              </div>
            </div>

            <div className="btns flex gap-2">
              <button
                type="submit"
                className="max-w-42.75 w-full border-none bg-[#4346EF] py-3 px-6 rounded-xl text-white text-[14px] font-medium cursor-pointer disabled:opacity-60"
              >
                Submit
              </button>
              <button
                type="button"
                className="max-w-25 py-2.5 px-6 rounded-xl border! border-[#E5E7EB]! cursor-pointer"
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
