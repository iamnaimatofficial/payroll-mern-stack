import {
	Card,
	Input,
	Button,
	Typography,
	Spinner,
} from "@material-tailwind/react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLoginMutation } from "../../query/services/usersApi";
import { setCredentials } from "../../query/slices/authSlice";
import toast from "react-hot-toast";

const SignInForm = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const emailRef = useRef();
	const passwordRef = useRef();

	const { userInfo } = useSelector((state) => state.auth);
	const [login, { isLoading, isSuccess }] = useLoginMutation();

	const { search } = useLocation();
	const sp = new URLSearchParams(search);
	const redirect = sp.get("redirect") || "/";

	useEffect(() => {
		if (userInfo) {
			navigate(redirect);
		}

		if (isSuccess) {
			navigate("/");
		}
	}, [isSuccess, navigate, redirect, userInfo]);

	const handleLogin = (e) => {
		e.preventDefault();
		try {
			const email = emailRef.current.value;
			const password = passwordRef.current.value;

			const res = login({ email, password }).unwrap();
			console.log(res)
			dispatch(setCredentials({ ...res }));
		} catch (err) {
			console.log(err?.data?.message);
			toast.error(err?.data?.message || err.error, {
				position: toast.POSITION.TOP_CENTER,
			});
		}
		e.preventDefault();
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-100">
			<div className="bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-md">
				<div
					className="bg-cover bg-center h-40 flex items-center justify-center"
					style={{
						backgroundImage: "url(https://via.placeholder.com/600x200)",
					}}
				>
					<h2 className="text-2xl font-bold text-white">SIGN IN</h2>
				</div>
				<form onSubmit={handleLogin} className="p-6">
					<div className="mb-4">
						<label
							className="block text-gray-700 text-sm font-bold mb-2"
							htmlFor="email"
						>
							Email
						</label>
						<input
							ref={emailRef}
							type="email"
							id="email"
							placeholder="Enter email"
							className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
							required
						/>
					</div>
					<div className="mb-4">
						<label
							className="block text-gray-700 text-sm font-bold mb-2"
							htmlFor="password"
						>
							Password
						</label>
						<input
							ref={passwordRef}
							type="password"
							id="password"
							placeholder="Enter password"
							className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
							required
						/>
					</div>
					<div className="flex items-center justify-between mb-4">
						<div>
							<input type="checkbox" id="rememberMe" className="mr-2" />
							<label htmlFor="rememberMe" className="text-sm text-gray-600">
								Remember me
							</label>
						</div>
						<Link to="/forgot-password" className="text-sm text-green-500">
							Forgot Password?
						</Link>
					</div>
					<button
						type="submit"
						className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition duration-200"
					>
						{isLoading ? <span>Loading...</span> : <span>Login</span>}
					</button>
				</form>
			</div>
		</div>
	);
};

export default SignInForm;
