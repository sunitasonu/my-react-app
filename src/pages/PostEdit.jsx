// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardFooter,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft, Save, Printer, XCircle } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import axios from "axios";

// const PostEdit = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [date, setDate] = useState("");
//   const [title, setTitle] = useState("");
//   const [selectedImages, setSelectedImages] = useState([]);
//   const [imageFiles, setImageFiles] = useState([]);

//   // ✅ Load existing post (async/await)
//   useEffect(() => {
//     const fetchPost = async () => {
//       try {
//         const res = await axios.get(`http://localhost:8000/api/posts/${id}`);
//         setDate(res.data.date || "");
//         setTitle(res.data.title || "");
//         if (res.data.images) {
//           setSelectedImages(
//             res.data.images.map((img) => `http://localhost:8000/storage/${img}`)
//           );
//         }
//       } catch (err) {
//         toast({
//           title: "Error",
//           description: "Failed to fetch post data",
//           variant: "destructive",
//         });
//       }
//     };

//     fetchPost();
//   }, [id, toast]);

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files).slice(0, 3);
//     const fileURLs = files.map((file) => URL.createObjectURL(file));
//     setSelectedImages(fileURLs);
//     setImageFiles(files);
//   };

//   const removeImage = (index) => {
//     const updatedPreview = selectedImages.filter((_, i) => i !== index);
//     const updatedFiles = imageFiles.filter((_, i) => i !== index);
//     setSelectedImages(updatedPreview);
//     setImageFiles(updatedFiles);
//   };

//   // const handleUpdate = async () => {
//   //   if (!title) {
//   //     toast({
//   //       title: "Missing fields",
//   //       description: "Please enter a post title.",
//   //       variant: "destructive",
//   //     });
//   //     return;
//   //   }

//   //   const formData = new FormData();
//   //   formData.append("date", date);
//   //   formData.append("title", title);
//   //   imageFiles.forEach((file, index) => {
//   //     formData.append(`images[${index}]`, file);
//   //   });
//   //   formData.append("_method", "PUT"); // ✅ Laravel expects this for update

//   //   try {
//   //     await axios.post(`http://localhost:8000/api/posts/${id}`, formData, {
//   //       headers: { "Content-Type": "multipart/form-data" },
//   //     });

//   //     toast({
//   //       title: "Success",
//   //       description: "Post updated successfully!",
//   //     });
//   //     navigate("/aavak");
//   //   } catch (err) {
//   //     toast({
//   //       title: "Error",
//   //       description: err.response?.data?.message || err.message,
//   //       variant: "destructive",
//   //     });
//   //   }
//   // };

//   const handleUpdate = async () => {
//     if (!title) {
//       toast({
//         title: "Missing fields",
//         description: "Please enter a post title.",
//         variant: "destructive",
//       });
//       return;
//     }

//     const formData = new FormData();
//     formData.append("date", date);
//     formData.append("title", title);

//     // 👇 if no old images left, tell backend to replace
//     if (selectedImages.length === imageFiles.length) {
//       formData.append("replace_images", "1");
//     }

//     imageFiles.forEach((file, index) => {
//       formData.append(`images[${index}]`, file);
//     });

//     formData.append("_method", "PUT");

//     try {
//       await axios.post(`http://localhost:8000/api/posts/${id}`, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       toast({
//         title: "Success",
//         description: "Post updated successfully!",
//       });
//       navigate("/post");
//     } catch (err) {
//       toast({
//         title: "Error",
//         description: err.response?.data?.message || err.message,
//         variant: "destructive",
//       });
//     }
//   };



//   const handleClearForm = () => {
//     setDate("");
//     setTitle("");
//     setSelectedImages([]);
//     setImageFiles([]);
//   };

//   return (
//     <div className="space-y-3">
//       <div className="flex items-center gap-4">
//         <Button variant="ghost" onClick={() => navigate("/post")}>
//           <ArrowLeft className="h-4 w-4 mr-2" /> Back to List
//         </Button>
//         <div>
//           <h1 className="text-xl font-bold tracking-tight">Edit Post</h1>
//           <p className="text-muted-foreground">Update your post details</p>
//         </div>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>Edit Post</CardTitle>
//         </CardHeader>

//         <CardContent className="space-y-4">
//           {/* Date Field */}
//           <div className="space-y-2">
//             <Label htmlFor="date">Select Date</Label>
//             <Input
//               id="date"
//               type="date"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//             />
//           </div>

//           {/* Title Field */}
//           <div className="space-y-2">
//             <Label htmlFor="title">Post Title</Label>
//             <Input
//               id="title"
//               type="text"
//               placeholder="Enter post title"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//             />
//           </div>

//           {/* Image Upload */}
//           <div className="space-y-2">
//             <Label htmlFor="images">Upload New Images (max 3)</Label>
//             <Input
//               id="images"
//               type="file"
//               accept="image/*"
//               multiple
//               onChange={handleImageUpload}
//             />
//           </div>

//           {/* Image Previews */}
//           {selectedImages.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//               {selectedImages.map((src, index) => (
//                 <div
//                   key={index}
//                   className="relative border rounded-md flex items-center justify-center"
//                 >
//                   <img
//                     src={src}
//                     alt={`preview-${index}`}
//                     className="w-80 h-80 object-cover rounded-md"
//                   />
//                   <button
//                     type="button"
//                     className="absolute top-2 right-2 text-red-600"
//                     onClick={() => removeImage(index)}
//                   >
//                     <XCircle className="h-6 w-6" />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </CardContent>

