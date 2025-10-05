// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { Link, useNavigate } from "react-router-dom";
// import { Eye, EyeOff, User, Lock } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { motion } from "framer-motion";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";

// const formSchema = z.object({
//   email: z.string().email("Enter a valid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
// });

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const form = useForm({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//   });

//   // const onSubmit = async (values) => {
//   //   setIsLoading(true);
//   //   try {
//   //     const res = await axios.post("http://localhost:8000/api/login", values, {
//   //       headers: { "Content-Type": "application/json" },
//   //     });

//   //     // Assuming API returns token + user info
//   //     const { token, user } = res.data;
//   //     localStorage.setItem("authToken", token);
//   //     localStorage.setItem("user", JSON.stringify({
//   //     id: user.id,
//   //     name: user.name,
//   //     email: user.email,
//   //     mobileNo: user.mobileNo,
//   //     position: user.position,
//   //     address: user.address
//   //   }));

//   //     // Save token in localStorage (for authentication)
    
//   //     // localStorage.setItem("user", JSON.stringify(user));
//   //     // Example after login success
       

//   //     toast.success("Login successful!");
//   //     navigate("/dashboard"); // redirect after login
//   //   } catch (err) {
//   //     toast.error(err.response?.data?.message || "Invalid login credentials");
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   const onSubmit = async (values) => {
//     setIsLoading(true);
//     try {
//       const res = await axios.post("http://localhost:8000/api/login", values, {
//         headers: { "Content-Type": "application/json" },
//       });

//       if (res.data.success) {
//         const { result } = res.data;
//         const { token, id, name, email, mobileNo, position, address } = result;

//         localStorage.setItem("authToken", token);
//         localStorage.setItem("user", JSON.stringify({
//           id,
//           name,
//           email,
//           mobileNo,
//           position,
//           address
//         }));

//         toast.success("Login successful!");
//         navigate("/dashboard");
//       } else {
//         toast.error(res.data.msg || "Invalid login credentials");
//       }

//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Something went wrong");
//     } finally {
//       setIsLoading(false);
//     }
//   };



//   return (
//     <div
//       className="min-h-screen w-full flex items-center justify-center bg-slate-100 p-4"
//       style={{
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       <Toaster />
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="bg-white/95 rounded-xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden "
//       >
//         {/* Left Info Panel */}
//         <div className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col justify-center items-center">
//           <img
//             src="/logo.png"
//             alt="Logo"
//             className="h-16 w-16 rounded-full mb-6"
//           />
//           <h2 className="text-3xl font-bold mb-2">Welcome</h2>
//           <p className="text-center text-sm leading-relaxed max-w-xs">
//             Empower your business with smarter tools. We help you grow and scale
//             with confidence.
//           </p>
//         </div>

//         {/* Right Login Panel */}
//         <div
//           className="w-full md:w-1/2 p-8 bg-gradient-to-br from-blue-100 to-blue-300 flex-col justify-center items-center"
//           style={{ borderColor: "#ccc" }}
//         >
//           <Card>
//             <CardHeader className="text-center">
//               <CardTitle className="text-2xl font-bold text-gray-800">
//                 Login
//               </CardTitle>
//               <CardDescription className="text-gray-500">
//                 Access your account securely
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <form
//                 onSubmit={form.handleSubmit(onSubmit)}
//                 className="space-y-4"
//               >
//                 {/* Email */}
//                 <div className="relative">
//                   <label className="block mb-1 text-sm font-medium text-gray-700">
//                     Email
//                   </label>
//                   <div className="relative">
//                     <Input
//                       placeholder="Enter your email"
//                       {...form.register("email")}
//                       className="w-full pl-10"
//                     />
//                     <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                   </div>
//                   {form.formState.errors.email && (
//                     <p className="text-red-500 text-sm mt-1">
//                       {form.formState.errors.email.message}
//                     </p>
//                   )}
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="block mb-1 text-sm font-medium text-gray-700">
//                     Password
//                   </label>
//                   <div className="relative">
//                     <Input
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Enter your password"
//                       {...form.register("password")}
//                       className="w-full pl-10 pr-10"
//                     />
//                     <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="sm"
//                       className="absolute right-0 top-0 h-full px-3 text-gray-600"
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </Button>
//                   </div>
//                   {form.formState.errors.password && (
//                     <p className="text-red-500 text-sm mt-1">
//                       {form.formState.errors.password.message}
//                     </p>
//                   )}
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Signing in..." : "Log In"}
//                 </Button>
//               </form>

//               <div className="mt-4 text-center text-sm text-gray-500">
//                 {/* <Link
//                   to="/forgot-password"
//                   className="hover:underline text-blue-600"
//                 >
//                   Forgot your password?
//                 </Link> */}
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Login;






// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { useNavigate } from "react-router-dom";
// import { Eye, EyeOff, User, Lock } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { motion } from "framer-motion";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";

// const formSchema = z.object({
//   email: z.string().email("Enter a valid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
// });

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [posts, setPosts] = useState([]);
//   const navigate = useNavigate();

//   const form = useForm({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//   });

//   // Fetch 3 latest posts for welcome panel
//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         const res = await axios.get("http://localhost:8000/api/posts");
//         if (res.status === 200) {
//           setPosts(res.data.slice(0, 3)); // take only 3 latest posts
//         }
//       } catch (err) {
//         console.error("Failed to fetch posts:", err);
//       }
//     };
//     fetchPosts();
//   }, []);

//   const onSubmit = async (values) => {
//     setIsLoading(true);
//     try {
//       const res = await axios.post("http://localhost:8000/api/login", values, {
//         headers: { "Content-Type": "application/json" },
//       });

//       if (res.data.success) {
//         const { result } = res.data;
//         const { token, id, name, email, mobileNo, position, address } = result;

//         localStorage.setItem("authToken", token);
//         localStorage.setItem(
//           "user",
//           JSON.stringify({ id, name, email, mobileNo, position, address })
//         );

//         toast.success("Login successful!");
//         navigate("/dashboard");
//       } else {
//         toast.error(res.data.msg || "Invalid login credentials");
//       }
//     } catch (err) {
//       toast.error(err.response?.data?.msg || "Something went wrong");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen w-full flex items-center justify-center bg-slate-100 p-4"
//       style={{
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       <Toaster />
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="bg-white/95 rounded-xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden "
//       >
//         {/* Left Info Panel */}
//         <div className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col justify-center items-center">
//           <img
//             src="/logo.png"
//             alt="Logo"
//             className="h-16 w-16 rounded-full mb-6"
//           />
//           <h2 className="text-3xl font-bold mb-2">Welcome</h2>
//           <p className="text-center text-sm leading-relaxed max-w-xs">
//             Empower your business with smarter tools. We help you grow and scale
//             with confidence.
//           </p>

//           {/* Recent 3 Images */}
//           <div className="mt-6 flex space-x-3">
//             {posts.map((post) => (
//               <img
//                 key={post.id}
//                 src={post.images} // ensure your Post model has 'image' field
//                 alt="Recent Post"
//                 className="w-24 h-24 object-cover rounded-lg shadow-md"
//               />
//             ))}
//           </div>
//         </div>

//         {/* Right Login Panel */}
//         <div
//           className="w-full md:w-1/2 p-8 bg-gradient-to-br from-blue-100 to-blue-300 flex-col justify-center items-center"
//           style={{ borderColor: "#ccc" }}
//         >
//           <Card>
//             <CardHeader className="text-center">
//               <CardTitle className="text-2xl font-bold text-gray-800">
//                 Login
//               </CardTitle>
//               <CardDescription className="text-gray-500">
//                 Access your account securely
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
//                 {/* Email */}
//                 <div className="relative">
//                   <label className="block mb-1 text-sm font-medium text-gray-700">
//                     Email
//                   </label>
//                   <div className="relative">
//                     <Input
//                       placeholder="Enter your email"
//                       {...form.register("email")}
//                       className="w-full pl-10"
//                     />
//                     <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                   </div>
//                   {form.formState.errors.email && (
//                     <p className="text-red-500 text-sm mt-1">
//                       {form.formState.errors.email.message}
//                     </p>
//                   )}
//                 </div>

//                 {/* Password */}
//                 <div>
//                   <label className="block mb-1 text-sm font-medium text-gray-700">
//                     Password
//                   </label>
//                   <div className="relative">
//                     <Input
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Enter your password"
//                       {...form.register("password")}
//                       className="w-full pl-10 pr-10"
//                     />
//                     <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//                     <Button
//                       type="button"
//                       variant="ghost"
//                       size="sm"
//                       className="absolute right-0 top-0 h-full px-3 text-gray-600"
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                     </Button>
//                   </div>
//                   {form.formState.errors.password && (
//                     <p className="text-red-500 text-sm mt-1">
//                       {form.formState.errors.password.message}
//                     </p>
//                   )}
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? "Signing in..." : "Log In"}
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// export default Login;






import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { motion } from "framer-motion";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const formSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Fetch latest posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/posts");
        setPosts(res.data.slice(0, 3)); // Only take the latest 3
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      }
    };
    fetchPosts();
  }, []);

  const onSubmit = async (values) => {
    setIsLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/api/login", values, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.data.success) {
        const { result } = res.data;
        const { token, id, name, email, mobileNo, position, address } = result;

        localStorage.setItem("authToken", token);
        localStorage.setItem(
          "user",
          JSON.stringify({ id, name, email, mobileNo, position, address })
        );

        toast.success("Login successful!");
        navigate("/dashboard");
      } else {
        toast.error(res.data.msg || "Invalid login credentials");
      }
    } catch (err) {
      toast.error(err.response?.data?.msg || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-100 p-4">
      <Toaster />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/95 rounded-xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row overflow-hidden"
      >
        {/* Left Info Panel */}
        <div className="hidden md:flex w-full md:w-1/2 bg-gradient-to-br from-blue-700 to-blue-900 text-white p-10 flex-col justify-center items-center">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-16 w-16 rounded-full mb-6"
          />
          <h2 className="text-3xl font-bold mb-2">Welcome</h2>
          {/* <p className="text-center text-sm leading-relaxed max-w-xs mb-4">
            Empower your business with smarter tools. We help you grow and scale
            with confidence.
          </p> */}

          {/* Latest Posts Images */}
          {/* <div className="flex space-x-3">
            {posts.map((post) => (
              <img
                key={post.id}
                src={`http://localhost:8000/storage/${post.images[0]}`}
                alt="Recent Post"
                className="h-24 w-24 object-cover rounded"
              />
            ))}
          </div> */}

          <div className="flex space-x-4 mt-5">
          {posts.length > 0 && posts[0].images.map((img, index) => (
            <img
              key={index}
              src={`http://localhost:8000/storage/${img}`}
              alt={`Post image ${index + 1}`}
              className="h-40 w-24 object-cover rounded"
            />
          ))}
        </div>


        </div>

        {/* Right Login Panel */}
        <div
          className="w-full md:w-1/2 p-8 bg-gradient-to-br from-blue-100 to-blue-300 flex-col justify-center items-center"
        >
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-800">
                Login
              </CardTitle>
              <CardDescription className="text-gray-500">
                Access your account securely
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                {/* Email */}
                <div className="relative">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="relative">
                    <Input
                      placeholder="Enter your email"
                      {...form.register("email")}
                      className="w-full pl-10"
                    />
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  </div>
                  {form.formState.errors.email && (
                    <p className="text-red-500 text-sm mt-1">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      {...form.register("password")}
                      className="w-full pl-10 pr-10"
                    />
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 text-gray-600"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  {form.formState.errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Log In"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;

