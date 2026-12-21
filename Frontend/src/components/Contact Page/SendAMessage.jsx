import { useState } from "react";

function SendAMessage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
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
            const response = await fetch(
                "http://localhost:5000/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData)
                }
            );
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            setStatus({
                type: "success",
                message: data.message || "Your message has been sent successfully!",
            });

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: "",
            });
        } catch (error) {
            setStatus({
                type: "error",
                message: error.message || "Unable to send your message.",
            });
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="md:w-1/2 md:pl-7 justify-center text-center rounded-lg items-center gap-2">
            <h1 className="font-bold text-3xl">Send a Message</h1>
            <form className="flex flex-col w-full text-xl text-left gap-5" onSubmit={handleSubmit} method="post">
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Full Name :</label>
                    <input type="text" name="name" placeholder="Enter your full name" className="border-1 border-white rounded-lg p-2" value={formData.name} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Email Address :</label>
                    <input type="email" name="email" placeholder="Enter your email address" className="border-1 border-white rounded-lg p-2" value={formData.email} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Subject :</label>
                    <input type="text" name="subject" placeholder="Enter your subject" className="border-1 border-white rounded-lg p-2" value={formData.subject} onChange={handleChange} />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="">Message :</label>
                    <textarea name="message" cols="30" placeholder="Enter your message" className="border-1 border-white rounded-lg p-2" value={formData.message} onChange={handleChange} />
                </div>
                {status.message && (
                    <p className={status.type === "success" ? "text-green-600" : "text-red-600"} role="status">
                        {status.message}
                    </p>
                )}
                <div className="flex justify-center">
                    <button disabled={loading} className="w-full py-3 px-10 border-1 hover:border-white cursor-pointer hover:bg-[#084ba5] hover:text-white rounded-lg font-bold bg-white text-[#084ba5]">{loading ? "Sending..." : "Send Message"}</button>
                </div>
            </form>
        </div>
    );
}

export default SendAMessage;