import React, { useState, useEffect } from "react";
import { useColors } from "../../../hooks/useColors";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import ErrorDisplay from "../../components/ErrorDisplay";
import { getCategoryById, updateCategory } from "../../../store/services/categoryService";
// import { updateCategory } from "../../../store/services/categoryService";

function EditCategory() {
    const { id } = useParams(); // 👈 get ID from route
    const [formData, setFormData] = useState({
        name: "",
        description: "",
    });
    const colors = useColors();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { error, item, loading } = useSelector((state) => state.categories);

    // 🔥 Fetch category when component loads
    useEffect(() => {
        if (id) {
            dispatch(getCategoryById(id));
        }
    }, [dispatch, id]);

    console.log(item)
    // 🔥 Prefill form when category loads
    useEffect(() => {
        if (item) {
            setFormData({
                name: item.name || "",
                description: item.description || "",
            });
        }
    }, [item]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await dispatch(updateCategory({ id, updatedData: formData })).unwrap();
            navigate("/categories");
        } catch (err) {
            console.error("Update category failed:", err);
        }
    };

    if (loading) return <p>Loading...</p>;

    return (
        <div
            className="w-full shadow rounded-lg p-4"
            style={{ backgroundColor: colors.white, color: colors.black }}
        >
            <h2 className="text-2xl font-bold mb-6 text-left">Edit Category</h2>

            {error && <ErrorDisplay message={error} />}

            <form
                onSubmit={handleSubmit}
                className="space-y-4 mt-4 md:space-y-6 w-full lg:w-2/3"
            >
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="name">
                        Name <span style={{ color: colors.red500 }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded px-3 py-2 focus:outline-none"
                        style={{
                            borderColor: colors.gray300,
                            outlineColor: colors.primary,
                        }}
                    />
                </div>

                {/* Description */}
                <div>
                    <label
                        className="block text-sm font-medium mb-1"
                        htmlFor="description"
                    >
                        Description (optional)
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full border rounded px-3 py-2 focus:outline-none"
                        style={{
                            borderColor: colors.gray300,
                            outlineColor: colors.primary,
                        }}
                    ></textarea>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full text-white font-medium cursor-pointer py-2 px-4 rounded transition"
                    style={{ backgroundColor: colors.primary }}
                >
                    Update Category
                </button>
            </form>
        </div>
    );
}

export default EditCategory;
