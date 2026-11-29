
import { useState } from "react";
import axios from "axios";
import cities from "../../data/cities.json";
import { X } from "lucide-react";

export default function EditTrip(props) {
    const { trip, isOwner } = props;

    const [title, setTitle] = useState(trip.title);
    const [destination, setDestination] = useState(trip.destination);
    const [visibility, setVisibility] = useState(trip.visibility);

    const [cover, setCover] = useState(null);

    const [hide, setHide] = useState(false);
    const [erroCover, setErrorCover] = useState("");
    const [imgLoadError, setImgLoadError] = useState("");

    const handleCoverChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
            e.target.value = "";
            setErrorCover("Image size must not exceed 2 MB.");
            return;
        }

        if (!["image/jpeg", "image/png", "image/jpg"].includes(file.type)) {
            e.target.value = "";
            setErrorCover("Only JPG and PNG images are allowed.");
            return;
        }

        setErrorCover("");
        setImgLoadError("");
        setCover(file);

    };

    async function send(e) {
        e.preventDefault();

        setHide(true);
        setImgLoadError("");

        const formData = new FormData();

        formData.append("_method", "PUT");
        formData.append("title", title);
        formData.append("destination", destination);

        if (isOwner) {
            formData.append("visibility", visibility);
        }

        if (cover) {
            formData.append("cover", cover);
        }

        try {
            const { data } = await axios.post(
                `/api/trips/${trip.id}`,
                formData
            );

            setImgLoadError("");

            props.onUpdated(data.data);
            props.cancelClick();

        } catch (err) {
            setHide(false);

            setImgLoadError(
                err.response?.data?.message || "Failed to update trip."
            );
        }
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-center p-4">

            <form
                className="bg-accent w-full max-w-lg max-h-[90vh] rounded-xl shadow-xl p-5 overflow-y-auto"
                onSubmit={send}
            >

                <div className="flex justify-between items-center mb-2">
                    <h1 className="text-xl font-semibold">
                        Edit Trip
                    </h1>

                    <button
                        type="button"
                        onClick={props.cancelClick}
                        className="p-2 rounded-full hover:bg-gray-200"
                    >
                        <X size={20} />
                    </button>
                </div>

                <p className="text-xs text-gray-500 mb-5">
                    Update your trip information and make it yours.
                </p>

                <div className="mb-4">

                    <label className="block mb-2 text-sm font-medium">
                        Trip Image
                    </label>
                        
                    <input
                        type="file"
                        accept=".png,.jpg,.jpeg"
                        onChange={handleCoverChange}
                    />

                    <p className="text-red-400 text-xs pt-1">
                        {erroCover}
                    </p>
                </div>

                <div className="mb-4">

                    <label className="block mb-2 text-sm font-medium">
                        Trip Name
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={50}
                        required
                        className="w-full bg-accent/50 shadow-sm border rounded-sm h-10 p-2 text-sm border-primary/10 focus:outline-none focus:border-primary"
                    />

                </div>

                <div className="mb-4">

                    <label className="block mb-2 text-sm font-medium">
                        Trip Location
                    </label>

                    <select
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        required
                        className="w-full bg-accent/50 shadow-sm border rounded-sm h-10 p-2 text-sm border-primary/10 focus:outline-none focus:border-primary"
                    >
                        {cities.map((v) => (
                            <option key={v.id} value={v.ville}>
                                {v.ville}
                            </option>
                        ))}
                    </select>

                </div>

                {isOwner && (
                    <div className="mb-4">

                        <label className="block mb-2 text-sm font-medium">
                            Visibility
                        </label>

                        <select
                            value={visibility}
                            onChange={(e) => setVisibility(e.target.value)}
                            className="w-full bg-accent/50 shadow-sm border rounded-sm h-10 p-2 text-sm border-primary/10 focus:outline-none focus:border-primary"
                        >
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                        </select>

                    </div>
                )}

                {imgLoadError && (
                    <p className="text-red-500 text-sm mt-2">
                        {imgLoadError}
                    </p>
                )}

                <div className="mt-6 flex justify-center items-center gap-3">

                    <button
                        type="button"
                        onClick={props.cancelClick}
                        className="w-2/5 shadow-md rounded-md bg-gray-400/80 text-white py-2 text-sm hover:bg-gray-400"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={hide}
                        className="w-full shadow-md rounded-md bg-primary text-white py-2 text-sm hover:bg-primary/80 disabled:opacity-50"
                    >
                        {hide ? "Saving..." : "Save Changes"}
                    </button>

                </div>

            </form>
        </div>
    );
}
