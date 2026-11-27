import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { login, getCurrentUser } from "../../auth/authService";
import { useAuth } from "../../auth/AuthContext";

interface LoginForm {

    username: string;

    password: string;

}

export default function Login() {

    const navigate = useNavigate();

    const { loginUser } = useAuth();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm<LoginForm>();


    async function onSubmit(data: LoginForm) {

        try {

            setLoading(true);

            setError("");

            const tokenResponse = await login(data);

            const token = tokenResponse.access_token;

            const user = await getCurrentUser(token);

            loginUser(token, user);

            navigate("/dashboard");

        } catch {

            setError("Invalid Username or Password");

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-[#050B18]">

            <div className="w-[430px] bg-[#101B33] rounded-2xl p-10 shadow-2xl">

                <h1 className="text-4xl text-center font-bold text-blue-500">

                    ALRIMS

                </h1>

                <p className="text-center text-gray-400 mt-2">

                    AI-Powered Lunar Resource Intelligence

                </p>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="mt-8 space-y-5"

                >

                    <div>

                        <input

                            type="text"

                            placeholder="Username"

                            className="w-full p-3 rounded-lg bg-[#0B1225] border border-slate-700"

                            {...register("username", {

                                required: "Username is required"

                            })}

                        />

                        <p className="text-red-400 text-sm">

                            {errors.username?.message}

                        </p>

                    </div>

                    <div>

                        <input

                            type="password"

                            placeholder="Password"

                            className="w-full p-3 rounded-lg bg-[#0B1225] border border-slate-700"

                            {...register("password", {

                                required: "Password is required"

                            })}

                        />

                        <p className="text-red-400 text-sm">

                            {errors.password?.message}

                        </p>

                    </div>

                    {

                        error && (

                            <div className="text-red-400">

                                {error}

                            </div>

                        )

                    }

                    <button

                        disabled={loading}

                        className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-lg p-3 font-semibold"

                    >

                        {

                            loading

                                ? "Signing In..."

                                : "Sign In"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}