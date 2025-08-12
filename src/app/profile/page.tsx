"use client";
import Link from "next/link";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
    const router = useRouter()
    const [data, setData] = useState("nothing")
    const logout = async () => {
        try {
            await axios.get('/api/users/logout')
            toast.success("Logout successfully")
            router.push("/login")
        } catch (error: any) {
            console.log(error.message)
            toast.error(error.message)
        }
    }

    const getUserDetails = async() => {
        const res = await axios.get("/api/users/me")
        console.log(res.data)
        setData(res.data.data._id)
    }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <h1 className="text-2xl">Profile Page</h1>
      <h2 className="padding rounded bg-green-500 p-1">
        {data === "nothing" ? "Nothing" : <Link href={`/profile/${data}`}>{data}</Link>}
      </h2>
      <br />
      <button 
        className="rounded bg-blue-500 text-white font-bold py-2 px-4 hover:bg-blue-700"
        onClick={logout}
        >
        Logout
      </button>
           <br />
       <button 
        className="rounded bg-green-700 text-white font-bold py-2 px-4 hover:bg-green-900"
        onClick={getUserDetails}
        >
        Get user details
      </button>
    </div>
  );
}
