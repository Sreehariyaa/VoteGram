import React, { useState } from "react";
import axios from "axios";
import styles from "./ElectionSign.module.css";
import {  useNavigate, useParams } from "react-router";

const ElectionSign = () => {

    const [signName, setSignName] = useState("");
    const [sign, setSign] = useState(null);
    const navigate = useNavigate();

    const uid = sessionStorage.getItem("uid");
    const {electionId} = useParams();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!sign) {
            alert("Please select a symbol image");
            return;
        }
        

        const formData = new FormData();
        formData.append("userid", uid);
        formData.append("electionid", electionId);
        formData.append("candidate_signname", signName);   // ✅ FIX
        formData.append("sign", sign);

        try {
            const res = await axios.post(
                "http://localhost:5000/candidates",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            alert("Symbol Added Successfully");
            navigate("/user/myapplication");

        } catch (error) {
            console.log(error.response?.data);
            alert("Upload Failed");
        }
    };
 

// ... inside your return statement ...
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2>Add Election Symbol</h2>

                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label>Symbol Name</label>
                        <input
                            type="text"
                            value={signName}
                            onChange={(e) => setSignName(e.target.value)}
                            placeholder="Enter symbol name (e.g. Umbrella)"
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Upload Symbol Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setSign(e.target.files[0])}
                            required
                        />
                    </div>

                    <button type="submit" className={styles.submitBtn}>
                        Add Symbol
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ElectionSign;