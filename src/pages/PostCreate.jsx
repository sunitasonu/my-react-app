// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { ArrowLeft, XCircle, Save } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import axios from "axios";

// const PostCreate = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
//   const [title, setTitle] = useState("");
//   const [selectedImages, setSelectedImages] = useState([]);
//   const [imageFiles, setImageFiles] = useState([]);

//   // ✅ validation errors
//   const [errors, setErrors] = useState({});

//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);

//     // ✅ Image validation
//     const validFiles = [];
//     const newErrors = {};

//     if (files.length > 3) {
//       newErrors.images = "You can upload maximum 3 images.";
//     }

//     files.forEach((file) => {
//       if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
//         newErrors.images = "Only JPG, PNG, and WEBP formats are allowed.";
//       } else if (file.size > 2 * 1024 * 1024) {
//         newErrors.images = "Each image must be smaller than 2MB.";
//       } else {
//         validFiles.push(file);
//       }
//     });

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     const fileURLs = validFiles.map((file) => URL.createObjectURL(file));
//     setSelectedImages(fileURLs);
//     setImageFiles(validFiles);
//     setErrors({});
//   };

//   const removeImage = (index) => {
//     const updatedPreview = selectedImages.filter((_, i) => i !== index);
//     const updatedFiles = imageFiles.filter((_, i) => i !== index);
//     setSelectedImages(updatedPreview);
//     setImageFiles(updatedFiles);
//   };

//   const handleSave = async () => {
//     const validationErrors = {};

//     // ✅ Title validation
//     if (!title.trim()) {
//       validationErrors.title = "Title is required.";
//     } else if (title.length < 3) {
//       validationErrors.title = "Title must be at least 3 characters.";
//     } else if (title.length > 100) {
//       validationErrors.title = "Title must not exceed 100 characters.";
//     }

//     // ✅ Image validation
//     if (imageFiles.length === 0) {
//       validationErrors.images = "Please upload at least one image.";
//     }

//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       toast({
//         title: "Validation Failed",
//         description: "Please fix the errors before submitting.",
//         variant: "destructive",
//       });
//       return;
//     }

//     const formData = new FormData();
//     formData.append("date", date);
//     formData.append("title", title);
//     imageFiles.forEach((file, index) => {
//       formData.append(`images[${index}]`, file);
//     });

//     try {
//       await axios.post("http://localhost:8000/api/posts", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       toast({
//         title: "Success",
//         description: "Post saved successfully!",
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

//   return (
//     <div className="space-y-2">
//       {/* Header */}
//       <div className="flex items-center gap-4">
//         <Button variant="ghost" onClick={() => navigate("/post")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back to Post List
//         </Button>
//         <div>
//           <h1 className="text-xl font-bold tracking-tight">Create Post</h1>
//           <p className="text-muted-foreground">Create a new Post record</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2">
//         <div className="lg:col-span-2 space-y-3">
//           <Card>
//             <CardHeader>
//               <CardTitle>Create Post</CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               {/* Date Field */}
//               <div className="space-y-2">
//                 <Label htmlFor="date">Select Date</Label>
//                 <Input
//                   id="date"
//                   type="date"
//                   value={date}
//                   onChange={(e) => setDate(e.target.value)}
//                 />
//               </div>

//               {/* Title Field */}
//               <div className="space-y-2">
//                 <Label htmlFor="title">Post Title</Label>
//                 <Input
//                   id="title"
//                   type="text"
//                   placeholder="Enter post title"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                 />
//                 {errors.title && (
//                   <p className="text-red-600 text-sm">{errors.title}</p>
//                 )}
//               </div>

//               {/* Image Upload */}
//               <div className="space-y-2">
//                 <Label htmlFor="images">Upload Images (max 3)</Label>
//                 <Input
//                   id="images"
//                   type="file"
//                   accept="image/*"
//                   multiple
//                   onChange={handleImageUpload}
//                 />
//                 {errors.images && (
//                   <p className="text-red-600 text-sm">{errors.images}</p>
//                 )}
//               </div>

