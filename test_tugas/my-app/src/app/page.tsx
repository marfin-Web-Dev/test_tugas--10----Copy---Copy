"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./lib/firebase";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import FlexInput from "@/components/FlexInput";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogedIn, setIsLogedIn] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    console.log("Button clicked!");
    if (!isLogedIn) {
      console.log("tolong login");
    } else {
      console.log("isLoggedIn:", isLogedIn);
    }
  };
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      console.log("Login successful:", userCred.user);

      const token = await userCred.user.getIdToken();
      console.log("JWT TOKEN:", token);

      const isValid = await checkIDToken(token);
      console.warn("Is Token valid?:", isValid);

      if (isValid) {
        setIsLogedIn(true);
        router.push("/dashboard");
      } else {
        console.error("❌ Token is not valid. Stay here.");
        setIsLogedIn(false);
        // Bisa kasih feedback ke user juga
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };
  // const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   try {
  //     const userCred = await signInWithEmailAndPassword(auth, email, password);
  //     console.log("Login successful:", userCred.user);

  //     const token = await userCred.user.getIdToken();
  //     console.log("JWT TOKEN:", token);

  //     const isValid = await checkIDToken(token);
  //     console.warn("Is Token valid?:", isValid);

  //     setIsLogedIn(true);
  //     router.push("/dashboard");
  //   } catch (error) {
  //     console.error("Login error:", error);
  //   }
  // };

  // Cek IDToken True/False
  const checkIDToken = async (idToken: string): Promise<boolean> => {
    try {
      const response = await fetch("/api/daftaruser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ IDToken: idToken }),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("🔥 Response from /api/daftaruser", result);
        return result?.success === true;
      } else {
        console.error("Response not ok:", response.status, response.statusText);
      }
    } catch (error) {
      console.error("Error Fetching:", error);
    }

    return false;
  };

  return (
    <div>
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0 bg-orange-100">
        <div className=" bg-orange-200 p-8 border border-stone-400 shadow-sm  ">
          <h2 className="text-center font-bold text-black mb-5">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-4 md:space-y-6">
            <FlexInput
              label="Email"
              className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              type="email"
              value={email}
              name="email"
              onChange={setEmail}
              id="email"
              placeholder="Input Email"
            />
            <FlexInput
              label="Password"
              className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              type="password"
              value={password}
              name="password"
              onChange={setPassword}
              id="password"
              placeholder="Input Password"
            />
            <div onClick={handleClick}>
              <Button text="Login" type="submit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
