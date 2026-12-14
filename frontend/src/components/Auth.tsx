import { SignupInput } from "@tested-demo/honoapp";
import { ChangeEvent, FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, errorMessage } from "../lib/api";

export const Auth = ({ type }: { type: "signup" | "signin" }) => {
  const navigate = useNavigate();
  const [postInputs, setPostInputs] = useState<SignupInput>({
    name: "",
    username: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function sendRequest(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const response = await api.post(`/user/${type}`, postInputs);
      localStorage.setItem("token", response.data);
      navigate("/blogs");
    } catch (error) {
      setError(errorMessage(error));
      setPending(false);
    }
  }
  return (
    <div className="h-screen flex justify-center flex-col">
      <div className="flex justify-center">
        <div className="text-xl font-bold">
          {type === "signup" ? "Create an account " : "Login"}
        </div>
      </div>
      <div className="flex justify-center text-slate-400">
        {type === "signup" ? "Already have an account?" : " Create an account?"}
        <Link
          className="pl-1 underline"
          to={type === "signin" ? "/signup" : "/signin"}
        >
          {type === "signin" ? "Signup" : "Login"}
        </Link>
      </div>
      <form className="w-full max-w-md mx-auto px-6" onSubmit={sendRequest}>
        {type === "signup" ? (
          <LabeledInput
            label="Name"
            placeholder="John Doe"
            onChange={(e) => {
              setPostInputs((c) => ({
                ...c,
                name: e.target.value,
              }));
            }}
          />
        ) : null}
        <LabeledInput
          label="Email"
          type="email"
          placeholder="johndoe@mail.com"
          onChange={(e) => {
            setPostInputs((c) => ({
              ...c,
              username: e.target.value,
            }));
          }}
        />
        <LabeledInput
          label="Password"
          type={"password"}
          placeholder="At least 6 characters"
          minLength={6}
          onChange={(e) => {
            setPostInputs((c) => ({
              ...c,
              password: e.target.value,
            }));
          }}
        />
        <div className="flex justify-center items-center p-5">
          <button
            type="submit"
            disabled={pending}
            className=" w-full text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2"
          >
            {type === "signup" ? "Sign Up" : "Sign in"}
          </button>
        </div>
        {error && (
          <p role="alert" className="text-center text-sm text-red-600">
            {error}
          </p>
        )}
      </form>
    </div>
  );
};

interface LabelledInput {
  label: string;
  placeholder: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  minLength?: number;
}
function LabeledInput({ label, placeholder, onChange, type, minLength }: LabelledInput) {
  return (
    <div>
      <div className="p-1">
        <label
          htmlFor={label}
          className="block mb-2 text-sm font-medium text-black"
        >
          {label}
        </label>
        <input
          onChange={onChange}
          type={type || "text"}
          id={label}
          minLength={minLength}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 "
          placeholder={placeholder}
          required
        />
      </div>
    </div>
  );
}
