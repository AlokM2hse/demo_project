import React, { useState } from "react";
import backgroundImage from "@/assets/m2hse-logo.svg";
import { validateLogin } from "@/controllers/authController/validateLogin";
import { toast } from "sonner";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { paths } from "../../models/data/drwerItems";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../store/services/authServices";
import { CircularProgress } from "@mui/material";


const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const navigate = useNavigate()
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch();
    const { isLoading } = useSelector((state) => state.auth);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateLogin(formData);
        if (Object.keys(validationErrors).length > 0) {
            const firstError = Object.values(validationErrors)[0];
            toast.error(firstError);
            setErrors(validationErrors);
            return;
        }
        try {
            await dispatch(login(formData)).unwrap();
            navigate(paths.dashboard);
        } catch (err) {
        toast.error(err || "Login failed. Please try again.");

        }

    };

    return (
        <section className="relative flex items-center justify-center min-h-screen bg-[#05396c46] p-5">
            <div
                className="absolute inset-0 z-0 bg-no-repeat bg-center bg-contain opacity-10"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            ></div>

            <div className="relative z-10 w-full max-w-md p-8 space-y-6 bg-white/50 backdrop-blur-md rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-center text-[#05396C]">
                    Welcome Back
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[#05396C]"
                        >
                            Email Address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 mt-1 text-[#05396C] bg-transparent border rounded-md focus:outline-none focus:ring-2 focus:ring-[#05396C] ${errors.email ? "border-red-500" : "border-gray-400"
                                }`}
                            placeholder="m2hse@email.com"
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-[#05396C]"
                        >
                            Password
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 mt-1 pr-10 text-[#05396C] bg-transparent border rounded-md focus:outline-none focus:ring-2 focus:ring-[#05396C] ${errors.password ? "border-red-500" : "border-gray-400"
                                    }`}
                                placeholder="123456"
                            />
                            <span
                                className="absolute inset-y-0 right-3 top-1 flex items-center cursor-pointer text-gray-500 hover:text-[#05396C]"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                            </span>
                        </div>
                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full px-4 py-2 font-bold text-white bg-[#05396C] cursor-pointer rounded-md hover:bg-[#05396cf0] transition duration-300 ease-in-out"
                        >
                            {isLoading ? <CircularProgress size={16} color="white" /> : "Login"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default LoginPage;