//         <CardFooter className="flex justify-center gap-4">
//           <Button
//             variant="outline"
//             className="text-red-600 border-red-600 hover:bg-red-50"
//             onClick={handleClearForm}
//           >
//             <XCircle className="h-4 w-4 mr-2" />
//             Clear
//           </Button>

//           <Button
//             onClick={handleUpdate}
//             className="bg-blue-600 text-white hover:bg-blue-700"
//           >
//             <Save className="h-4 w-4 mr-2" />
//             Update Post
//           </Button>

//           <Button
//             variant="outline"
//             className="border-blue-600 text-blue-600 hover:bg-blue-50"
//             onClick={handleUpdate}
//           >
//             <Printer className="h-4 w-4 mr-2" />
//             Update & Print
//           </Button>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// };

// export default PostEdit;



import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, Printer, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import { useDropzone } from "react-dropzone";

const PostEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [date, setDate] = useState("");
  const [title, setTitle] = useState("");
  const [selectedImages, setSelectedImages] = useState([]); // previews
  const [imageFiles, setImageFiles] = useState([]); // actual files
  const [errors, setErrors] = useState({});

  // ✅ Load existing post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/posts/${id}`);
        setDate(res.data.date || "");
        setTitle(res.data.title || "");
        if (res.data.images) {
          setSelectedImages(
            res.data.images.map((img) => `http://localhost:8000/storage/${img}`)
          );
        }
      } catch (err) {
        toast({
          title: "Error",
          description: "Failed to fetch post data",
          variant: "destructive",
        });
      }
    };

    fetchPost();
  }, [id, toast]);

  // ✅ Drag & drop upload handler
  const onDrop = (acceptedFiles) => {
    const validFiles = [];
    const newErrors = {};

    const totalFiles = [...imageFiles, ...acceptedFiles];
    if (totalFiles.length > 3) {
      newErrors.images = "You can upload maximum 3 images.";
    }

    acceptedFiles.forEach((file) => {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        newErrors.images = "Only JPG, PNG, and WEBP formats are allowed.";
      } else if (file.size > 2 * 1024 * 1024) {
        newErrors.images = "Each image must be smaller than 2MB.";
      } else {
        validFiles.push(
          Object.assign(file, { preview: URL.createObjectURL(file) })
        );
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const updatedFiles = [...imageFiles, ...validFiles].slice(0, 3);
    const updatedPreviews = [
      ...selectedImages,
      ...validFiles.map((f) => f.preview),
    ].slice(0, 3);

    setImageFiles(updatedFiles);
    setSelectedImages(updatedPreviews);
    setErrors({});
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: true,
  });

  // ✅ Remove image
  const removeImage = (index) => {
    const updatedPreview = selectedImages.filter((_, i) => i !== index);
    const updatedFiles = imageFiles.filter((_, i) => i !== index);
    setSelectedImages(updatedPreview);
    setImageFiles(updatedFiles);
  };

  const handleUpdate = async () => {
    if (!title) {
      toast({
        title: "Missing fields",
        description: "Please enter a post title.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("date", date);
    formData.append("title", title);

    // if only new files present (no old ones), replace
    if (selectedImages.length === imageFiles.length) {
      formData.append("replace_images", "1");
    }

    imageFiles.forEach((file, index) => {
      formData.append(`images[${index}]`, file);
    });

    formData.append("_method", "PUT");

    try {
      await axios.post(`http://localhost:8000/api/posts/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast({
        title: "Success",
        description: "Post updated successfully!",
      });
      navigate("/post");
    } catch (err) {
      toast({
        title: "Error",
        description: err.response?.data?.message || err.message,
        variant: "destructive",
      });
    }
  };

  const handleClearForm = () => {
    setDate("");
    setTitle("");
    setSelectedImages([]);
    setImageFiles([]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate("/post")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to List
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Edit Post</h1>
          <p className="text-muted-foreground">Update your post details</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Edit Post</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Date Field */}
          <div className="space-y-2">
            <Label htmlFor="date">Select Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Title Field */}
          <div className="space-y-2">
            <Label htmlFor="title">Post Title</Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Drag & Drop Upload */}
          <div className="space-y-2">
            <Label>Upload New Images (max 3)</Label>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
                isDragActive
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-300"
              }`}
            >
              <input {...getInputProps()} />
              {isDragActive ? (
                <p className="text-blue-600">Drop the images here...</p>
              ) : (
                <p className="text-gray-600">
                  Drag & drop images here, or click to select
                </p>
              )}
            </div>
            {errors.images && (
              <p className="text-red-600 text-sm">{errors.images}</p>
            )}
          </div>

          {/* Image Previews */}
          {selectedImages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {selectedImages.map((src, index) => (
                <div
                  key={index}
                  className="relative border rounded-md flex items-center justify-center"
                >
                  <img
                    src={src}
                    alt={`preview-${index}`}
                    className="w-80 h-80 object-cover rounded-md"
                  />
                  <button
                    type="button"
                    className="absolute top-2 right-2 text-red-600"
                    onClick={() => removeImage(index)}
                  >
                    <XCircle className="h-6 w-6" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex justify-center gap-4">
          <Button
            variant="outline"
            className="text-red-600 border-red-600 hover:bg-red-50"
            onClick={handleClearForm}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Clear
          </Button>

          <Button
            onClick={handleUpdate}
            className="bg-blue-600 text-white hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Update Post
          </Button>

          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
            onClick={handleUpdate}
          >
            <Printer className="h-4 w-4 mr-2" />
            Update & Print
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PostEdit;