//               {/* Image Previews */}
//               {selectedImages.length > 0 && (
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//                   {selectedImages.map((src, index) => (
//                     <div
//                       key={index}
//                       className="relative border rounded-md flex items-center justify-center"
//                     >
//                       <img
//                         src={src}
//                         alt={`preview-${index}`}
//                         className="w-80 h-80 object-cover rounded-md"
//                       />
//                       <button
//                         type="button"
//                         className="absolute top-2 right-2 text-red-600"
//                         onClick={() => removeImage(index)}
//                       >
//                         <XCircle className="h-6 w-6" />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}

//               {/* Save Button */}
//               <div className="pt-4">
//                 <Button onClick={handleSave} className="flex items-center gap-2">
//                   <Save className="h-4 w-4" />
//                   Save Post
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PostCreate;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { ArrowLeft, XCircle, Save } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import axios from "axios";
// import { useDropzone } from "react-dropzone";

// const PostCreate = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
//   const [title, setTitle] = useState("");
//   const [selectedImages, setSelectedImages] = useState([]);
//   const [imageFiles, setImageFiles] = useState([]);

//   // ✅ validation errors
//   const [errors, setErrors] = useState({});

//   // ✅ Dropzone file handler
//   const onDrop = (acceptedFiles) => {
//     const validFiles = [];
//     const newErrors = {};

//     if (acceptedFiles.length > 3) {
//       newErrors.images = "You can upload maximum 3 images.";
//     }

//     acceptedFiles.forEach((file) => {
//       if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
//         newErrors.images = "Only JPG, PNG, and WEBP formats are allowed.";
//       } else if (file.size > 2 * 1024 * 1024) {
//         newErrors.images = "Each image must be smaller than 2MB.";
//       } else {
//         validFiles.push(
//           Object.assign(file, {
//             preview: URL.createObjectURL(file),
//           })
//         );
//       }
//     });

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     setImageFiles(validFiles);
//     setSelectedImages(validFiles.map((f) => f.preview));
//     setErrors({});
//   };

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: { "image/*": [] },
//     multiple: true,
//   });

//   const removeImage = (index) => {
//     const updatedPreview = selectedImages.filter((_, i) => i !== index);
//     const updatedFiles = imageFiles.filter((_, i) => i !== index);
//     setSelectedImages(updatedPreview);
//     setImageFiles(updatedFiles);
//   };

//   const handleSave = async () => {
//     const validationErrors = {};

//     // ✅ Title validation
//     if (!title.trim()) {
//       validationErrors.title = "Title is required.";
//     } else if (title.length < 3) {
//       validationErrors.title = "Title must be at least 3 characters.";
//     } else if (title.length > 100) {
//       validationErrors.title = "Title must not exceed 100 characters.";
//     }

//     // ✅ Image validation
//     if (imageFiles.length === 0) {
//       validationErrors.images = "Please upload at least one image.";
//     }

//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       toast({
//         title: "Validation Failed",
//         description: "Please fix the errors before submitting.",
//         variant: "destructive",
//       });
//       return;
//     }

//     const formData = new FormData();
//     formData.append("date", date);
//     formData.append("title", title);
//     imageFiles.forEach((file, index) => {
//       formData.append(`images[${index}]`, file);
//     });

//     try {
//       await axios.post("http://localhost:8000/api/posts", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       toast({
//         title: "Success",
//         description: "Post saved successfully!",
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

//   return (
//     <div className="space-y-2">
//       {/* Header */}
//       <div className="flex items-center gap-4">
//         <Button variant="ghost" onClick={() => navigate("/post")}>
//           <ArrowLeft className="h-4 w-4 mr-2" />
//           Back to Post List
//         </Button>
//         <div>
//           <h1 className="text-xl font-bold tracking-tight">Create Post</h1>
//           <p className="text-muted-foreground">Create a new Post record</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2">
//         <div className="lg:col-span-2 space-y-3">
//           <Card>
//             <CardHeader>
//               <CardTitle>Create Post</CardTitle>
//             </CardHeader>

