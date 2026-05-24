import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [passwordArray, setPasswordArray] = useState([]);

  const [form, setform] = useState({
    site: "",
    username: "",
    password: "",
  });

  useEffect(() => {
    const passwords = localStorage.getItem("passwords");
    if (passwords) setPasswordArray(JSON.parse(passwords));
  }, []);

  const saveToStorage = (data) => {
    localStorage.setItem("passwords", JSON.stringify(data));
  };

  const handelChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const savePassword = () => {
    if (!form.site || !form.username || !form.password) {
      return toast.error("Please fill all the fields");
    }

    const newEntry = { ...form, id: uuidv4() };
    const updated = [...passwordArray, newEntry];

    setPasswordArray(updated);
    saveToStorage(updated);

    setform({
      site: "",
      username: "",
      password: "",
    });

    toast.success("Password saved successfully!");
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const goToSite = (site) => {
    const url = site.startsWith("http") ? site : `https://${site}`;
    window.open(url, "_blank");
  };

  const deletePassword = (id) => {
    if (!confirm("Are you sure you want to delete this password?")) {
      return toast("Deletion cancelled");
    }

    const updated = passwordArray.filter((item) => item.id !== id);

    setPasswordArray(updated);
    saveToStorage(updated);

    toast.success("Password deleted successfully!");
  };

  const editPassword = (id) => {
    const selected = passwordArray.find((item) => item.id === id);
    const updated = passwordArray.filter((item) => item.id !== id);

    setform(selected);
    setPasswordArray(updated);
    saveToStorage(updated);
  };

  return (
    <>
      {/* background */}
      <div className="fixed inset-0 -z-10 min-h-screen min-w-full px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      {/* main container */}
      <div className="bg-purple-800/20 mx-auto w-full px-0.5 text-white md:mycontainer md:w-3/4 backdrop-blur-xl min-h-[calc(100vh-6rem)]">
        <h1 className="font-bold text-center">
          <span className="text-6xl text-yellow-300">&#123;</span>
          <span className="text-2xl">key</span>
          <span className="text-4xl text-slate-400">SAFE</span>
          <span className="text-6xl text-yellow-300">&#125;</span>
        </h1>

        <p className="text-yellow-400 text-lg text-center">
          Your personal password manager
        </p>

        {/* form */}
        <div className="text-white flex flex-col p-4 gap-8 items-center">
          <input
            value={form.site}
            name="site"
            type="text"
            placeholder="Enter website URL"
            onChange={handelChange}
            className="rounded-full border border-yellow-400 w-full px-4 py-1"
          />

          <div className="flex flex-col md:flex-row w-full gap-8 justify-between">
            <input
              value={form.username}
              name="username"
              type="text"
              placeholder="Enter username"
              onChange={handelChange}
              className="rounded-full border border-yellow-400 w-full px-4 py-1"
            />

            <div className="relative w-full">
              <input
                value={form.password}
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                onChange={handelChange}
                className="rounded-full border border-yellow-400 w-full px-4 pr-10 py-1"
              />

              <span
                className="absolute right-2 top-1.5 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                <img
                  src={
                    showPassword
                      ? "/icons/visibility_off.png"
                      : "/icons/visibility.png"
                  }
                  alt="Toggle password visibility"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="save-btn flex gap-2 justify-center items-center bg-amber-100 rounded-full px-6 py-1 text-violet-950 w-fit hover:bg-amber-200 border-2 hover:scale-105 transition-all border-yellow-400 cursor-pointer"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              target=".save-btn"
              trigger="hover"
              colors="primary:#320a5c"
            ></lord-icon>

            <span className="font-bold">Save Password</span>
          </button>
        </div>

        {/* passwords */}
        <div className="w-full">
          <h2 className="font-bold text-2xl py-2 text-center">
            Stored Passwords
          </h2>

          {passwordArray.length === 0 ? (
            <div>
              <p className="text-center text-3xl font-bold text-yellow-400">
                No passwords to show!
              </p>

              <div className="flex justify-center">
                <lord-icon
                  src="https://cdn.lordicon.com/yfxqzclt.json"
                  trigger="hover"
                  colors="primary:#ffffff"
                  style={{ width: "250px", height: "250px" }}
                ></lord-icon>
              </div>
            </div>
          ) : (
            <div className="overflow-y-auto max-h-[45vh]">
              <table className="table-fixed w-full rounded-xl overflow-hidden text-[12px] sm:text-sm md:text-base">
                <thead className="bg-yellow-400 text-violet-950">
                  <tr>
                    <th className="w-[30%] px-1 py-2 sm:px-2">Website</th>
                    <th className="w-[26%] px-1 py-2 sm:px-2">Username</th>
                    <th className="w-[26%] px-1 py-2 sm:px-2">Password</th>
                    <th className="w-[18%] px-1 py-2 sm:px-2">Actions</th>
                  </tr>
                </thead>

                <tbody className="bg-yellow-50 text-black">
                  {passwordArray.map((item) => (
                    <tr key={item.id}>
                      <td className="border border-purple-300 px-1 py-2 sm:px-2">
                        <div className="flex min-w-0 items-center justify-between gap-1 sm:gap-2">
                          <a
                            href={
                              item.site.startsWith("http")
                                ? item.site
                                : `https://${item.site}`
                            }
                            target="_blank"
                            className="min-w-0 flex-1 truncate text-left"
                          >
                            {item.site}
                          </a>

                          <div
                            className="shrink-0 cursor-pointer"
                            onClick={() => goToSite(item.site)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/zllgguxq.json"
                              trigger="hover"
                              style={{
                                width: "20px",
                                height: "20px",
                                paddingTop: "2px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="border border-purple-300 px-1 py-2 sm:px-2">
                        <div className="flex min-w-0 items-center justify-between gap-1 sm:gap-2">
                          <span className="min-w-0 flex-1 truncate text-left">
                            {item.username}
                          </span>

                          <div
                            className="shrink-0 cursor-pointer"
                            onClick={() => copyToClipboard(item.username)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                              style={{
                                width: "20px",
                                height: "20px",
                                paddingTop: "2px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="border border-purple-300 px-1 py-2 sm:px-2">
                        <div className="flex min-w-0 items-center justify-between gap-1 sm:gap-2">
                          <span className="min-w-0 flex-1 truncate text-left">
                            {item.password}
                          </span>

                          <div
                            className="cursor-pointer"
                            onClick={() => copyToClipboard(item.password)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/xuoapdes.json"
                              trigger="hover"
                              style={{
                                width: "20px",
                                height: "20px",
                                paddingTop: "2px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>

                      <td className="border border-purple-300 px-1 py-2 sm:px-2">
                        <div className="flex gap-1 md:gap-2 justify-around">
                          <span
                            className="cursor-pointer"
                            onClick={() => editPassword(item.id)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/exymduqj.json"
                              trigger="hover"
                              state="hover-line"
                              stroke="bold"
                              colors="primary:#121331,secondary:#000000"
                              style={{ width: "20px", height: "20px" }}
                            ></lord-icon>
                          </span>

                          <span
                            className="cursor-pointer"
                            onClick={() => deletePassword(item.id)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/jzinekkv.json"
                              trigger="hover"
                              stroke="bold"
                              colors="primary:#121331,secondary:#000000"
                              style={{ width: "20px", height: "20px" }}
                            ></lord-icon>
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;