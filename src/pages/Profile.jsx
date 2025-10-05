import React, { useState, useEffect } from "react";
import { Save, User, Mail, Phone, MapPin, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

const Profile = () => {
  const userId = localStorage.getItem("userId"); // store this at login
  const token = localStorage.getItem("token");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    mobileNo: "",
    position: "",
    status: "active",
    address: "",
    bio: "",
  });

  const [password, setPassword] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  // 🔹 Axios instance with token
  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // 🔹 Fetch user on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/user/${userId}`);
        if (res.data.success) {
          setProfile({
            name: res.data.user.full_name,
            email: res.data.user.email_id,
            mobileNo: res.data.user.mobile_no,
            position: res.data.user.role,
            status: res.data.user.status,
            address: res.data.user.postal_address,
            bio: res.data.user.bio || "",
          });
        }
      } catch (err) {
        toast.error("Failed to fetch user details");
      }
    };
    fetchUser();
  }, [userId]);

  // 🔹 Update Profile
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        fullName: profile.name,
        emailId: profile.email,
        mobileNo: profile.mobileNo,
        position: profile.position,
        status: profile.status,
        address: profile.address,
      };
      const res = await api.put(`/user/update/${userId}`, payload);
      if (res.data.success) {
        toast.success("Profile updated successfully");
      }
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  // 🔹 Change Password
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        currentPassword: password.current,
        newPassword: password.new,
        newPassword_confirmation: password.confirm,
      };
      const res = await api.post("/user/change-password", payload);
      if (res.data.success) {
        toast.success("Password changed successfully");
        setPassword({ current: "", new: "", confirm: "" });
      }
    } catch (err) {
      toast.error(
        err.response?.data?.result || "Failed to change password"
      );
    }
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-right" />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
          <p className="text-gray-600">
            Manage your account information and preferences
          </p>
        </div>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        {/* 🔹 Profile Info Tab */}
        <TabsContent value="profile">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Picture</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <Avatar className="h-32 w-32">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="Profile" />
                  <AvatarFallback className="text-2xl">U</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm">
                  <Camera className="h-4 w-4 mr-2" />
                  Change Photo
                </Button>
              </CardContent>
            </Card>

            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={profile.name}
                          onChange={(e) =>
                            setProfile({ ...profile, name: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profile.email}
                          onChange={(e) =>
                            setProfile({ ...profile, email: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="mobile">Mobile</Label>
                        <Input
                          id="mobile"
                          value={profile.mobileNo}
                          onChange={(e) =>
                            setProfile({ ...profile, mobileNo: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="position">Role</Label>
                        <Input
                          id="position"
                          value={profile.position}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              position: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="status">Status</Label>
                        <Input
                          id="status"
                          value={profile.status}
                          onChange={(e) =>
                            setProfile({ ...profile, status: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Textarea
                        id="address"
                        rows={3}
                        value={profile.address}
                        onChange={(e) =>
                          setProfile({ ...profile, address: e.target.value })
                        }
                      />
                    </div>
                    <Button type="submit">
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* 🔹 Account Tab */}
        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={password.current}
                    onChange={(e) =>
                      setPassword({ ...password, current: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={password.new}
                    onChange={(e) =>
                      setPassword({ ...password, new: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={password.confirm}
                    onChange={(e) =>
                      setPassword({ ...password, confirm: e.target.value })
                    }
                  />
                </div>
                <Button type="submit">Update Password</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;
