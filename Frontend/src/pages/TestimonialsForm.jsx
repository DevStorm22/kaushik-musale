import { useRef, useState } from "react";
import uploadImage from "../assets/Others/upload.png"
function TestimonialsForm() {
    const fileInputRef = useRef(null);
    const [file, setFile] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        organization: "",
        designation: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({
        type: "",
        message: "",
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: "", message: "" });
        try {
            const testimonialData = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                testimonialData.append(key, value);
            });
            if (file) {
                testimonialData.append("myFile", file);
            }
            const response = await fetch(
                "http://localhost:5000/testimonial",
                {
                    method: "POST",
                    body: testimonialData,
                }
            );
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to submit testimonial");
            }
            setStatus({
                type: "success",
                message: data.message || "Testimonial submitted successfully!",
            });
            setFormData({
                name: "",
                email: "",
                organization: "",
                designation: "",
                message: "",
            });
            setFile(null);
            fileInputRef.current.value = "";
        } catch (error) {
            setStatus({
                type: "error",
                message: error.message,
            });
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="flex flex-col bg-[#084ba5] w-full rounded-lg p-5 text-white gap-2">
            <h1 className="text-2xl font-bold">Share Your Experience</h1>
            <form className="flex flex-col w-full text-xl text-left gap-5" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="photo" className="text-white">Your Photo :</label>
                    <div className="flex flex-wrap items-center gap-3">
                        <input type="file" id="photo" accept="image/*" className="hidden" ref={fileInputRef} onChange={(e) => setFile(e.target.files[0] || null)} />
                        <label htmlFor="photo" className="flex items-center gap-2 w-fit rounded-lg border border-white px-4 py-2 cursor-pointer hover:bg-white hover:text-blue-800 transition-all duration-300" >
                            <img src={uploadImage} className="size-5" />
                            Choose Photo
                        </label>
                        <span className="text-white text-sm">
                            {file ? file.name : "No file chosen"}
                        </span>
                    </div>
                    <div className="flex justify-center">
                        {file && (
                            <p className="text-sm text-white">
                                Selected: {file.name}
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Full Name :</label>
                    <input type="text" name="name" placeholder="Enter your full name" className="border-1 border-white rounded-lg p-2" value={formData.name} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Email Address :</label>
                    <input type="email" name="email" placeholder="Enter your email address" className="border-1 border-white rounded-lg p-2" value={formData.email} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Company / Organization :</label>
                    <input type="text" name="organization" placeholder="Enter your organization" className="border-1 border-white rounded-lg p-2" value={formData.organization} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Position / Designation :</label>
                    <input type="text" name="designation" placeholder="Enter your designation" className="border-1 border-white rounded-lg p-2" value={formData.designation} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Message :</label>
                    <textarea name="message" cols="30" placeholder="Enter your message" className="border-1 border-white rounded-lg p-2" value={formData.message} onChange={handleChange} />
                </div>
                {status.message && (
                    <p className={status.type === "success" ? "text-green-300" : "text-red-300"}>
                        {status.message}
                    </p>
                )}
                <div className="flex justify-center">
                    <button type="submit" disabled={loading} className="border-2 hover:border-white p-3 rounded-lg cursor-pointer bg-white text-[#084ba5] hover:bg-[#084ba5] hover:text-white">{loading ? "Submitting..." : "Submit Testimonial"}</button>
                </div>
            </form>
        </div>
    );
}

export default TestimonialsForm;