//             <CardContent className="space-y-4">
//               {/* Date Field */}
//               <div className="space-y-2">
//                 <Label htmlFor="date">Select Date</Label>
//                 <Input
//                   id="date"
//                   type="date"
//                   value={date}
//                   onChange={(e) => setDate(e.target.value)}
//                 />
//               </div>

//               {/* Title Field */}
//               <div className="space-y-2">
//                 <Label htmlFor="title">Post Title</Label>
//                 <Input
//                   id="title"
//                   type="text"
//                   placeholder="Enter post title"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                 />
//                 {errors.title && (
//                   <p className="text-red-600 text-sm">{errors.title}</p>
//                 )}
//               </div>

//               {/* Drag & Drop Upload */}
//               <div className="space-y-2">
//                 <Label>Upload Images (max 3)</Label>
//                 <div
//                   {...getRootProps()}
//                   className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
//                     isDragActive
//                       ? "border-blue-500 bg-blue-50"
//                       : "border-gray-300"
//                   }`}
//                 >
//                   <input {...getInputProps()} />
//                   {isDragActive ? (
//                     <p className="text-blue-600">Drop the images here...</p>
//                   ) : (
//                     <p className="text-gray-600">
//                       Drag & drop images here, or click to select
//                     </p>
//                   )}
//                 </div>
//                 {errors.images && (
//                   <p className="text-red-600 text-sm">{errors.images}</p>
//                 )}
//               </div>

//               {/* Image Previews */}
//               {selectedImages.length > 0 && (
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//                   {selectedImages.map((src, index) => (
//                     <div
//                       key={index}
//                       className="relative border rounded-md flex items-center justify-center"
//                     >
//                       <img
//                         src={src}
//                         alt={`preview-${index}`}
//                         className="w-80 h-80 object-cover rounded-md"
//                       />
//                       <button
//                         type="button"
//                         className="absolute top-2 right-2 text-red-600"
//                         onClick={() => removeImage(index)}
//                       >
//                         <XCircle className="h-6 w-6" />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}

//               {/* Save Button */}
//               <div className="pt-4">
//                 <Button onClick={handleSave} className="flex items-center gap-2">
//                   <Save className="h-4 w-4" />
//                   Save Post
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PostCreate;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, XCircle, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";
import { useDropzone } from "react-dropzone";

const PostCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [title, setTitle] = useState("");
  const [selectedImages, setSelectedImages] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);

  // ✅ validation errors
  const [errors, setErrors] = useState({});

  // ✅ Dropzone file handler (append instead of replace)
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
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          })
        );
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // ✅ Append new images, but keep max 3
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

  const handleSave = async () => {
    const validationErrors = {};

    // ✅ Title validation
    if (!title.trim()) {
      validationErrors.title = "Title is required.";
    } else if (title.length < 3) {
      validationErrors.title = "Title must be at least 3 characters.";
    } else if (title.length > 100) {
      validationErrors.title = "Title must not exceed 100 characters.";
    }

    // ✅ Image validation
    if (imageFiles.length === 0) {
      validationErrors.images = "Please upload at least one image.";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast({
        title: "Validation Failed",
        description: "Please fix the errors before submitting.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("date", date);
    formData.append("title", title);
    imageFiles.forEach((file, index) => {
      formData.append(`images[${index}]`, file);
    });

    try {
      await axios.post("http://localhost:8000/api/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast({
        title: "Success",
        description: "Post saved successfully!",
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

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => navigate("/post")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Post List
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Create Post</h1>
          <p className="text-muted-foreground">Create a new Post record</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="lg:col-span-2 space-y-3">
          <Card>
            <CardHeader>
              <CardTitle>Create Post</CardTitle>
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
                {errors.title && (
                  <p className="text-red-600 text-sm">{errors.title}</p>
                )}
              </div>

              {/* Drag & Drop Upload */}
              <div className="space-y-2">
                <Label>Upload Images (max 3)</Label>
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

              {/* Save Button */}
              <div className="pt-4">
                <Button onClick={handleSave} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Post
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PostCreate;


