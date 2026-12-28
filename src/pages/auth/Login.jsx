import { Link } from "react-router-dom";
import siteLogo from "../../assets/image/Link.svg";
import RightImage from "../../assets/image/authRightImage.jpg";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";

function Login() {
  function acceptData(e) {
    e.preventDefault();
    let formdata = new FormData(e.target);
    let Formdata = {
      login: formdata.get("login"),
      password: formdata.get("password"),
    };
    submitData(Formdata);
  }

  let navigate = useNavigate();

  async function submitData(obj) {
    try {
      let res = await fetch(
        "https://blogify-oquvchi.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${obj}`,
          },

          body: JSON.stringify(obj),
        },
      );
      if (res.ok) {
        let data = await res.json();
        toast.dismiss();
        navigate("/admin");
        localStorage.setItem("token", data.token);
      } else {
        toast.error("Login yoki parol noto'g'ri!");
      }
    } catch {
      toast.error("Tizimda xatolik yuz berdi");
    }
  }

  return (
    <>
      <section className="flex flex-col lg:flex-row min-h-screen">
        <ToastContainer position="top-center"></ToastContainer>
        <div className="left-login w-full lg:w-1/2 min-h-screen lg:min-h-0 py-10 px-4 sm:px-6 md:px-12 flex flex-col items-center justify-center">
          <div className="w-full max-w-md flex gap-6 sm:gap-8 flex-col">
            <Link to="/">
              <img
                className="text-[12px] w-24 font-medium text-start"
                src={siteLogo}
                alt="site logo"
              />
            </Link>

            <p className="cursor-pointer text-sm text-[#374151] hover:text-[#4F46E5]">
              <Link to="/">{"<- Back to Home"}</Link>
            </p>

            <form onSubmit={acceptData}>
              <div className="form">
                <h2 className="text-[30px] font-bold">Welcome Back</h2>
                <p className="text-base font-normal leading-6 text-[rgb(107,114,128)] !mb-6">
                  Enter your credentials to access your account
                </p>

                <label className="flex flex-col gap-3">
                  <p className=" text-[14px] font-medium">Email</p>
                  <input
                    className="!p-3 rounded-[10px] border border-solid border-[rgb(229,231,235,1)]"
                    type="text"
                    placeholder="name@example.com"
                    name="login"
                  />
                </label>

                <label className="flex flex-col gap-3 !mt-4">
                  <p className=" text-[14px] font-medium">Password</p>
                  <input
                    className="!p-3 rounded-[10px] border border-solid border-[rgb(229,231,235,1)]"
                    type="password"
                    placeholder="•••••••••"
                    name="password"
                  />
                </label>

                <button className="w-full !py-3 !px-8 bg-[rgb(67,70,239,1)] !mt-4 rounded-xl text-white !mb-6 cursor-pointer">
                  Login
                </button>
                <p className="text-[14] font-normal text-[rgba(107,114,128,1)] text-center">
                  Don't have an account?{" "}
                  <span className="text-[rgba(67,70,239,1)] hover:underline">
                    <Link to="/signup">Sign up</Link>
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>

        <div className="hidden lg:flex lg:w-1/2 min-h-screen items-center justify-center px-12 xl:px-20 bg-linear-to-r from-[#F2F1FE] to-[rgba(247,241,253,1)]">
          <div className="flex flex-col items-center max-w-[576px] w-full">
            <img
              className="login-picture w-full max-w-[520px] h-auto rounded-[16px] object-cover"
              src={RightImage}
              alt="right Image"
            />
            <h1 className="!mt-8 text-[30px] font-bold text-center">
              Start Your Journey
            </h1>
            <p className="login-p-text mt-2 text-[18px] font-normal text-[rgba(107,114,128,1)]">
              Join thousands of creators sharing their stories on Blogify
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export default Login;
